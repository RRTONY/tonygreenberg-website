import { beforeEach, describe, expect, it, vi } from "vitest";
import { writeClient } from "@/lib/sanity/write-client";
import { addGalleryToDraft, attachImageToDraft, checkCrop, checkFocus, createDraft, cropImageInDraft, deleteDraft, getDocumentForEditing, isImageField, listPendingDrafts, patchDraft, publishDraft, uploadFileAsset, uploadImageAsset } from "@/lib/admin/sanity-content";

// The shared write-client fake has no getDocument/createIfNotExists/transaction,
// so this file brings its own.
const tx = vi.hoisted(() => ({ createOrReplace: vi.fn(), delete: vi.fn(), commit: vi.fn() }));
const patch = vi.hoisted(() => ({ set: vi.fn(), setIfMissing: vi.fn(), insert: vi.fn(), append: vi.fn(), commit: vi.fn() }));
vi.mock("@/lib/sanity/write-client", () => ({
  writeClient: {
    getDocument: vi.fn(),
    createIfNotExists: vi.fn(),
    create: vi.fn(async (d: unknown) => d),
    delete: vi.fn(),
    fetch: vi.fn(),
    patch: vi.fn(() => patch),
    transaction: vi.fn(() => tx),
    assets: { upload: vi.fn() },
  },
}));

const docs: Record<string, object> = {};
beforeEach(() => {
  for (const k of Object.keys(docs)) delete docs[k];
  vi.mocked(writeClient.getDocument).mockImplementation((async (id: string) => docs[id]) as never);
  patch.set.mockReturnValue(patch);
  patch.setIfMissing.mockReturnValue(patch);
  patch.insert.mockReturnValue(patch);
  patch.append.mockReturnValue(patch);
  patch.commit.mockResolvedValue({ ok: true });
  tx.createOrReplace.mockReturnValue(tx);
  tx.delete.mockReturnValue(tx);
  tx.commit.mockResolvedValue({});
});

describe("getDocumentForEditing", () => {
  it("prefers the draft, whichever id form is passed", async () => {
    docs["drafts.p1"] = { _id: "drafts.p1", title: "Draft" };
    docs["p1"] = { _id: "p1", title: "Live" };
    await expect(getDocumentForEditing("p1")).resolves.toMatchObject({ title: "Draft" });
    await expect(getDocumentForEditing("drafts.p1")).resolves.toMatchObject({ title: "Draft" });
  });

  it("falls back to the published document", async () => {
    docs["p1"] = { _id: "p1", title: "Live" };
    await expect(getDocumentForEditing("drafts.p1")).resolves.toMatchObject({ title: "Live" });
  });
});

describe("patchDraft", () => {
  it("copies the published doc into a draft first, then patches only the draft", async () => {
    docs["p1"] = { _id: "p1", _type: "post", title: "Live" };
    await patchDraft("p1", { title: "New" });
    expect(writeClient.createIfNotExists).toHaveBeenCalledWith({ _id: "drafts.p1", _type: "post", title: "Live" });
    expect(writeClient.patch).toHaveBeenCalledWith("drafts.p1");
    expect(patch.set).toHaveBeenCalledWith({ title: "New" });
  });

  it("patches an existing draft without creating one when there's no published doc", async () => {
    await patchDraft("drafts.new", { title: "x" });
    expect(writeClient.createIfNotExists).not.toHaveBeenCalled();
    expect(writeClient.patch).toHaveBeenCalledWith("drafts.new");
  });
});

describe("createDraft", () => {
  it("creates a drafts.<uuid> document of an allowed type", async () => {
    const doc = (await createDraft("post", { title: "Hi", _id: "evil", _type: "adminChange" })) as { _id: string; _type: string };
    expect(doc._id).toMatch(/^drafts\.[0-9a-f-]{36}$/);
    expect(doc._type).toBe("post");
  });

  it("refuses types outside the allowlist", async () => {
    await expect(createDraft("adminChange", {})).rejects.toThrow(/not in the admin-editable allowlist/);
    await expect(createDraft("seo", {})).rejects.toThrow();
    expect(writeClient.create).not.toHaveBeenCalled();
  });
});

