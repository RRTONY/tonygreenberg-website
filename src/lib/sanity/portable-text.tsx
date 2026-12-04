import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PortableText, type PortableTextBlock, type PortableTextBlockComponent, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "./image";
import { GemSparkCard } from "@/components/blog/gem-spark-card";
import { resolveInternalHref } from "@/lib/content/post-redirects";

function dimsFromRef(ref: string): { width: number; height: number } {
  const match = ref?.match(/-(\d+)x(\d+)-/);
  if (match) return { width: Number(match[1]), height: Number(match[2]) };
  return { width: 1200, height: 800 };
}

// Imported headings often open with a decorative glyph ("◆ What the Fine
// Print Says", "✦ GemSpark of the Day"). Keep it visible, but hide it from
// screen readers so the heading is announced (and outlined) by its words.
// In-site addresses essays link to that have no page and never will. Their
// links render as plain text (the words stay). /blog/the-case-file-dr-samuel-lee:
// the case file linked four times from when-healing-becomes-extraction was never
// published (404 on live too); owner said remove the link, 2026-10-09.
const DEAD_INTERNAL_LINKS = new Set(["/blog/the-case-file-dr-samuel-lee"]);

// Essay links to *.manus.space (owner: no Manus links anywhere, 2026-10-09).
// This site's old Manus address goes to the same path here; Clarisse's art
// site moved to her own domain (same paths); any other Manus app has no
// replacement, so its link renders as plain text (returns null).
function rewriteManusHref(href: string): string | null | undefined {
  const m = href.match(/^https?:\/\/([a-z0-9-]+)\.manus\.space(\/[^\s]*)?$/i);
  if (!m) return undefined;
  const path = m[2] && m[2] !== "/" ? m[2] : "/";
  if (m[1] === "tonygreenberg") return path;
  if (m[1] === "clarisseart") return `https://clarisseartist.com${path === "/" ? "/" : path}`;
  return null;
}

const HEADING_ORNAMENT = /^\s*([◆◇✦✧✴⟶→•★☆]+)\s*/;
function hideHeadingOrnament(children: ReactNode) {
  const nodes = Array.isArray(children) ? children : [children];
  const first = nodes[0];
  if (typeof first !== "string") return children;
  const match = first.match(HEADING_ORNAMENT);
  if (!match) return children;
  return [
    <span key="ornament" aria-hidden="true">
      {match[1]}{" "}
    </span>,
    first.slice(match[0].length),
    ...nodes.slice(1),
  ];
}

