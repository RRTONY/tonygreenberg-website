import { describe, expect, it, vi } from "vitest";

vi.mock("sanity", () => ({ defineType: <T,>(x: T) => x, defineField: <T,>(x: T) => x, defineArrayMember: <T,>(x: T) => x }));

import imageGallery, { GALLERY_MAX, GALLERY_MIN } from "@/sanity/schemas/imageGallery";

type Field = { name: string; type: string; validation?: (r: unknown) => unknown; of?: { type: string; options?: unknown; fields?: Field[] }[] };
const schema = imageGallery as unknown as { name: string; type: string; fields: Field[]; preview: { prepare: (v: Record<string, unknown>) => { title: string; subtitle: string } } };
const calls = (f: Field | undefined) => {
  const out: [string, unknown[]][] = [];
  const rule: unknown = new Proxy({}, { get: (_t, key) => (...args: unknown[]) => (out.push([String(key), args]), rule) });
  f?.validation?.(rule);
  return out;
};

describe("imageGallery schema", () => {
  it("is an object of hotspot pictures, each with required alt and an optional caption", () => {
    expect(schema).toMatchObject({ name: "imageGallery", type: "object" });
    const images = schema.fields.find((f) => f.name === "images");
    expect(images?.of?.[0]).toMatchObject({ type: "image", options: { hotspot: true } });
    const sub = images?.of?.[0].fields ?? [];
    expect(sub.map((f) => f.name)).toEqual(["alt", "caption"]);
    expect(calls(sub[0]).map(([n]) => n)).toContain("required");
    expect(calls(images)).toEqual([["min", [GALLERY_MIN]], ["max", [GALLERY_MAX]]]);
  });

  it("previews as the caption (or Gallery) and the picture count", () => {
    expect(schema.preview.prepare({ images: [1, 2, 3] })).toMatchObject({ title: "Gallery", subtitle: "3 pictures" });
    expect(schema.preview.prepare({ caption: "Yotta", images: [] })).toMatchObject({ title: "Yotta", subtitle: "0 pictures" });
  });
});
