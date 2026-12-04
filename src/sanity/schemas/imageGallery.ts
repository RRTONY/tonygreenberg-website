import { defineArrayMember, defineField, defineType } from "sanity";
import { GALLERY_MAX, GALLERY_MIN } from "@/lib/content/gallery-limits";

// A set of pictures shown as a grid inside an essay (Sam's connector list,
// Nov 27: "galleries"). Each picture keeps its own alt text, optional caption
// and hotspot, so the square tiles keep the important part in frame.
export { GALLERY_MAX, GALLERY_MIN };

export default defineType({
  name: "imageGallery",
  title: "Gallery",
  type: "object",
  fields: [
    defineField({
      name: "images",
      title: "Pictures",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
              description: "What the picture shows, in plain words.",
              validation: (r) => r.required(),
            }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
      ],
      validation: (r) => r.min(GALLERY_MIN).max(GALLERY_MAX),
    }),
    defineField({
      name: "caption",
      title: "Gallery caption",
      type: "string",
      description: "Optional line under the whole gallery.",
    }),
  ],
  preview: {
    select: { images: "images", caption: "caption", first: "images.0" },
    prepare: ({ images, caption, first }: { images?: unknown[]; caption?: string; first?: unknown }) => ({
      title: caption || "Gallery",
      subtitle: `${images?.length ?? 0} pictures`,
      media: first as never,
    }),
  },
});
