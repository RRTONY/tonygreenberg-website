import Image from "next/image";
import { cn } from "@/lib/utils";
import type { UiiaImage } from "@/lib/content/intimacy-assessment/images";

// A section's background picture, as the UIIA app drew it (an <img> filling the section at a low
// opacity under a gradient). The app's four pictures are gone from Manus (see images.ts), so until one is
// put back in Sanity this draws nothing and the section shows the gradient alone, as live does now.
// `className` is the app's opacity for that section (e.g. "opacity-40").

export function UiiaBackdrop({ image, className, priority = false }: { image: UiiaImage | null; className: string; priority?: boolean }) {
  if (!image) return null;
  return (
    <Image
      src={image.src}
      alt=""
      fill
      sizes="100vw"
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