describe("deleteDraft", () => {
  it("only ever deletes the draft id", async () => {
    await deleteDraft("p1");
    await deleteDraft("drafts.p2");
    expect(vi.mocked(writeClient.delete).mock.calls).toEqual([["drafts.p1"], ["drafts.p2"]]);
  });
});

describe("listPendingDrafts", () => {
  it("lists drafts with a title, name or id", async () => {
    vi.mocked(writeClient.fetch).mockResolvedValue([
      { _id: "drafts.a", _type: "post", title: "Essay" },
      { _id: "drafts.b", _type: "author", name: "Tony" },
      { _id: "drafts.c", _type: "redirect" },
    ] as never);
    await expect(listPendingDrafts()).resolves.toEqual([
      { id: "drafts.a", publishedId: "a", type: "post", title: "Essay" },
      { id: "drafts.b", publishedId: "b", type: "author", title: "Tony" },
      { id: "drafts.c", publishedId: "c", type: "redirect", title: "drafts.c" },
    ]);
  });
});

describe("publishDraft", () => {
  it("replaces the published doc with the draft and deletes the draft in one transaction", async () => {
    docs["drafts.p1"] = { _id: "drafts.p1", title: "New" };
    await expect(publishDraft("p1")).resolves.toBe("p1");
    expect(tx.createOrReplace).toHaveBeenCalledWith({ _id: "p1", title: "New" });
    expect(tx.delete).toHaveBeenCalledWith("drafts.p1");
    expect(tx.commit).toHaveBeenCalledTimes(1);
  });

  it("throws when there's no draft", async () => {
    await expect(publishDraft("p1")).rejects.toThrow("No draft found for p1");
    expect(writeClient.transaction).not.toHaveBeenCalled();
  });
});

describe("uploadFileAsset", () => {
  it("uploads as a Sanity file asset and returns the permanent link", async () => {
    vi.mocked(writeClient.assets.upload).mockResolvedValueOnce({ _id: "file-a-mp4", url: "https://cdn.sanity.io/files/a.mp4", size: 9, mimeType: "video/mp4" } as never);
    await expect(uploadFileAsset(Buffer.from("x"), "a.mp4")).resolves.toEqual({ assetId: "file-a-mp4", url: "https://cdn.sanity.io/files/a.mp4", size: 9, mimeType: "video/mp4" });
    expect(writeClient.assets.upload).toHaveBeenCalledWith("file", expect.any(Buffer), { filename: "a.mp4" });
  });
});

describe("uploadImageAsset", () => {
  it("uploads the bytes and returns the asset id, url and size", async () => {
    vi.mocked(writeClient.assets.upload).mockResolvedValueOnce({ _id: "image-a-10x20-png", url: "https://cdn/x.png", metadata: { dimensions: { width: 10, height: 20 } } } as never);
    await expect(uploadImageAsset(Buffer.from("x"), "a.png")).resolves.toEqual({ assetId: "image-a-10x20-png", url: "https://cdn/x.png", width: 10, height: 20 });
    expect(writeClient.assets.upload).toHaveBeenCalledWith("image", expect.any(Buffer), { filename: "a.png" });
  });

  it("copes with an asset that has no dimensions", async () => {
    vi.mocked(writeClient.assets.upload).mockResolvedValueOnce({ _id: "image-b", url: "u" } as never);
    await expect(uploadImageAsset(Buffer.from("x"), "b.gif")).resolves.toEqual({ assetId: "image-b", url: "u", width: undefined, height: undefined });
  });
});

describe("isImageField", () => {
  it("allows only the post's picture fields", () => {
    expect(isImageField("heroImage")).toBe(true);
    expect(isImageField("updatedBody")).toBe(true);
    expect(isImageField("seo")).toBe(false);
    expect(isImageField("toString")).toBe(false);
  });
});

