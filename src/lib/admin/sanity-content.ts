import "server-only";
import { randomUUID } from "crypto";
import { writeClient } from "@/lib/sanity/write-client";
import { isSanityTypeAllowed } from "@/lib/admin/guardrails";
import { urlFor } from "@/lib/sanity/image";

const DRAFT_PREFIX = "drafts.";

function toDraftId(id: string): string {
  return id.startsWith(DRAFT_PREFIX) ? id : `${DRAFT_PREFIX}${id}`;
}

function toPublishedId(id: string): string {
  return id.startsWith(DRAFT_PREFIX) ? id.slice(DRAFT_PREFIX.length) : id;
}

// Reads whichever exists — the draft if one's in progress, else the published
// doc — so the agent always sees the latest version before proposing a patch.
export async function getDocumentForEditing(id: string) {
  const draftId = toDraftId(id);
  const publishedId = toPublishedId(id);
  const draft = await writeClient.getDocument(draftId);
  if (draft) return draft;
  return writeClient.getDocument(publishedId);
}

// Ensure a draft exists before patching it — createIfNotExists is a no-op if
// a draft is already in progress.
async function ensureDraft(id: string): Promise<string> {
  const draftId = toDraftId(id);
  const base = await writeClient.getDocument(toPublishedId(id));
  if (base) await writeClient.createIfNotExists({ ...base, _id: draftId });
  return draftId;
}

export async function patchDraft(id: string, patch: Record<string, unknown>) {
  const draftId = await ensureDraft(id);
  return writeClient.patch(draftId).set(patch).commit();
}

export interface UploadedImage {
  assetId: string;
  url: string;
  width?: number;
  height?: number;
}

// Uploads into Sanity's asset library only. An asset on its own shows
// nowhere on the site until a document references it, and that reference is
// always written to a draft (attachImageToDraft / patchDraft).
export async function uploadImageAsset(
  bytes: Buffer,
  filename: string,
): Promise<UploadedImage> {
  const asset = await writeClient.assets.upload("image", bytes, { filename });
  const dims = (
    asset as { metadata?: { dimensions?: { width?: number; height?: number } } }
  ).metadata?.dimensions;
  return {
    assetId: asset._id,
    url: asset.url,
    width: dims?.width,
    height: dims?.height,
  };
}

export interface UploadedFile {
  assetId: string;
  /** Permanent public link on Sanity's CDN. */
  url: string;
  size?: number;
  mimeType?: string;
}

// Video, audio, GIF and PDF go in as Sanity *file* assets: kept as-is (no
// re-encoding) and served from a permanent cdn.sanity.io/files/... link. Like
// images, an asset shows nowhere until something links to it.
export async function uploadFileAsset(
  bytes: Buffer,
  filename: string,
): Promise<UploadedFile> {
  const asset = await writeClient.assets.upload("file", bytes, { filename });
  const a = asset as { size?: number; mimeType?: string };
  return {
    assetId: asset._id,
    url: asset.url,
    size: a.size,
    mimeType: a.mimeType,
  };
}

// Where an uploaded picture can be placed on a post. heroImage is a single
// image (replaced); body / updatedBody are the essay's two text versions,
// where the picture becomes an inline image block (alt doubles as the
// caption when there's no caption; see lib/sanity/portable-text.tsx).
export const IMAGE_FIELDS = {
  heroImage: "single",
  body: "inline",
  updatedBody: "inline",
} as const;
export type ImageField = keyof typeof IMAGE_FIELDS;

export function isImageField(field: string): field is ImageField {
  return Object.hasOwn(IMAGE_FIELDS, field);
}

const BLOCK_KEY = /^[A-Za-z0-9_-]{1,64}$/;