// The essay drop cap (globals.css) goes on the first real paragraph. These
// are flagged and skipped, so the drop cap moves to the next paragraph: one
// opening with a link ("← Back to the main article") or a symbol (a giant gold
// arrow), an all-bold label or all-italic caption line, or a short line like
// the byline "By Tony Greenberg, Social Impact Instigator" (a drop cap needs a
// few lines to sit in).
function opensWithoutLetter(block: PortableTextBlock) {
  const spans = (block.children ?? []) as { text?: string; marks?: string[] }[];
  const first = spans[0];
  if (!first?.text) return false;
  const linkKeys = new Set((block.markDefs ?? []).filter((d) => d._type === "link").map((d) => d._key));
  if (first.marks?.some((m) => linkKeys.has(m))) return true;
  const allMarked = (mark: string) => spans.every((c) => !c.text?.trim() || c.marks?.includes(mark));
  if (allMarked("strong") || allMarked("em")) return true;
  if (spans.map((c) => c.text ?? "").join("").trim().length < 80) return true;
  return !/^[\p{L}\p{N}"'“‘]/u.test(first.text.trimStart());
}

const essayBlocks = {
  // Live's essay type: Cormorant Garamond italic section titles, anchored
  // for the Contents sidebar (essay-body.ts sets anchorId).
  h2: ({ children, value }) => (
    <h2
      id={(value as { anchorId?: string }).anchorId}
      className="mt-12 mb-4 scroll-mt-28 text-balance wrap-break-word font-essay-heading text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold text-foreground sm:mt-16"
    >
      {hideHeadingOrnament(children)}
    </h2>
  ),
  h3: ({ children, value }) => (
    <h3
      id={(value as { anchorId?: string }).anchorId}
      className="mt-8 mb-3 scroll-mt-28 text-balance wrap-break-word font-essay-heading text-[clamp(1.375rem,3vw,2rem)] leading-tight font-semibold text-foreground sm:mt-10"
    >
      {hideHeadingOrnament(children)}
    </h3>
  ),
  h4: ({ children }) => <h4 className="mt-8 mb-2 font-heading text-lg font-semibold">{hideHeadingOrnament(children)}</h4>,
  normal: ({ children, value }) => (
    <p
      className="mb-5 text-pretty font-essay text-[1.0625rem] leading-[1.75] text-essay-ink sm:text-[1.125rem]"
      data-no-drop-cap={opensWithoutLetter(value) || undefined}
    >
      {children}
    </p>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-8 border-l-2 border-essay-brown/35 pl-5 font-essay text-pretty text-lg leading-relaxed text-essay-sepia">
      {children}
    </blockquote>
  ),
} satisfies Record<string, PortableTextBlockComponent>;

export const portableTextComponents: PortableTextComponents = {
  types: {
    // essay-body.ts: the auto-picked pull quote, section breaks and the
    // GemSpark card (legacy ArticlePullQuote / divider / GemSparkCallout).
    essayPullQuote: ({ value }) => (
      <blockquote className="mx-auto my-10 max-w-145 border-b-2 border-essay-red/45 bg-essay-parchment px-5 py-6 text-center font-essay text-pretty text-xl leading-relaxed text-essay-ink sm:text-2xl">
        <span aria-hidden="true" className="mb-4 block text-[0.7rem] tracking-[0.35em] text-essay-brown/55 not-italic">
          · · ·
        </span>
        {value.text}
        <span aria-hidden="true" className="mt-4 block text-[0.7rem] tracking-[0.35em] text-essay-brown/55 not-italic">
          · · ·
        </span>
      </blockquote>
    ),
    sectionBreak: () => <hr className="mx-auto my-12 w-40 border-0 border-t border-essay-brown/25" />,
    gemSpark: ({ value }) => (
      <GemSparkCard anchorId={value.anchorId} subtitle={value.subtitle}>
        <PortableText value={value.paragraphs} components={gemSparkComponents} />
      </GemSparkCard>
    ),
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const { width, height } = dimsFromRef(value.asset._ref);
      // Matches legacy BlogPost.tsx's in-body images: capped at 620px tall
      // (tall phone screenshots would otherwise run ~1700px), and the alt
      // text doubles as the caption when there's no separate one. Legacy
      // cropped tall images with object-cover; contain keeps the whole
      // screenshot readable instead.
      const caption = value.caption || value.alt;
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(1200).url()}
            alt={value.alt || ""}
            width={width}
            height={height}
            sizes="(max-width: 768px) 100vw, 800px"
            className="mx-auto h-auto max-h-155 w-auto max-w-full rounded-lg object-contain shadow-[0_4px_30px_rgba(0,0,0,0.08)]"
          />
          {caption && (
            <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    },
    // Galleries (schemas/imageGallery.ts): square tiles, 2 across on phones and
    // 3 from sm up. Each tile is cropped around its hotspot by urlFor and opens
    // the full picture in a new tab.
    imageGallery: ({ value }) => {
      type GalleryImage = Parameters<typeof urlFor>[0] & { _key?: string; alt?: string; caption?: string };
      const images = ((value?.images ?? []) as GalleryImage[]).filter((img) => img?.asset?._ref);
      if (images.length === 0) return null;
      return (
        <figure className="my-10">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" role="list">
            {images.map((img, i) => (
              <li key={img._key ?? i}>
                <a
                  href={urlFor(img).width(2000).url()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full picture: ${img.alt || `picture ${i + 1}`} (opens in a new tab)`}
                  className="block overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Image
                    src={urlFor(img).width(600).height(600).url()}
                    alt={img.alt || ""}
                    width={600}
                    height={600}
                    sizes="(max-width: 640px) 50vw, 260px"
                    className="aspect-square h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </a>
                {img.caption && <p className="mt-2 text-xs leading-snug text-muted-foreground">{img.caption}</p>}
              </li>
            ))}
          </ul>
          {value?.caption && (
            <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">{value.caption}</figcaption>
          )}
        </figure>
      );
    },
    // Legacy markdown tables (schemas/dataTable.ts). Scrolls sideways inside
    // its own box on phones so the page itself never does.
    dataTable: ({ value }) => {
      const rows = ((value?.rows ?? []) as { _key?: string; cells?: string[] }[]).filter((r) => r.cells?.length);
      if (rows.length < 2) return null;
      const [head, ...body] = rows;
      return (
        <div className="relative my-8 overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label="Table (scrolls sideways)">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {head.cells!.map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 align-bottom font-mono text-sm font-semibold tracking-wide text-foreground uppercase">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={row._key ?? r} className="border-t border-border">
                  {row.cells!.map((cell, i) => (
                    <td key={i} className="px-4 py-3 align-top leading-relaxed text-foreground">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
  block: essayBlocks,
  list: {
    bullet: ({ children }) => <ul className="mb-6 ml-6 list-disc space-y-2 font-essay text-[1.05rem] leading-[1.8] text-essay-ink sm:text-[1.15rem]">{children}</ul>,
    number: ({ children }) => <ol className="mb-6 ml-6 list-decimal space-y-2 font-essay text-[1.05rem] leading-[1.8] text-essay-ink sm:text-[1.15rem]">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>
    ),
    link: ({ children, value }) => {
      let href: string | undefined = value?.href;
      // A real content-data issue found across ~8 migrated posts: their
      // original source markdown has `[text]()` links with an empty URL
      // (predates this migration — the href was already lost before the
      // content ever reached blogData.json). Rendering those as `href="#"`
      // silently created a fake dead link; render the marked text plain
      // instead of pretending it points somewhere.
      if (!href) return <>{children}</>;
      const fromManus = rewriteManusHref(href);
      if (fromManus === null) return <>{children}</>;
      if (fromManus) href = fromManus;
      if (DEAD_INTERNAL_LINKS.has(href.replace(/^https?:\/\/(www\.)?tonygreenberg\.com/, "").replace(/\/$/, ""))) {
        return <>{children}</>;
      }
      // A few imported essays link to addresses that only redirect (old /assessments/<quiz>,
      // a post that moved to a full page); link to the final page and skip the hop.
      href = resolveInternalHref(href);
      const isExternal = /^https?:\/\//.test(href);
      return isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-essay-red underline decoration-essay-red underline-offset-2 hover:decoration-2"
        >
          {children}
        </a>
      ) : (
        <Link href={href} className="text-essay-red underline decoration-essay-red underline-offset-2 hover:decoration-2">
          {children}
        </Link>
      );
    },
  },
};

// The GemSpark card's own, smaller paragraph style (legacy GemSparkCallout).
const gemSparkComponents: PortableTextComponents = {
  ...portableTextComponents,
  block: {
    ...essayBlocks,
    normal: ({ children }) => <p className="mb-4 font-essay text-[0.95rem] leading-[1.85] text-essay-ink">{children}</p>,
  },
};

export { PortableText };