describe("checkCrop / checkFocus", () => {
  it("accepts fractions per side and fills missing sides with 0", () => {
    expect(checkCrop({ top: 0.1, left: 0.2 })).toEqual({ top: 0.1, bottom: 0, left: 0.2, right: 0 });
    expect(checkCrop(undefined)).toEqual({ top: 0, bottom: 0, left: 0, right: 0 });
  });
  it("refuses out-of-range sides or a crop that leaves almost nothing", () => {
    expect(checkCrop({ top: -0.1 })).toMatch(/crop.top/);
    expect(checkCrop({ left: "x" })).toMatch(/crop.left/);
    expect(checkCrop({ top: 0.5, bottom: 0.45 })).toMatch(/less than 10%/);
  });
  it("checks the focus point", () => {
    expect(checkFocus(undefined)).toBeNull();
    expect(checkFocus({ x: 0.5, y: 0.3 })).toEqual({ x: 0.5, y: 0.3 });
    expect(checkFocus({ x: 2, y: 0 })).toMatch(/between 0 and 1/);
  });
});

describe("cropImageInDraft", () => {
  const asset = { _type: "reference", _ref: "image-abc-1000x800-jpg" };
  const crop = { top: 0.1, bottom: 0.1, left: 0, right: 0.2 };

  it("writes crop and a centred hotspot to the hero image on the draft, and returns a cropped preview", async () => {
    docs["p1"] = { _id: "p1", _type: "post", heroImage: { _type: "image", asset } };
    const r = await cropImageInDraft("p1", "heroImage", undefined, crop, null);
    expect(writeClient.patch).toHaveBeenCalledWith("drafts.p1");
    const set = patch.set.mock.calls.at(-1)![0];
    expect(set["heroImage.crop"]).toEqual({ _type: "sanity.imageCrop", ...crop });
    expect(set["heroImage.hotspot"].x).toBeCloseTo(0.4);
    expect(set["heroImage.hotspot"].y).toBeCloseTo(0.5);
    expect(set["heroImage.hotspot"].width).toBeCloseTo(0.8);
    expect(r.previewUrl).toMatch(/^https:\/\/cdn\.sanity\.io\/images\/.+abc-1000x800\.jpg\?.*rect=0,80,800,640/);
  });

  it("targets an inline picture by its key and keeps the given focus", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [{ _key: "t1", _type: "block" }, { _key: "img7", _type: "image", asset }] };
    const r = await cropImageInDraft("p1", "body", "img7", crop, { x: 0.3, y: 0.2 });
    expect(r.path).toBe('body[_key=="img7"]');
    const set = patch.set.mock.calls.at(-1)![0];
    expect(set['body[_key=="img7"].hotspot']).toMatchObject({ x: 0.3, y: 0.2 });
  });

  it("refuses a missing key, a non-picture block or an empty hero", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [{ _key: "t1", _type: "block" }] };
    await expect(cropImageInDraft("p1", "body", undefined, crop, null)).rejects.toThrow(/imageKey is required/);
    await expect(cropImageInDraft("p1", "body", "t1", crop, null)).rejects.toThrow(/No picture with _key "t1"/);
    await expect(cropImageInDraft("p1", "heroImage", undefined, crop, null)).rejects.toThrow(/no picture in heroImage/);
    await expect(cropImageInDraft("nope", "heroImage", undefined, crop, null)).rejects.toThrow(/No document/);
    expect(patch.set).not.toHaveBeenCalled();
  });
});

