import { groq } from "next-sanity";

// Lightweight teaser for a single known post, used where a marketing page
// features/links to one specific post (e.g. the homepage) without needing
// its full body.
export const postTeaserBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    title, slug, excerpt, heroImage, publishedAt, readTime
  }
`;

// Multiple posts by an exact slug list — used by pages that reference a
// known, curated set of posts (e.g. /series, the homepage's Editor's Picks)
// rather than a query filter.
export const postsBySlugsQuery = groq`
  *[_type == "post" && slug.current in $slugs]{
    title, "slug": slug.current, excerpt, heroImage, readTime
  }
`;

// All posts, full fields — used by the homepage archive, which (like its
// legacy source) does its own client-side search/category/theme filtering
// over the whole corpus rather than paging server-side. Fine at this corpus
// size (~120 posts); revisit if it grows an order of magnitude.
// Exclude the deliberately withdrawn JetBlue edition from every archive consumer.
// Remove this exclusion only as part of its approved editorial relaunch.
export const allPostsForArchiveQuery = groq`
  *[_type == "post" && slug.current != "jetblue-put-tuesday-behind-a-velvet-rope"] | order(publishedAt desc){
    _id, title, subtitle, "slug": slug.current, publishedAt, excerpt, heroImage,
    readTime, tags, category->{title, "slug": slug.current},
    // Estimated reading time (230 words a minute) for the archive's
    // reading-time filter: only about a quarter of posts have readTime set.
    "minutes": round(length(string::split(pt::text(body), " ")) / 230)
  }
`;

// Posts whose body mentions "GemSpark" — a small recurring editorial motif
// (see src/lib/content/gem-sparks.ts for the real, hand-ported subtitles;
// Portable Text has no raw-heading string left to regex the way legacy did).
export const gemSparkPostsQuery = groq`
  *[_type == "post" && pt::text(body) match "*GemSpark*"] | order(publishedAt desc) [0...5]{
    title, "slug": slug.current
  }
`;

// Site Settings (singleton)
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    siteTitle,
    tagline,
    logo,
    defaultSeo,
    navigation,
    footerColumns,
    footerText,
    socialLinks
  }
`;

// Route-keyed SEO overrides for code-driven pages (Phases 4-9)
export const pageSeoQuery = groq`
  *[_type == "pageSeo" && route == $route][0]{ seo }
`;

// Full editorial `page` documents (marketing pages whose copy is CMS-owned)
export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0]{
    title,
    slug,
    body,
    seo
  }
`;

// Blog posts
export const postsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) [$start...$end]{
    _id,
    title,
    subtitle,
    slug,
    publishedAt,
    excerpt,
    heroImage,
    readTime,
    category->{title, slug},
    author->{name, slug}
  }
`;

export const postCountQuery = groq`count(*[_type == "post"])`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    _createdAt,
    _updatedAt,
    title,
    subtitle,
    slug,
    publishedAt,
    excerpt,
    pullQuote,
    heroImage,
    readTime,
    body,
    updatedBody,
    author->{name, slug, avatar, bio},
    category->{title, slug},
    tags,
    seo,
    lastUpdated,
    shortAnswer,
    faq,
    byline,
    editorsNote,
    provenanceNote,
    formatTag,
    validityScore,
    validityLabel,
    beforeYouRead,
    lesson,
    nextSteps,
    voices,
    alsoInvolves,
    sinceWritten,
    tryThis,
    whereThisLeads,
    closingRiddle,
    "videoMoment": videoMoment{ caption, "url": file.asset->url, "mimeType": file.asset->mimeType },
    goDeeper,
    "readNext": readNext[defined(post->slug.current)]{
      reason,
      "post": post->{ _id, title, slug, publishedAt, excerpt, heroImage, formatTag, "categoryTitle": category->title }
    }
  }
`;

// Related posts: same category, excluding the current post, most recent first
export const relatedPostsQuery = groq`
  *[_type == "post" && slug.current != $slug && category._ref == $categoryId]
    | order(publishedAt desc) [0...3]{
    _id, title, slug, publishedAt, excerpt, heroImage, formatTag, "categoryTitle": category->title
  }
`;

export const recentPostsQuery = groq`
  *[_type == "post" && slug.current != $slug] | order(publishedAt desc) [0...3]{
    _id, title, slug, publishedAt, excerpt, heroImage, formatTag, "categoryTitle": category->title
  }
`;

export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current, _updatedAt }
`;

// Full-text search across posts — matches title, excerpt, tags, and body
export const searchPostsQuery = groq`
  *[_type == "post" && defined(slug.current) && (
    title match $q ||
    excerpt match $q ||
    count(tags[@ match $q]) > 0 ||
    pt::text(body) match $q
  )] | order(publishedAt desc) [0...30]{
    _id, title, slug, publishedAt, excerpt, heroImage,
    category->{title, slug}
  }
`;

// Categories, ordered by post count desc so populated ones surface first
export const categoriesQuery = groq`
  *[_type == "category"]{
    _id,
    title,
    slug,
    "postCount": count(*[_type == "post" && references(^._id)])
  } | order(postCount desc, title asc)
`;

export const postsByCategoryQuery = groq`
  *[_type == "post" && category->slug.current == $categorySlug]
    | order(publishedAt desc) [$start...$end]{
    _id, title, slug, publishedAt, excerpt, heroImage,
    category->{title, slug}
  }
`;

// A category page with fewer posts than this is too thin to be worth
// indexing: noindexed (still followed) and left out of the sitemap.
export const MIN_INDEXABLE_CATEGORY_POSTS = 3;

export const postCountByCategoryQuery = groq`
  count(*[_type == "post" && category->slug.current == $categorySlug])
`;

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0]{_id, title, description}
`;

export const allCategorySlugsQuery = groq`
  *[_type == "category" && defined(slug.current)]{ "slug": slug.current }
`;

// Redirect map (Phase 12 — Manus/legacy URL -> Next.js URL)
export const allRedirectsQuery = groq`
  *[_type == "redirect"]{ source, destination, permanent }
`;

// /the-index: every post's card fields (titles, excerpts, format tags,
// category and tags feed its search and "three next reads").
export const indexPostsQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    "slug": slug.current, title, publishedAt, excerpt, heroImage, formatTag,
    "category": category->title, tags
  }
`;

// /the-index full-text search: each post's plain body text (original and
// "Updated for today" versions), lowercased. ~1.3 MB, so it's only read on
// the server (src/app/the-index/actions.ts), never sent to the browser.
export const indexPostTextQuery = groq`
  *[_type == "post" && defined(slug.current)]{
    "slug": slug.current,
    "text": lower(coalesce(pt::text(body), "") + " " + coalesce(pt::text(updatedBody), ""))
  }
`;