export async function attachImageToDraft(
  id: string,
  field: ImageField,
  image: { assetId: string; alt: string; caption?: string },
  afterBlockKey?: string,
): Promise<{ key?: string }> {
  const asset = { _type: "reference", _ref: image.assetId };
  if (IMAGE_FIELDS[field] === "single") {
    const draftId = await ensureDraft(id);
    await writeClient
      .patch(draftId)
      .set({ [field]: { _type: "image", asset } })
      .commit();
    return {};
  }

  if (afterBlockKey !== undefined) {
    const current = (await getDocumentForEditing(id)) as Record<
      string,
      unknown
    > | null;
    const blocks = Array.isArray(current?.[field])
      ? (current[field] as Array<{ _key?: string }>)
      : [];
    if (
      !BLOCK_KEY.test(afterBlockKey) ||
      !blocks.some((b) => b._key === afterBlockKey)
    ) {
      throw new Error(
        `No paragraph with _key "${afterBlockKey}" in ${field}. Read the document with sanity_get_document and use a real _key, or leave afterBlockKey out to add the picture at the end.`,
      );
    }
  }

  const key = randomUUID().replace(/-/g, "").slice(0, 12);
  const block = {
    _type: "image",
    _key: key,
    asset,
    alt: image.alt,
    ...(image.caption ? { caption: image.caption } : {}),
  };
  const draftId = await ensureDraft(id);
  const patch = writeClient.patch(draftId).setIfMissing({ [field]: [] });
  await (
    afterBlockKey
      ? patch.insert("after", `${field}[_key=="${afterBlockKey}"]`, [block])
      : patch.append(field, [block])
  ).commit();
  return { key };
}

export async function createDraft(
  type: string,
  fields: Record<string, unknown>,
) {
  if (!isSanityTypeAllowed(type)) {
    throw new Error(
      `Sanity type "${type}" is not in the admin-editable allowlist`,
    );
  }
  const draftId = `${DRAFT_PREFIX}${randomUUID()}`;
  return writeClient.create({ ...fields, _id: draftId, _type: type });
}

// Only ever a draft (drafts.<id>), never a published document.
export async function deleteDraft(id: string) {
  await writeClient.delete(toDraftId(id));
}

export interface PendingDraft {
  id: string;
  publishedId: string;
  type: string;
  title: string;
}

export async function listPendingDrafts(): Promise<PendingDraft[]> {
  const drafts = await writeClient.fetch<
    Array<{ _id: string; _type: string; title?: string; name?: string }>
  >(`*[_id in path("drafts.**")]{_id, _type, title, name}`);
  return drafts.map((d) => ({
    id: d._id,
    publishedId: toPublishedId(d._id),
    type: d._type,
    title: d.title || d.name || d._id,
  }));
}

export async function publishDraft(id: string) {
  const draftId = toDraftId(id);
  const publishedId = toPublishedId(id);
  const draft = await writeClient.getDocument(draftId);
  if (!draft) throw new Error(`No draft found for ${id}`);
  await writeClient
    .transaction()
    .createOrReplace({ ...draft, _id: publishedId })
    .delete(draftId)
    .commit();
  return publishedId;
}