describe("addGalleryToDraft", () => {
  const imgs = [{ assetId: "image-a-10x10-jpg", alt: "A", caption: "one" }, { assetId: "image-b-10x10-jpg", alt: "B" }];

  it("checks every picture exists, then inserts a gallery block after the given paragraph on the draft", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [{ _key: "t1", _type: "block" }] };
    docs["image-a-10x10-jpg"] = { _id: "image-a-10x10-jpg", _type: "sanity.imageAsset" };
    docs["image-b-10x10-jpg"] = { _id: "image-b-10x10-jpg", _type: "sanity.imageAsset" };
    const { key } = await addGalleryToDraft("p1", "body", imgs, { afterBlockKey: "t1", caption: "Trip" });
    expect(key).toMatch(/^[a-f0-9]{12}$/);
    expect(writeClient.patch).toHaveBeenCalledWith("drafts.p1");
    const [where, at, blocks] = patch.insert.mock.calls.at(-1)!;
    expect([where, at]).toEqual(["after", 'body[_key=="t1"]']);
    expect(blocks[0]).toMatchObject({ _type: "imageGallery", caption: "Trip", images: [
      { _type: "image", asset: { _ref: "image-a-10x10-jpg" }, alt: "A", caption: "one" },
      { _type: "image", asset: { _ref: "image-b-10x10-jpg" }, alt: "B" },
    ] });
    expect(blocks[0].images[1].caption).toBeUndefined();
  });

  it("appends at the end without afterBlockKey", async () => {
    docs["p1"] = { _id: "p1", _type: "post" };
    docs["image-a-10x10-jpg"] = { _type: "sanity.imageAsset" };
    docs["image-b-10x10-jpg"] = { _type: "sanity.imageAsset" };
    await addGalleryToDraft("p1", "updatedBody", imgs);
    expect(patch.setIfMissing).toHaveBeenCalledWith({ updatedBody: [] });
    expect(patch.append.mock.calls.at(-1)![0]).toBe("updatedBody");
  });

  it("refuses an unknown paragraph or a picture that isn't in Sanity, writing nothing", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [] };
    docs["image-a-10x10-jpg"] = { _type: "sanity.imageAsset" };
    await expect(addGalleryToDraft("p1", "body", imgs, { afterBlockKey: "zz" })).rejects.toThrow(/No paragraph with _key "zz"/);
    await expect(addGalleryToDraft("p1", "body", imgs)).rejects.toThrow(/image-b-10x10-jpg is not a picture in Sanity/);
    await expect(addGalleryToDraft("nope", "body", imgs)).rejects.toThrow(/No document/);
    expect(patch.insert).not.toHaveBeenCalled();
    expect(patch.append).not.toHaveBeenCalled();
  });
});

describe("attachImageToDraft", () => {
  const image = { assetId: "image-a", alt: "A turkey" };

  it("replaces the hero image on the draft only", async () => {
    docs["p1"] = { _id: "p1", _type: "post" };
    await expect(attachImageToDraft("p1", "heroImage", image)).resolves.toEqual({});
    expect(writeClient.createIfNotExists).toHaveBeenCalledWith({ _id: "drafts.p1", _type: "post" });
    expect(writeClient.patch).toHaveBeenCalledWith("drafts.p1");
    expect(patch.set).toHaveBeenCalledWith({ heroImage: { _type: "image", asset: { _type: "reference", _ref: "image-a" } } });
  });

  it("appends an inline image block with alt and caption", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [] };
    const { key } = await attachImageToDraft("p1", "body", { ...image, caption: "2014" });
    expect(key).toMatch(/^[a-f0-9]{12}$/);
    expect(patch.setIfMissing).toHaveBeenCalledWith({ body: [] });
    expect(patch.append).toHaveBeenCalledWith("body", [{ _type: "image", _key: key, asset: { _type: "reference", _ref: "image-a" }, alt: "A turkey", caption: "2014" }]);
    expect(patch.insert).not.toHaveBeenCalled();
  });

  it("inserts after a real paragraph key", async () => {
    docs["drafts.p1"] = { _id: "drafts.p1", _type: "post", updatedBody: [{ _key: "b1" }, { _key: "b2" }] };
    const { key } = await attachImageToDraft("p1", "updatedBody", image, "b1");
    expect(patch.insert).toHaveBeenCalledWith("after", 'updatedBody[_key=="b1"]', [{ _type: "image", _key: key, asset: { _type: "reference", _ref: "image-a" }, alt: "A turkey" }]);
  });

  it("refuses an unknown or unsafe paragraph key without writing", async () => {
    docs["p1"] = { _id: "p1", _type: "post", body: [{ _key: "b1" }] };
    await expect(attachImageToDraft("p1", "body", image, "zz")).rejects.toThrow('No paragraph with _key "zz" in body');
    await expect(attachImageToDraft("p1", "body", image, '"] | evil')).rejects.toThrow("No paragraph");
    docs["p2"] = { _id: "p2", _type: "post" };
    await expect(attachImageToDraft("p2", "body", image, "b1")).rejects.toThrow("No paragraph");
    expect(writeClient.patch).not.toHaveBeenCalled();
  });
});