// Cropping a picture that is already on a post (Sam's connector list, Nov 27:
// "crop"). Sanity keeps the original and stores the crop (fraction cut off each
// side) and hotspot (the point to keep in frame when a layout trims further) on
// the image itself; urlFor() then serves the cropped version everywhere. Only
// the post's DRAFT changes, like every other edit.
export interface CropSides {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export function checkCrop(raw: unknown): CropSides | string {
  const c = (raw ?? {}) as Record<string, unknown>;
  const sides = {} as CropSides;
  for (const k of ["top", "bottom", "left", "right"] as const) {
    const n = c[k] === undefined ? 0 : Number(c[k]);
    if (!Number.isFinite(n) || n < 0 || n > 0.9) {
      return `crop.${k} must be a fraction between 0 and 0.9 (0.1 = cut 10% off that side).`;
    }
    sides[k] = n;
  }
  if (sides.top + sides.bottom > 0.9 || sides.left + sides.right > 0.9) {
    return "That crop would leave less than 10% of the picture. Cut less.";
  }
  return sides;
}

export function checkFocus(raw: unknown): { x: number; y: number } | string | null {
  if (raw === undefined || raw === null) return null;
  const f = raw as Record<string, unknown>;
  const x = Number(f.x);
  const y = Number(f.y);
  if (![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1)) {
    return "focus.x and focus.y must be between 0 and 1 (0,0 = top left, 0.5,0.5 = centre).";
  }
  return { x, y };
}

export async function cropImageInDraft(
  id: string,
  field: ImageField,
  imageKey: string | undefined,
  crop: CropSides,
  focus: { x: number; y: number } | null,
): Promise<{ previewUrl: string; path: string }> {
  const current = (await getDocumentForEditing(id)) as Record<string, unknown> | null;
  if (!current) throw new Error(`No document found for ${id}`);
  let image: { asset?: { _ref?: string } } | undefined;
  let path: string;
  if (IMAGE_FIELDS[field] === "single") {
    image = current[field] as typeof image;
    path = field;
  } else {
    if (!imageKey || !BLOCK_KEY.test(imageKey)) {
      throw new Error(`imageKey is required for ${field}: the picture's _key (read the post with sanity_get_document).`);
    }
    const blocks = Array.isArray(current[field]) ? (current[field] as Array<{ _key?: string; _type?: string }>) : [];
    const block = blocks.find((b) => b._key === imageKey);
    if (!block || block._type !== "image") {
      throw new Error(`No picture with _key "${imageKey}" in ${field}.`);
    }
    image = block as typeof image;
    path = `${field}[_key=="${imageKey}"]`;
  }
  if (!image?.asset?._ref) throw new Error(`There is no picture in ${field} to crop.`);

  const w = 1 - crop.left - crop.right;
  const h = 1 - crop.top - crop.bottom;
  const centre = { x: crop.left + w / 2, y: crop.top + h / 2 };
  const point = focus ?? centre;
  const sanityCrop = { _type: "sanity.imageCrop", ...crop };
  const hotspot = { _type: "sanity.imageHotspot", x: point.x, y: point.y, width: w, height: h };

  const draftId = await ensureDraft(id);
  await writeClient
    .patch(draftId)
    .set({ [`${path}.crop`]: sanityCrop, [`${path}.hotspot`]: hotspot })
    .commit();
  const previewUrl = urlFor({ asset: { _ref: image.asset._ref }, crop: sanityCrop, hotspot } as never)
    .width(1200)
    .url();
  return { previewUrl, path };
}

// A gallery block inside an essay's text (schemas/imageGallery.ts). The
// pictures must already be in Sanity (sanity_upload_image without attach_to);
// each is checked to be a real image asset first, so a gallery never ships
// with a broken picture. Written to the DRAFT only.
export interface GalleryImageInput {
  assetId: string;
  alt: string;
  caption?: string;
}

export async function addGalleryToDraft(
  id: string,
  field: "body" | "updatedBody",
  images: GalleryImageInput[],
  options: { afterBlockKey?: string; caption?: string } = {},
): Promise<{ key: string }> {
  const current = (await getDocumentForEditing(id)) as Record<string, unknown> | null;
  if (!current) throw new Error(`No document found for ${id}`);
  const { afterBlockKey, caption } = options;
  if (afterBlockKey !== undefined) {
    const blocks = Array.isArray(current[field]) ? (current[field] as Array<{ _key?: string }>) : [];
    if (!BLOCK_KEY.test(afterBlockKey) || !blocks.some((b) => b._key === afterBlockKey)) {
      throw new Error(
        `No paragraph with _key "${afterBlockKey}" in ${field}. Read the document with sanity_get_document and use a real _key, or leave afterBlockKey out to add the gallery at the end.`,
      );
    }
  }
  for (const img of images) {
    const asset = (await writeClient.getDocument(img.assetId)) as { _type?: string } | undefined;
    if (asset?._type !== "sanity.imageAsset") {
      throw new Error(`${img.assetId} is not a picture in Sanity. Upload it first with sanity_upload_image and use the assetId it returns.`);
    }
  }
  const key = randomUUID().replace(/-/g, "").slice(0, 12);
  const block = {
    _type: "imageGallery",
    _key: key,
    images: images.map((img) => ({
      _type: "image",
      _key: randomUUID().replace(/-/g, "").slice(0, 12),
      asset: { _type: "reference", _ref: img.assetId },
      alt: img.alt,
      ...(img.caption ? { caption: img.caption } : {}),
    })),
    ...(caption ? { caption } : {}),
  };
  const draftId = await ensureDraft(id);
  const patch = writeClient.patch(draftId).setIfMissing({ [field]: [] });
  await (
    afterBlockKey
      ? patch.insert("after", `${field}[_key=="${afterBlockKey}"]`, [block])
      : patch.append(field, [block])
  ).commit();
  return { key };
}
