import * as gh from "@/lib/admin/github-client";
import { isPathDenied, isPathReadDenied, isSanityTypeAllowed } from "@/lib/admin/guardrails";
// Read-only admin lookups, not a page render — sanityFetch()'s revalidation
// tags (CONTRIBUTING.md rule 9) don't apply to an ad-hoc GROQ query here.
import { client as sanityReadClient } from "@/lib/sanity/client";
import {
  attachImageToDraft,
  createDraft,
  deleteDraft,
  getDocumentForEditing,
  isImageField,
  patchDraft,
  uploadImageAsset,
  uploadFileAsset,
  checkCrop,
  checkFocus,
  cropImageInDraft,
  addGalleryToDraft,
  type ImageField,
} from "@/lib/admin/sanity-content";
import { checkPageSeo } from "@/lib/admin/seo-check";
import { GALLERY_MAX, GALLERY_MIN } from "@/lib/content/gallery-limits";
import { checkQrTarget, clampQrSize, makeQrPng, QR_DEFAULT_PX, QR_MAX_PX, QR_MIN_PX } from "@/lib/admin/qr-code";
import { checkPageLinks, MAX_LINKS } from "@/lib/admin/link-check";
import { checkCode } from "@/lib/admin/code-check";
import { checkLighthouse } from "@/lib/admin/lighthouse-check";
import { getAnalyticsSummary } from "@/lib/admin/ga4-client";
import {
  GSC_DIMENSIONS,
  GSC_FILTER_OPERATORS,
  GSC_SEARCH_TYPES,
  getSearchPerformance,
  inspectUrls,
  listSitemaps,
  listSites,
} from "@/lib/admin/gsc-client";
import {
  checkFileMatchesPath,
  OPENAI_FILE_SCHEMA,
  resolveBinaryInput,
} from "@/lib/admin/binary-upload";
import {
  CLICKUP_NOT_CONFIGURED,
  createClickupTask,
  deleteClickupTask,
  isClickupConfigured,
  updateClickupTask,
  type ClickupTaskFields,
} from "@/lib/admin/clickup-client";
import {
  REPORT_DEFAULTS,
  generateReportPdf,
  type ReportDocumentInfo,
  type ReportSection,
} from "@/lib/admin/report-pdf";
import { esc, sendEmail } from "@/lib/email";

// Core tool set ported from ramprate-ui's src/lib/admin/tools.ts: repo file
// tools (always on an admin/mcp-* branch, never the default branch), Sanity
// draft tools, and checks. Lighthouse, GA4 and Search Console (read-only)
// were added 2026-10-02. ClickUp tasks, send_email and create_report (PDF
// emailed via Resend, @react-pdf/renderer approved by the owner) were added
// 2026-10-16. ramprate's get_attachment / create_download are not ported:
// they only work in a chat page with attachments, which ramprate's own MCP
// server leaves out too and this site doesn't have.
// Plain JSON-schema objects, handed straight to the MCP SDK's tools/list.
export const ADMIN_TOOLS = [
  {
    name: "github_list_dir",
    description:
      "List files and subdirectories at a path in the repo, relative to repo root. Use an empty string for the repo root.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description:
            'e.g. "src/app/about". Use "" (empty string) for the repo root — do not pass quotes, "." or "/".',
        },
      },
      required: ["path"],
    },
  },
  {
    name: "github_read_file",
    description:
      "Read the current contents of a file in the repo. Always do this before editing a file.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "e.g. src/app/about/page.tsx" },
      },
      required: ["path"],
    },
  },
  {
    name: "github_search_code",
    description:
      "Find where something lives in the code, so you know which file to read and edit. Searches file names AND the text inside files. Use words a person would see on the page (a headline, a button label), a component or page name (e.g. \"HeroSection\", \"find-your-coffee\"), or a route. Returns matching file paths, and the matching lines with their line numbers. Start here instead of browsing folders with github_list_dir. Pass this change's change_id to search its own version of the code.",
    input_schema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description:
            'Words or a name to look for, e.g. "Find Your Love Language" or "brewsoul-quiz". Plain words, no regex; ignores upper/lower case.',
        },
        path_prefix: {
          type: "string",
          description:
            'Optional: only look inside this folder, e.g. "src/components" or "src/lib/content".',
        },
      },
      required: ["query"],
    },
  },
  {
    name: "github_edit_file",
    description:
      "The easiest, safest way to change code: replace exact pieces of text in one file, without rewriting the whole file. Read the file first (github_read_file), then for each change pass `old_text` copied EXACTLY from the file (same spaces and line breaks, include a few surrounding words so it appears only once) and the `new_text` to put in its place. Edits apply in order, all or nothing: if any old_text is missing or appears more than once, nothing is saved and the error says which edit and why. Committed to the change's own working branch (admin/mcp-*), never the live site directly. Use github_write_file only for a new file or a full rewrite.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "e.g. src/app/about/page.tsx" },
        edits: {
          type: "array",
          description: "One or more replacements, applied in order.",
          items: {
            type: "object",
            properties: {
              old_text: {
                type: "string",
                description: "Exact text currently in the file. Must appear exactly once.",
              },
              new_text: {
                type: "string",
                description: "What to put in its place (empty string deletes it).",
              },
            },
            required: ["old_text", "new_text"],
          },
        },
        message: {
          type: "string",
          description: "Short commit message describing the change.",
        },
      },
      required: ["path", "edits", "message"],
    },
  },
  {
    name: "github_write_file",
    description:
      "Create or update a file with new content. Committed to the pending change's working branch (admin/mcp-*), never the default branch directly. Pass the FULL new file content, not a diff.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string" },
        content: { type: "string" },
        message: {
          type: "string",
          description: "Short commit message describing the change.",
        },
      },
      required: ["path", "content", "message"],
    },
  },
  {
    name: "github_delete_file",
    description:
      "Delete a file. Committed to the pending change's working branch (admin/mcp-*), never the default branch directly.",
    input_schema: {
      type: "object" as const,
      properties: { path: { type: "string" }, message: { type: "string" } },
      required: ["path", "message"],
    },
  },
  {
    name: "github_write_binary_file",
    description:
      "Write an image, PDF or other binary file into this change. Send the file ONE of these ways: `file` (ChatGPT: the file the person attached, ChatGPT fills it in), `source_url` (a public https link to the file), or `base64Content` (only if you truly have the file's bytes). You cannot turn a picture you can see in the chat into base64, so never try: if the person attached a file and `file` isn't available (e.g. in Claude), call request_upload_link and give them the link instead. The file's name ending must match what it really is (.png, .jpg, .webp, .svg, .pdf...). Content images belong in Sanity, not the repo: public/ is for site-chrome assets only (favicon, brand marks).",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description:
            "Where to save it in the repo, e.g. public/images/tsi-hero.png",
        },
        file: OPENAI_FILE_SCHEMA,
        source_url: {
          type: "string",
          description: "A public https link straight to the file.",
        },
        base64Content: {
          type: "string",
          description:
            "The file's real bytes as base64. Not for attached files.",
        },
        message: { type: "string" },
      },
      required: ["path", "message"],
    },
  },
  {
    name: "seo_check_page",
    description:
      "Fetch a live page on the deployed site and report its title, meta description, canonical URL, OG tags, H1s, and JSON-LD block count — a quick SEO health check. Checks the LIVE production site, not the working branch.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Site route, e.g. /growth or /" },
      },
      required: ["path"],
    },
  },
  {
    name: "check_links",
    description:
      `Check every link, picture and video on one LIVE page and report which are broken (404, 500, no answer). "blocked" means an outside site refused the robot check (401/403/429): open those by hand before calling them broken. Checks up to ${MAX_LINKS} addresses per page. Use it after publishing, or when someone reports a dead link.`,
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Site route, e.g. /blog/my-post or /" },
      },
      required: ["path"],
    },
  },
  {
    name: "check_code_quality",
    description:
      "Check proposed file content BEFORE writing it: runs ESLint and flags this project's house-rule violations from CONTRIBUTING.md (inline style={{}}, <img> instead of next/image, framer-motion, non-canonical Tailwind classes, Manus URLs, ellipsis loading text, write-client in a Client Component). Always call this on .ts/.tsx content before github_write_file, and fix anything it flags first.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description:
            "The file path this content is for, e.g. src/app/about/page.tsx",
        },
        content: { type: "string" },
      },
      required: ["path", "content"],
    },
  },
  {
    name: "check_pr_status",
    description:
      "Check the real, current status of every automatic check on the pending change (the Netlify deploy-preview build, plus any GitHub Actions checks) — call this any time the admin asks about a failing check, mentions an error or the workflow, or before telling them something is ready to publish. If checks are still running, this call itself waits up to ~20s for them to finish before returning — you do not need to (and cannot) wait on your own between calls. If the result still comes back with status \"pending\" and a `note` field, that means it's still running even after that wait — just call this tool again rather than telling the admin you'll 'wait' or 'check back'; there's no real timer on your side to do that with. Returns each check's name and whether it's passing, still running, or failed, with a failed check's id (for get_check_log_excerpt) and a link. ALL of these checks block Publish equally — none of them are cosmetic-only.",
    input_schema: {
      type: "object" as const,
      properties: {},
      required: [],
    },
  },
  {
    name: "get_check_log_excerpt",
    description:
      "Get the tail of the real log output for one failed check, by its id from check_pr_status's failingChecks. Use this to see the actual error (a type error, an ESLint rule, a build failure) instead of guessing — then fix the real file(s) that caused it.",
    input_schema: {
      type: "object" as const,
      properties: {
        checkRunId: {
          type: "number",
          description: "The id field from a failingChecks entry.",
        },
      },
      required: ["checkRunId"],
    },
  },
  {
    name: "lighthouse_check_page",
    description:
      "Run a real Lighthouse audit (via Google's PageSpeed Insights API) against a page on the deployed tonygreenberg.com site (MCP_SITE_ORIGIN, the Netlify site until DNS cutover). Returns performance/accessibility/best-practices/SEO scores (0-100) plus the top failing audits. Takes 20-60 seconds. Read-only.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Site route, e.g. /about or /" },
        strategy: {
          type: "string",
          enum: ["mobile", "desktop"],
          description: "Defaults to mobile",
        },
      },
      required: ["path"],
    },
  },
  {
    name: "check_analytics",
    description:
      "Pull real Google Analytics 4 traffic for tonygreenberg.com over the last N days: total sessions, active users and pageviews, plus the top 10 pages by views. Read-only.",
    input_schema: {
      type: "object" as const,
      properties: {
        days: {
          type: "number",
          description: "Lookback window in days. Defaults to 7.",
        },
      },
      required: [],
    },
  },
  {
    name: "search_console_sites",
    description:
      "List every Google Search Console property the site's service account can access, with its permission level. Read-only. If tonygreenberg.com is missing, a human must add the service account (GOOGLE_GA_CLIENT_EMAIL) as a user on that property in Search Console (Settings -> Users and permissions).",
    input_schema: {
      type: "object" as const,
      properties: {},
      required: [],
    },
  },
  {
    name: "search_console_performance",
    description:
      "Real Google Search Console search performance: clicks, impressions, CTR (%) and average position, overall and broken down by query, page, country, device, date and/or search appearance, with optional filters and a period-over-period comparison. Read-only. Use it for: top keywords, top pages, which queries a page ranks for, ranking drops, CTR opportunities (high impressions, low CTR), daily trends. Data lags ~2-3 days. Defaults: tonygreenberg.com, last 28 days, by query, 25 rows, web search.",
    input_schema: {
      type: "object" as const,
      properties: {
        site: {
          type: "string",
          description:
            'Property or domain, e.g. "tonygreenberg.com" or "sc-domain:tonygreenberg.com". Defaults to tonygreenberg.com.',
        },
        days: {
          type: "number",
          description:
            "Lookback window in days ending ~3 days ago. Default 28. Ignored if startDate is given. Search Console keeps 16 months.",
        },
        startDate: { type: "string", description: "YYYY-MM-DD (optional)." },
        endDate: { type: "string", description: "YYYY-MM-DD (optional)." },
        dimensions: {
          type: "array",
          items: { type: "string", enum: [...GSC_DIMENSIONS] },
          description:
            'Breakdown, e.g. ["query"], ["page"], ["page","query"], ["date"]. Default ["query"].',
        },
        filters: {
          type: "array",
          description:
            'Narrow results, e.g. [{"dimension":"page","operator":"contains","expression":"/blog/"}] (country = ISO 3166-1 alpha-3, lowercase; device = DESKTOP|MOBILE|TABLET).',
          items: {
            type: "object",
            properties: {
              dimension: { type: "string", enum: [...GSC_DIMENSIONS] },
              operator: { type: "string", enum: [...GSC_FILTER_OPERATORS] },
              expression: { type: "string" },
            },
            required: ["dimension", "expression"],
          },
        },
        rowLimit: {
          type: "number",
          description: "Rows to return, 1-1000. Default 25.",
        },
        searchType: {
          type: "string",
          enum: [...GSC_SEARCH_TYPES],
          description: "Default web.",
        },
        compare: {
          type: "boolean",
          description:
            "Also fetch the previous period of the same length and return a `change` per row (position change is positive when ranking improved).",
        },
      },
      required: [],
    },
  },
  {
    name: "search_console_inspect_url",
    description:
      "Google Search Console URL Inspection for up to 20 page URLs: whether Google has indexed each page and why not, last crawl time, robots.txt/fetch status, Google-chosen vs declared canonical (flags mismatches), sitemaps and referring URLs, rich results and their issues. Read-only. This API cannot request indexing; that button exists only in the Search Console website.",
    input_schema: {
      type: "object" as const,
      properties: {
        urls: {
          type: "array",
          items: { type: "string" },
          description: "Full page URLs, e.g. https://tonygreenberg.com/about",
        },
        site: {
          type: "string",
          description: "Property the URLs belong to. Defaults to tonygreenberg.com.",
        },
      },
      required: ["urls"],
    },
  },
  {
    name: "search_console_sitemaps",
    description:
      "List the sitemaps submitted in Google Search Console, with last submitted/downloaded dates, pending state, error and warning counts and URLs submitted. Read-only (submitting or deleting a sitemap is done in the Search Console website).",
    input_schema: {
      type: "object" as const,
      properties: {
        site: {
          type: "string",
          description: "Property. Defaults to tonygreenberg.com.",
        },
      },
      required: [],
    },
  },
  {
    name: "sanity_query",
    description:
      "Run a read-only GROQ query against the live Sanity dataset to look up current content.",
    input_schema: {
      type: "object" as const,
      properties: { groq: { type: "string" } },
      required: ["groq"],
    },
  },
  {
    name: "sanity_get_document",
    description:
      "Get a Sanity document by its published id. Resolves to the in-progress draft if one exists.",
    input_schema: {
      type: "object" as const,
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "sanity_patch_document",
    description:
      "Patch fields on an existing Sanity document. Writes to a DRAFT only — the live document is untouched until the admin publishes.",
    input_schema: {
      type: "object" as const,
      properties: {
        id: { type: "string" },
        patch: {
          type: "object",
          description: "Fields to set on the document.",
          additionalProperties: true,
        },
      },
      required: ["id", "patch"],
    },
  },
  {
    name: "sanity_create_document",
    description:
      "Create a new Sanity document as a DRAFT — not live until the admin publishes.",
    input_schema: {
      type: "object" as const,
      properties: {
        docType: { type: "string", description: "Sanity document _type." },
        fields: {
          type: "object",
          description: "The new document's fields.",
          additionalProperties: true,
        },
      },
      required: ["docType", "fields"],
    },
  },
  {
    name: "sanity_upload_image",
    description:
      "Upload a picture into Sanity (where every essay image lives) and, optionally, place it on a post as a DRAFT: as the hero image, or inline in the essay text (body = the original version, updatedBody = the updated version). Nothing goes live until the change is published. Send the picture ONE of these ways: `file` (ChatGPT: the file the person attached), `source_url` (a public https link straight to the image), or `base64Content` (only if you truly have the bytes; you cannot turn a picture you see in the chat into base64). PNG, JPG, WebP, GIF or AVIF, up to 8 MB; heroes should be at least 1200x630. `alt` is required: describe what the picture shows. Without `attach_to` it only uploads and returns the asset id, which you can then use in sanity_patch_document.",
    input_schema: {
      type: "object" as const,
      properties: {
        filename: {
          type: "string",
          description:
            "A short file name with the real ending, e.g. gratitude-circus-2014.png",
        },
        file: OPENAI_FILE_SCHEMA,
        source_url: {
          type: "string",
          description: "A public https link straight to the image.",
        },
        base64Content: {
          type: "string",
          description: "The image's real bytes as base64. Not for attached files.",
        },
        alt: {
          type: "string",
          description:
            "What the picture shows, in plain words (for screen readers and Google).",
        },
        caption: {
          type: "string",
          description:
            "Optional caption under an inline picture. Without one, the alt text is shown.",
        },
        attach_to: {
          type: "object",
          description:
            "Optional: where to put the picture on a post (written to its draft).",
          properties: {
            documentId: {
              type: "string",
              description: "The post's id (from sanity_query).",
            },
            field: {
              type: "string",
              enum: ["heroImage", "body", "updatedBody"],
              description:
                "heroImage replaces the main picture; body / updatedBody add it inside the original / updated essay text.",
            },
            afterBlockKey: {
              type: "string",
              description:
                "For body / updatedBody: the _key of the paragraph the picture goes after (read it with sanity_get_document). Leave out to add it at the end.",
            },
          },
          required: ["documentId", "field"],
        },
      },
      required: ["filename", "alt"],
    },
  },
  {
    name: "sanity_add_gallery",
    description:
      `Put a gallery (a grid of ${GALLERY_MIN}-${GALLERY_MAX} pictures: 2 across on phones, 3 on wider screens, each opens full size when tapped) into an essay's text, on the post's DRAFT. Upload each picture first with sanity_upload_image WITHOUT attach_to and pass the assetIds it returns, in the order they should appear, each with real alt text. afterBlockKey = the _key of the paragraph to put it after (from sanity_get_document); leave it out to add it at the end. Each picture's focus point (sanity_crop_image) decides what its square tile shows.`,
    input_schema: {
      type: "object" as const,
      properties: {
        documentId: { type: "string", description: "The post's _id." },
        field: {
          type: "string",
          enum: ["body", "updatedBody"],
          description: "body = the original essay text; updatedBody = the 'Updated for today' version.",
        },
        images: {
          type: "array",
          description: `${GALLERY_MIN}-${GALLERY_MAX} pictures, in order.`,
          items: {
            type: "object",
            properties: {
              assetId: { type: "string", description: "From sanity_upload_image, e.g. image-abc123-1600x900-jpg" },
              alt: { type: "string", description: "What the picture shows, in plain words." },
              caption: { type: "string", description: "Optional short line under this picture." },
            },
            required: ["assetId", "alt"],
          },
        },
        afterBlockKey: { type: "string", description: "Optional: the _key of the paragraph to put the gallery after." },
        caption: { type: "string", description: "Optional line under the whole gallery." },
      },
      required: ["documentId", "field", "images"],
    },
  },
  {
    name: "sanity_upload_file",
    description:
      "Upload a video, GIF, PDF or audio file into Sanity and get back a PERMANENT public link (cdn.sanity.io/files/...) to use on the site: link it from an essay, put it in a button, share it, or turn it into a QR code. For pictures that show inside an essay use sanity_upload_image instead. Send the file ONE of these ways: `file` (ChatGPT: the file the person attached), `source_url` (a public https link straight to the file), or `base64Content` (only if you truly have the bytes). MP4, WebM, MOV, GIF, PDF, MP3 or M4A, up to 8 MB (ask for a shorter or compressed video if it is bigger). The file is stored as-is; nothing on the site changes until something links to it.",
    input_schema: {
      type: "object" as const,
      properties: {
        filename: {
          type: "string",
          description:
            "A short file name with the real ending, e.g. thanksdoing-2026.mp4",
        },
        file: OPENAI_FILE_SCHEMA,
        source_url: {
          type: "string",
          description: "A public https link straight to the file.",
        },
        base64Content: {
          type: "string",
          description: "The file's real bytes as base64. Not for attached files.",
        },
        description: {
          type: "string",
          description:
            "What the file is, in plain words (kept with the file in Sanity so people can find it later).",
        },
      },
      required: ["filename", "description"],
    },
  },
  {
    name: "make_qr_code",
    description:
      `Make a QR code for any https link (a page, a video, a PDF) and store it in Sanity as a picture with a PERMANENT public link, ready to print, put in slides, or place on a post with sanity_patch_document. Black on white, scannable from a phone. Size ${QR_MIN_PX}-${QR_MAX_PX} px (default ${QR_DEFAULT_PX}). Nothing on the site changes until something uses the picture.`,
    input_schema: {
      type: "object" as const,
      properties: {
        url: {
          type: "string",
          description: "The https link the QR code should open, e.g. https://tonygreenberg.com/thanksdoing",
        },
        label: {
          type: "string",
          description: "What the code is for, in plain words (used for the file name and the picture's alt text).",
        },
        size: {
          type: "number",
          description: `Width and height in pixels, ${QR_MIN_PX}-${QR_MAX_PX}. Default ${QR_DEFAULT_PX} (fine for print up to about 10 cm).`,
        },
      },
      required: ["url", "label"],
    },
  },
  {
    name: "sanity_crop_image",
    description:
      "Crop a picture that is already on an essay (post), or set the point to keep in frame, without uploading it again. Sanity keeps the original; the crop is written to the post's DRAFT and shows everywhere the picture appears once the change is published. `crop` = how much to cut off each side as a fraction (0.1 = 10%); `focus` = the point that must stay visible when a layout trims the picture further (e.g. a face), 0-1 from the top left. For a picture inside the text (body/updatedBody) pass its `imageKey` (_key, from sanity_get_document). Returns a preview link of the cropped picture: show it to the person before submitting. Pictures are already compressed and resized for each screen by Sanity's CDN, so there is no separate compress step.",
    input_schema: {
      type: "object" as const,
      properties: {
        documentId: { type: "string", description: "The post's _id." },
        field: {
          type: "string",
          enum: ["heroImage", "body", "updatedBody"],
          description: "heroImage, or body / updatedBody for a picture inside the text.",
        },
        imageKey: {
          type: "string",
          description: "Only for body/updatedBody: the picture's _key.",
        },
        crop: {
          type: "object",
          description: "Fraction to cut off each side, 0-0.9. Leave a side out for 0. All 0 = no crop.",
          properties: {
            top: { type: "number" },
            bottom: { type: "number" },
            left: { type: "number" },
            right: { type: "number" },
          },
        },
        focus: {
          type: "object",
          description: "Optional point to keep in frame, x and y from 0 to 1 (0.5, 0.3 = centre, upper third).",
          properties: { x: { type: "number" }, y: { type: "number" } },
        },
      },
      required: ["documentId", "field"],
    },
  },
  {
    name: "create_clickup_task",
    description:
      'Create a task in ClickUp. This is a REAL, immediately-visible task on the live board, not a draft, so confirm the details with the person before calling it. Defaults to the tonygreenberg.com list in the Technology & Web space; pass listId as the alias "tonygreenberg.com" or a raw ClickUp list ID to target a different list. If ClickUp access isn\'t set up on the server, it says so: tell the person to ask the webmaster.',
    input_schema: {
      type: "object" as const,
      properties: {
        name: { type: "string", description: "Task title." },
        description: { type: "string" },
        priority: { type: "string", enum: ["urgent", "high", "normal", "low"] },
        dueDate: { type: "string", description: "ISO date, e.g. 2026-11-10." },
        listId: {
          type: "string",
          description: 'Alias ("tonygreenberg.com") or a raw ClickUp list ID. Defaults to "tonygreenberg.com".',
        },
      },
      required: ["name"],
    },
  },
  {
    name: "update_clickup_task",
    description:
      "Update an existing ClickUp task's name, description, priority, due date, or status. This changes the REAL, live task immediately, so confirm with the person first.",
    input_schema: {
      type: "object" as const,
      properties: {
        taskId: { type: "string", description: "ClickUp task ID." },
        name: { type: "string" },
        description: { type: "string" },
        priority: { type: "string", enum: ["urgent", "high", "normal", "low"] },
        dueDate: { type: "string", description: "ISO date, e.g. 2026-11-10." },
        status: {
          type: "string",
          description:
            'The list\'s exact status name (e.g. "to do", "in progress", "complete"). These vary per list, so check the task or list first if unsure.',
        },
      },
      required: ["taskId"],
    },
  },
  {
    name: "delete_clickup_task",
    description:
      "Permanently delete a ClickUp task. This is irreversible on the real, live board, so always confirm with the person before calling this.",
    input_schema: {
      type: "object" as const,
      properties: { taskId: { type: "string", description: "ClickUp task ID." } },
      required: ["taskId"],
    },
  },
  {
    name: "send_email",
    description:
      "Send a real email via Resend, from a verified @tonygreenberg.com sender. This is a live send, not a draft: confirm the recipient and content with the person before calling this, unless they've explicitly asked for a test send.",
    input_schema: {
      type: "object" as const,
      properties: {
        to: {
          type: "string",
          description: "Recipient email address (or several, separated by commas).",
        },
        subject: { type: "string" },
        text: { type: "string", description: "Plain-text body." },
        html: {
          type: "string",
          description: "Optional HTML body. Built from text if omitted.",
        },
        from: {
          type: "string",
          description:
            'Optional sender on @tonygreenberg.com, e.g. "Tony Greenberg <trust@tonygreenberg.com>". Defaults to the site\'s standard sender.',
        },
      },
      required: ["to", "subject", "text"],
    },
  },
  {
    name: "create_report",
    description:
      "Generate a Tony Greenberg PDF report (dark cover with the Tony Greenberg wordmark, gold accents, page numbers on every page, optional document-info + contents page, paragraphs, bullet lists, numbered steps, callouts, tables) and email it as an attachment via Resend. Confirm the recipients with the person before calling, since this sends an email. Always fixed to the site's own gold / near-black / cream palette, never other colors. Give it structured sections (heading + paragraphs/callout/table), not raw HTML.",
    input_schema: {
      type: "object" as const,
      properties: {
        title: { type: "string", description: 'Report title, e.g. "Weekly Traffic Summary".' },
        subtitle: { type: "string" },
        date: { type: "string", description: 'Display date, e.g. "October 16, 2026".' },
        sections: {
          type: "array",
          description: "Ordered list of report sections.",
          items: {
            type: "object",
            properties: {
              heading: { type: "string" },
              paragraphs: { type: "array", items: { type: "string" } },
              bullets: { type: "array", items: { type: "string" }, description: "Bulleted list items." },
              steps: { type: "array", items: { type: "string" }, description: "Numbered steps, in order." },
              callout: { type: "string" },
              table: {
                type: "object",
                properties: {
                  headers: { type: "array", items: { type: "string" } },
                  rows: { type: "array", items: { type: "array", items: { type: "string" } } },
                },
              },
            },
            required: ["heading"],
          },
        },
        eyebrow: {
          type: "string",
          description: `Small gold label above the cover title, e.g. "Internal Guide". Defaults to "${REPORT_DEFAULTS.eyebrow}".`,
        },
        preparedBy: {
          type: "string",
          description: `Footer credit. Defaults to "${REPORT_DEFAULTS.preparedBy}".`,
        },
        documentInfo: {
          type: "object",
          description:
            "Optional. When given, adds a Document information page and a numbered Contents list after the cover (use for manuals, SOPs, guides).",
          properties: {
            version: { type: "string" },
            owner: { type: "string" },
            audience: { type: "string" },
            purpose: { type: "string" },
            classification: { type: "string", description: 'e.g. "Internal use only".' },
          },
        },
        recipients: {
          type: "array",
          items: { type: "string" },
          description: "Email addresses to send the report to.",
        },
        emailSubject: { type: "string" },
      },
      required: ["title", "subtitle", "date", "sections", "recipients", "emailSubject"],
    },
  },
];

export interface AdminToolContext {
  getReadBranch: () => Promise<string>;
  ensureWriteBranch: () => Promise<string>;
  getPRNumber: () => Promise<number | null>;
  log: (entry: string) => void;
  // Ties a Sanity document to the current change before it's edited. Returns
  // a reason to refuse (no change started, it belongs to another waiting
  // change, or it has unsaved Studio edits) or null to go ahead.
  claimContent: (item: { id: string; type: string; title: string; isNew: boolean }) => Promise<string | null>;
}

export interface ToolCallResult {
  output: unknown;
  isError?: boolean;
}

export const EMAIL_NOT_CONFIGURED =
  "Email isn't set up on the server (RESEND_API_KEY). Ask the webmaster.";
export const EMAIL_REFUSED =
  "The email wasn't sent: Resend refused it or couldn't be reached. Nothing went out; try again or ask the webmaster.";
export const SENDER_DOMAIN = "tonygreenberg.com";

function looksLikeEmail(address: string): boolean {
  return /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(address);
}

// Resend only sends from the verified domain, so refuse any other sender
// up front with a clear reason. Accepts "Name <x@tonygreenberg.com>" too.
function isSiteSender(from: string): boolean {
  const address = (from.match(/<([^>]+)>\s*$/)?.[1] ?? from).trim().toLowerCase();
  return looksLikeEmail(address) && address.endsWith(`@${SENDER_DOMAIN}`);
}

function textToHtml(text: string): string {
  return text
    .split(/\n{2,}/)
    .map((para) => `<p>${esc(para).replace(/\n/g, "<br>")}</p>`)
    .join("\n");
}

export function reportFilename(title: string): string {
  const slug = title.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "");
  return `${slug || "report"}.pdf`;
}

// Keeps a value the caller passed on purpose, even an empty string (e.g. to
// clear a ClickUp description), and drops one that wasn't passed at all.
function optionalText(value: unknown): string | undefined {
  return value === undefined || value === null ? undefined : String(value);
}

async function clickupCall(action: string, fn: () => Promise<unknown>): Promise<ToolCallResult> {
  try {
    return { output: await fn() };
  } catch (err) {
    return {
      output: { error: err instanceof Error ? err.message : `Failed to ${action} the ClickUp task` },
      isError: true,
    };
  }
}

function optionalString(value: unknown): string | undefined {
  const s = typeof value === "string" ? value.trim() : "";
  return s || undefined;
}

// Google read tools: turn a thrown error (missing env var, no access to the
// property, quota) into a tool error the client can show, not a crash.
async function googleCall(fn: () => Promise<unknown>, fallback: string): Promise<ToolCallResult> {
  try {
    return { output: await fn() };
  } catch (err) {
    return { output: { error: err instanceof Error ? err.message : fallback }, isError: true };
  }
}

function denied(path: string): ToolCallResult {
  return {
    output: {
      error: `"${path}" is off-limits to the MCP agent and cannot be read or modified.`,
    },
    isError: true,
  };
}

// The model sometimes hands us a path that's been JSON-quoted (`""`,
// `"src/app"`), prefixed (`./`, `/`), or given a placeholder (`.`, `root`)
// for the repo root. Normalize all of it to a clean repo-relative path
// (`""` === root) before it reaches the GitHub API — a literal `""` was
// getting URL-encoded to `%22%22` and 404ing.
export function normalizeRepoPath(raw: unknown): string {
  let p = String(raw ?? "").trim();
  while (
    p.length >= 2 &&
    ((p.startsWith('"') && p.endsWith('"')) ||
      (p.startsWith("'") && p.endsWith("'")))
  ) {
    p = p.slice(1, -1).trim();
  }
  p = p.replace(/^\.?\/+/, "").replace(/\/+$/, "");
  if (p === "." || p === "/" || p.toLowerCase() === "root") return "";
  return p;
}

export interface TextEdit {
  old_text: string;
  new_text: string;
}

// Applies exact-text replacements in order, all or nothing. Each old_text
// must occur exactly once in the file as it stands after the earlier edits,
// so an edit can never land in the wrong place.
export function applyTextEdits(
  content: string,
  edits: TextEdit[],
): { ok: true; content: string } | { ok: false; error: string } {
  let next = content;
  for (const [i, edit] of edits.entries()) {
    const label = `Edit ${i + 1} of ${edits.length}`;
    if (!edit.old_text) {
      return { ok: false, error: `${label}: old_text is empty. Copy the exact text to replace from the file.` };
    }
    const count = next.split(edit.old_text).length - 1;
    if (count === 0) {
      return {
        ok: false,
        error: `${label}: old_text was not found. Read the file again with github_read_file and copy the text exactly (spaces, quotes and line breaks matter).`,
      };
    }
    if (count > 1) {
      return {
        ok: false,
        error: `${label}: old_text appears ${count} times. Include more of the surrounding text so it matches only one place.`,
      };
    }
    next = next.replace(edit.old_text, () => edit.new_text);
  }
  return { ok: true, content: next };
}

function parseEdits(raw: unknown): TextEdit[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const edits: TextEdit[] = [];
  for (const e of raw) {
    if (!e || typeof e !== "object") return null;
    const { old_text, new_text } = e as Record<string, unknown>;
    if (typeof old_text !== "string" || typeof new_text !== "string") return null;
    edits.push({ old_text, new_text });
  }
  return edits;
}

const SEARCH_NAME_LIMIT = 30;
const SEARCH_TEXT_FILE_LIMIT = 20;
const SEARCH_LINES_PER_FILE = 3;

export interface SearchResult {
  fileNameMatches: string[];
  textMatches: Array<{ path: string; lines: string[] }>;
  textMatchFileCount: number;
}

// File names match the query as a slug ("find your coffee" finds
// find-your-coffee) or by containing every word; text matches are lines that
// contain the whole query, ignoring case, with line numbers so the caller can
// go straight to the spot. Code (src/) is listed before docs and the legacy
// reference copy.
export function searchRepoFiles(
  files: Array<{ path: string; content: string }>,
  query: string,
): SearchResult {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const slug = q.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const rank = (p: string) => (p.startsWith("src/") ? 0 : p.startsWith("_legacy") ? 2 : 1);
  const sorted = [...files].sort((a, b) => rank(a.path) - rank(b.path));

  const fileNameMatches = sorted
    .map((f) => f.path)
    .filter((p) => {
      const lower = p.toLowerCase();
      return (!!slug && lower.includes(slug)) || words.every((w) => lower.includes(w));
    })
    .slice(0, SEARCH_NAME_LIMIT);

  const allText = sorted.flatMap((f) => {
    const lines: string[] = [];
    f.content.split("\n").forEach((line, i) => {
      if (line.toLowerCase().includes(q)) lines.push(`${i + 1}: ${line.trim().slice(0, 200)}`);
    });
    return lines.length ? [{ path: f.path, lines: lines.slice(0, SEARCH_LINES_PER_FILE) }] : [];
  });

  return {
    fileNameMatches,
    textMatches: allText.slice(0, SEARCH_TEXT_FILE_LIMIT),
    textMatchFileCount: allText.length,
  };
}

export const IMAGE_NAME = /^[\w.-]{1,120}\.(png|jpe?g|webp|gif|avif)$/i;
export const MEDIA_FILE_NAME = /^[\w.-]{1,120}\.(mp4|webm|mov|gif|pdf|mp3|m4a)$/i;

function pathRequired(): ToolCallResult {
  return {
    output: { error: "A repo-relative file path is required." },
    isError: true,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// A plain chat client (Claude.ai, ChatGPT) has no way to "wait 60s and check
// again" on its own - it only acts on conversation turns, so asking it to
// wait produces either a stall or a claimed wait that never really
// happened. Doing the waiting here instead means a single call gives an
// honest, current answer: either it resolved within this window, or the
// result says so explicitly and the caller should call again - a real
// instruction instead of asking the model to fake a timer it doesn't have.
// Bounded well under Netlify's synchronous function timeout (worst case,
// free-tier: 10s; this repo's actual plan has handled longer single calls
// already, but there's no reason to push that margin for a status check).
const CHECK_WAIT_BUDGET_MS = 20_000;
const CHECK_POLL_INTERVAL_MS = 3_000;

export async function waitForChecks(
  prNumber: number,
): Promise<gh.PRChecksDetail & { note?: string }> {
  const start = Date.now();
  let detail = await gh.getPRChecksDetail(prNumber);
  while (
    detail.status === "pending" &&
    Date.now() - start < CHECK_WAIT_BUDGET_MS
  ) {
    await sleep(CHECK_POLL_INTERVAL_MS);
    detail = await gh.getPRChecksDetail(prNumber);
  }
  if (detail.status === "pending") {
    return {
      ...detail,
      note: `Still pending after waiting ~${Math.round((Date.now() - start) / 1000)}s. Call check_pr_status again.`,
    };
  }
  return detail;
}

export async function runAdminTool(
  name: string,
  input: Record<string, unknown>,
  ctx: AdminToolContext,
): Promise<ToolCallResult> {
  switch (name) {
    case "github_list_dir": {
      const path = normalizeRepoPath(input.path);
      const entries = await gh.listDir(path, await ctx.getReadBranch());
      return { output: entries };
    }

    case "github_read_file": {
      const path = normalizeRepoPath(input.path);
      if (!path) return pathRequired();
      if (isPathReadDenied(path)) return denied(path);
      const file = await gh.getFile(path, await ctx.getReadBranch());
      if (!file)
        return { output: { error: `${path} does not exist` }, isError: true };
      return { output: { content: file.content } };
    }

    case "github_search_code": {
      const query = String(input.query ?? "").trim();
      const prefix = normalizeRepoPath(input.path_prefix);
      if (!query) {
        return { output: { error: "Say what to look for in `query`." }, isError: true };
      }
      const files = (await gh.getRepoTextFiles(await ctx.getReadBranch())).filter(
        (f) =>
          !isPathReadDenied(f.path) &&
          (!prefix || f.path === prefix || f.path.startsWith(`${prefix}/`)),
      );
      const result = searchRepoFiles(files, query);
      return {
        output: {
          ...result,
          next:
            result.fileNameMatches.length || result.textMatches.length
              ? "Open the most likely file with github_read_file, then change it with github_edit_file."
              : "Nothing matched. Try fewer or different words, a component name, or the page's route.",
        },
      };
    }

    case "github_edit_file": {
      const path = normalizeRepoPath(input.path);
      const message = String(input.message ?? "MCP edit");
      if (!path) return pathRequired();
      if (isPathDenied(path)) return denied(path);
      const edits = parseEdits(input.edits);
      if (!edits) {
        return {
          output: { error: "`edits` must be a list of { old_text, new_text } pairs (at least one)." },
          isError: true,
        };
      }
      const branch = await ctx.ensureWriteBranch();
      const file = await gh.getFile(path, branch);
      if (!file) {
        return {
          output: { error: `${path} does not exist. Use github_write_file to create a new file.` },
          isError: true,
        };
      }
      const result = applyTextEdits(file.content, edits);
      if (!result.ok) return { output: { error: result.error }, isError: true };
      if (result.content === file.content) {
        return { output: { ok: true, path, branch, unchanged: true } };
      }
      await gh.putFile(path, result.content, message, branch);
      ctx.log(`Edited ${path} on ${branch} (${edits.length} edit(s)): ${message}`);
      return { output: { ok: true, path, branch, editsApplied: edits.length } };
    }

    case "github_write_file": {
      const path = normalizeRepoPath(input.path);
      const content = String(input.content ?? "");
      const message = String(input.message ?? "MCP edit");
      if (!path) return pathRequired();
      if (isPathDenied(path)) return denied(path);
      const branch = await ctx.ensureWriteBranch();
      await gh.putFile(path, content, message, branch);
      ctx.log(`Wrote ${path} on ${branch}: ${message}`);
      return { output: { ok: true, path, branch } };
    }

    case "github_delete_file": {
      const path = normalizeRepoPath(input.path);
      const message = String(input.message ?? "MCP delete");
      if (!path) return pathRequired();
      if (isPathDenied(path)) return denied(path);
      const branch = await ctx.ensureWriteBranch();
      await gh.deleteFile(path, message, branch);
      ctx.log(`Deleted ${path} on ${branch}: ${message}`);
      return { output: { ok: true, path, branch } };
    }

    case "github_write_binary_file": {
      const path = normalizeRepoPath(input.path);
      const message = String(input.message ?? "MCP binary upload");
      if (!path) return pathRequired();
      if (isPathDenied(path)) return denied(path);
      const file = await resolveBinaryInput(input);
      const problem = file.ok
        ? checkFileMatchesPath(path, file.bytes)
        : file.error;
      if (!file.ok || problem) {
        return { output: { error: problem }, isError: true };
      }
      const branch = await ctx.ensureWriteBranch();
      await gh.putFileBase64(
        path,
        file.bytes.toString("base64"),
        message,
        branch,
      );
      ctx.log(`Wrote binary file ${path} on ${branch}: ${message}`);
      return {
        output: { ok: true, path, branch, sizeBytes: file.bytes.length },
      };
    }

    case "seo_check_page": {
      const path = String(input.path ?? "/");
      try {
        const result = await checkPageSeo(path);
        return { output: result };
      } catch (err) {
        return {
          output: {
            error: err instanceof Error ? err.message : "Fetch failed",
          },
          isError: true,
        };
      }
    }

    case "check_links": {
      const path = String(input.path ?? "/");
      try {
        return { output: await checkPageLinks(path) };
      } catch (err) {
        return {
          output: {
            error: err instanceof Error ? err.message : "Link check failed",
          },
          isError: true,
        };
      }
    }

    case "check_code_quality": {
      const path = normalizeRepoPath(input.path);
      const content = String(input.content ?? "");
      try {
        const result = await checkCode(path, content);
        return { output: result };
      } catch (err) {
        return {
          output: {
            error: err instanceof Error ? err.message : "Code check failed",
          },
          isError: true,
        };
      }
    }

    case "check_pr_status": {
      const prNumber = await ctx.getPRNumber();
      if (!prNumber) {
        return {
          output: {
            status: "no_pending_change",
            message: "There's no pending change with checks running yet.",
          },
        };
      }
      try {
        const detail = await waitForChecks(prNumber);
        return { output: detail };
      } catch (err) {
        return {
          output: {
            error:
              err instanceof Error ? err.message : "Failed to check status",
          },
          isError: true,
        };
      }
    }

    case "get_check_log_excerpt": {
      const checkRunId = Number(input.checkRunId);
      if (!Number.isFinite(checkRunId)) {
        return {
          output: { error: "A numeric checkRunId is required." },
          isError: true,
        };
      }
      try {
        const log = await gh.getFailingCheckLogExcerpt(checkRunId);
        return { output: { log } };
      } catch (err) {
        return {
          output: {
            error: err instanceof Error ? err.message : "Failed to fetch log",
          },
          isError: true,
        };
      }
    }

    case "lighthouse_check_page": {
      const strategy = input.strategy === "desktop" ? "desktop" : "mobile";
      return googleCall(() => checkLighthouse(String(input.path ?? "/"), strategy), "Lighthouse check failed");
    }

    case "check_analytics": {
      const days = Number(input.days ?? 7);
      return googleCall(
        () => getAnalyticsSummary(Number.isFinite(days) && days > 0 ? Math.min(days, 365) : 7),
        "Analytics check failed",
      );
    }

    case "search_console_sites":
      return googleCall(async () => ({ sites: await listSites() }), "Search Console call failed");

    case "search_console_performance":
      return googleCall(
        () =>
          getSearchPerformance({
            site: optionalString(input.site),
            days: input.days === undefined ? undefined : Number(input.days),
            startDate: optionalString(input.startDate),
            endDate: optionalString(input.endDate),
            dimensions: Array.isArray(input.dimensions) ? input.dimensions.map(String) : undefined,
            rowLimit: input.rowLimit === undefined ? undefined : Number(input.rowLimit),
            searchType: optionalString(input.searchType),
            filters: Array.isArray(input.filters)
              ? (input.filters as Array<Record<string, unknown>>).map((f) => ({
                  dimension: String(f?.dimension ?? ""),
                  operator: optionalString(f?.operator),
                  expression: String(f?.expression ?? ""),
                }))
              : undefined,
            compare: input.compare === true,
          }),
        "Search Console call failed",
      );

    case "search_console_inspect_url": {
      const urls = Array.isArray(input.urls) ? input.urls.map(String) : input.url ? [String(input.url)] : [];
      if (!urls.length) {
        return { output: { error: "Pass `urls` (an array of full page URLs)." }, isError: true };
      }
      return googleCall(() => inspectUrls(optionalString(input.site), urls), "Search Console call failed");
    }

    case "search_console_sitemaps":
      return googleCall(() => listSitemaps(optionalString(input.site)), "Search Console call failed");

    case "sanity_query": {
      const groq = String(input.groq ?? "");
      const result = await sanityReadClient.fetch(groq);
      return { output: result };
    }

    case "sanity_get_document": {
      const id = String(input.id ?? "");
      const doc = await getDocumentForEditing(id);
      if (!doc)
        return {
          output: { error: `No document found for ${id}` },
          isError: true,
        };
      return { output: doc };
    }

    case "sanity_patch_document": {
      const id = String(input.id ?? "");
      const patch = (input.patch ?? {}) as Record<string, unknown>;
      const current = await getDocumentForEditing(id);
      if (!current)
        return {
          output: { error: `No document found for ${id}` },
          isError: true,
        };
      const currentType = (current as { _type?: string })._type ?? "";
      if (!isSanityTypeAllowed(currentType)) {
        return {
          output: {
            error: `"${currentType}" documents are not editable by the MCP agent`,
          },
          isError: true,
        };
      }
      const docTitle = current as { title?: string; name?: string };
      const refused = await ctx.claimContent({
        id: String((current as { _id: string })._id).replace(/^drafts\./, ""),
        type: currentType,
        title: docTitle.title || docTitle.name || id,
        isNew: false,
      });
      if (refused) return { output: { error: refused }, isError: true };
      await patchDraft(id, patch);
      ctx.log(`Patched Sanity draft for ${id}`);
      return { output: { ok: true, id } };
    }

    case "sanity_create_document": {
      const docType = String(input.docType ?? "");
      const fields = (input.fields ?? {}) as Record<string, unknown>;
      if (!isSanityTypeAllowed(docType)) {
        return {
          output: {
            error: `"${docType}" is not in the admin-editable type allowlist`,
          },
          isError: true,
        };
      }
      const created = await createDraft(docType, fields);
      const refused = await ctx.claimContent({
        id: created._id.replace(/^drafts\./, ""),
        type: docType,
        title: String(fields.title ?? fields.name ?? "New item"),
        isNew: true,
      });
      if (refused) {
        // Don't leave a draft behind that belongs to no change.
        await deleteDraft(created._id);
        return { output: { error: refused }, isError: true };
      }
      ctx.log(`Created Sanity draft ${created._id} (${docType})`);
      return { output: { ok: true, id: created._id } };
    }

    case "make_qr_code": {
      const target = checkQrTarget(input.url);
      if (!target.ok) return { output: { error: target.error }, isError: true };
      const label = String(input.label ?? "").trim();
      if (!label) {
        return {
          output: { error: "label is required: say what the QR code is for, e.g. ThanksDOING video." },
          isError: true,
        };
      }
      const size = clampQrSize(input.size);
      const slug =
        label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "link";
      const png = await makeQrPng(target.url, size);
      const uploaded = await uploadImageAsset(png, `qr-${slug}.png`);
      ctx.log(`Made QR code ${uploaded.assetId} for ${target.url}`);
      return {
        output: {
          ok: true,
          opens: target.url,
          size,
          ...uploaded,
          permanentLink: uploaded.url,
          alt: `QR code: ${label}`,
          imageValue: {
            _type: "image",
            asset: { _type: "reference", _ref: uploaded.assetId },
            alt: `QR code: ${label}`,
          },
          note: "Scan it with a phone camera before sharing. Nothing on the site uses it yet.",
        },
      };
    }

    case "sanity_crop_image": {
      const fail = (error: string): ToolCallResult => ({ output: { error }, isError: true });
      const id = String(input.documentId ?? "").trim();
      const field = String(input.field ?? "");
      if (!isImageField(field)) {
        return fail('field must be "heroImage", "body" or "updatedBody".');
      }
      const crop = checkCrop(input.crop);
      if (typeof crop === "string") return fail(crop);
      const focus = checkFocus(input.focus);
      if (typeof focus === "string") return fail(focus);
      const current = (await getDocumentForEditing(id)) as {
        _id: string;
        _type?: string;
        title?: string;
      } | null;
      if (!current) return fail(`No document found for ${id}`);
      if (current._type !== "post") {
        return fail(`Only pictures on essays (post documents) can be cropped here, not "${current._type}".`);
      }
      const refused = await ctx.claimContent({
        id: current._id.replace(/^drafts\./, ""),
        type: "post",
        title: current.title || id,
        isNew: false,
      });
      if (refused) return fail(refused);
      try {
        const imageKey = input.imageKey === undefined ? undefined : String(input.imageKey);
        const { previewUrl, path } = await cropImageInDraft(id, field, imageKey, crop, focus);
        ctx.log(`Cropped ${path} on the draft of ${id}`);
        return {
          output: {
            ok: true,
            crop,
            focus: focus ?? "centre of the crop",
            previewUrl,
            note: "Saved to the draft only. Show the person the preview; it goes live when the change is published.",
          },
        };
      } catch (err) {
        return fail(err instanceof Error ? err.message : "Crop failed");
      }
    }

    case "sanity_add_gallery": {
      const fail = (error: string): ToolCallResult => ({ output: { error }, isError: true });
      const id = String(input.documentId ?? "").trim();
      const field = String(input.field ?? "");
      if (field !== "body" && field !== "updatedBody") {
        return fail('field must be "body" or "updatedBody" (galleries go inside the essay text).');
      }
      const raw = Array.isArray(input.images) ? (input.images as Array<Record<string, unknown>>) : [];
      if (raw.length < GALLERY_MIN || raw.length > GALLERY_MAX) {
        return fail(`A gallery needs ${GALLERY_MIN} to ${GALLERY_MAX} pictures; got ${raw.length}.`);
      }
      const images = raw.map((img) => ({
        assetId: String(img?.assetId ?? "").trim(),
        alt: String(img?.alt ?? "").trim(),
        caption: String(img?.caption ?? "").trim() || undefined,
      }));
      const badId = images.findIndex((img) => !/^image-[A-Za-z0-9]+-\d+x\d+-[a-z]+$/.test(img.assetId));
      if (badId >= 0) {
        return fail(`Picture ${badId + 1}: assetId must look like image-abc123-1600x900-jpg (from sanity_upload_image).`);
      }
      const noAlt = images.findIndex((img) => !img.alt);
      if (noAlt >= 0) return fail(`Picture ${noAlt + 1}: alt is required (what the picture shows).`);

      const current = (await getDocumentForEditing(id)) as { _id: string; _type?: string; title?: string } | null;
      if (!current) return fail(`No document found for ${id}`);
      if (current._type !== "post") {
        return fail(`Galleries can only go in essays (post documents), not "${current._type}".`);
      }
      const refused = await ctx.claimContent({
        id: current._id.replace(/^drafts\./, ""),
        type: "post",
        title: current.title || id,
        isNew: false,
      });
      if (refused) return fail(refused);
      try {
        const afterBlockKey =
          input.afterBlockKey === undefined || input.afterBlockKey === "" ? undefined : String(input.afterBlockKey);
        const caption = String(input.caption ?? "").trim() || undefined;
        const { key } = await addGalleryToDraft(id, field, images, { afterBlockKey, caption });
        ctx.log(`Added a ${images.length}-picture gallery to ${field} of the draft of ${id}`);
        return {
          output: {
            ok: true,
            key,
            pictures: images.length,
            note: "Saved to the draft only. Preview it with submit_for_review; it goes live when the change is published.",
          },
        };
      } catch (err) {
        return fail(err instanceof Error ? err.message : "Adding the gallery failed");
      }
    }

    case "sanity_upload_file": {
      const filename = String(input.filename ?? "").trim();
      const description = String(input.description ?? "").trim();
      const fail = (error: string): ToolCallResult => ({
        output: { error },
        isError: true,
      });
      if (!MEDIA_FILE_NAME.test(filename)) {
        return fail(
          "filename must end in .mp4, .webm, .mov, .gif, .pdf, .mp3 or .m4a (e.g. thanksdoing-2026.mp4). For essay pictures use sanity_upload_image.",
        );
      }
      if (!description) {
        return fail("description is required: say what the file is in plain words.");
      }
      const file = await resolveBinaryInput(input);
      const problem = file.ok
        ? checkFileMatchesPath(filename, file.bytes)
        : file.error;
      if (!file.ok || problem) return fail(problem!);

      const uploaded = await uploadFileAsset(file.bytes, filename);
      ctx.log(`Uploaded file ${uploaded.assetId} (${filename}): ${description}`);
      return {
        output: {
          ok: true,
          ...uploaded,
          permanentLink: uploaded.url,
          note: "This link is permanent and public. Nothing on the site uses it yet: link to it from a page or post in this change, or share it as is.",
        },
      };
    }

    case "sanity_upload_image": {
      const filename = String(input.filename ?? "").trim();
      const alt = String(input.alt ?? "").trim();
      const caption = String(input.caption ?? "").trim() || undefined;
      const fail = (error: string): ToolCallResult => ({
        output: { error },
        isError: true,
      });
      if (!IMAGE_NAME.test(filename)) {
        return fail(
          "filename must end in .png, .jpg, .jpeg, .webp, .gif or .avif (e.g. gratitude-circus.png).",
        );
      }
      if (!alt) {
        return fail(
          "alt is required: describe what the picture shows in plain words.",
        );
      }

      // Check the target (and claim it for this change) before uploading,
      // so a refused request never leaves an orphan asset in Sanity.
      const attach = input.attach_to as
        | { documentId?: unknown; field?: unknown; afterBlockKey?: unknown }
        | undefined;
      let target: { id: string; field: ImageField; after?: string } | null =
        null;
      if (attach) {
        const id = String(attach.documentId ?? "");
        const field = String(attach.field ?? "");
        if (!isImageField(field)) {
          return fail('attach_to.field must be "heroImage", "body" or "updatedBody".');
        }
        const current = (await getDocumentForEditing(id)) as {
          _id: string;
          _type?: string;
          title?: string;
        } | null;
        if (!current) return fail(`No document found for ${id}`);
        if (current._type !== "post") {
          return fail(
            `Pictures can only be placed on essays (post documents), not "${current._type}".`,
          );
        }
        const refused = await ctx.claimContent({
          id: current._id.replace(/^drafts\./, ""),
          type: "post",
          title: current.title || id,
          isNew: false,
        });
        if (refused) return fail(refused);
        const after =
          attach.afterBlockKey === undefined || attach.afterBlockKey === ""
            ? undefined
            : String(attach.afterBlockKey);
        if (field === "heroImage" && after) {
          return fail("afterBlockKey only applies to body or updatedBody.");
        }
        target = { id, field, after };
      }

      const file = await resolveBinaryInput(input);
      const problem = file.ok
        ? checkFileMatchesPath(filename, file.bytes)
        : file.error;
      if (!file.ok || problem) return fail(problem!);

      const uploaded = await uploadImageAsset(file.bytes, filename);
      ctx.log(`Uploaded image ${uploaded.assetId} (${filename})`);
      if (!target) {
        return {
          output: {
            ok: true,
            ...uploaded,
            imageValue: {
              _type: "image",
              asset: { _type: "reference", _ref: uploaded.assetId },
            },
          },
        };
      }
      try {
        const { key } = await attachImageToDraft(
          target.id,
          target.field,
          { assetId: uploaded.assetId, alt, caption },
          target.after,
        );
        ctx.log(
          `Placed ${uploaded.assetId} in ${target.field} of the draft of ${target.id}`,
        );
        return {
          output: {
            ok: true,
            ...uploaded,
            documentId: target.id,
            field: target.field,
            ...(key ? { blockKey: key } : {}),
            note: "Saved to the draft only. It goes live when this change is published.",
          },
        };
      } catch (err) {
        return fail(
          `The picture uploaded (${uploaded.assetId}) but couldn't be placed: ${err instanceof Error ? err.message : "unknown error"}`,
        );
      }
    }

    case "create_clickup_task": {
      if (!isClickupConfigured()) return { output: { error: CLICKUP_NOT_CONFIGURED }, isError: true };
      const taskName = String(input.name ?? "").trim();
      if (!taskName) return { output: { error: "A task name is required." }, isError: true };
      return clickupCall("create", async () => {
        const task = await createClickupTask({
          name: taskName,
          description: optionalText(input.description),
          priority: input.priority as ClickupTaskFields["priority"] | undefined,
          dueDate: optionalText(input.dueDate),
          listId: optionalText(input.listId),
        });
        ctx.log(`Created ClickUp task "${task.name}" (${task.id})`);
        return { ok: true, ...task };
      });
    }

    case "update_clickup_task": {
      if (!isClickupConfigured()) return { output: { error: CLICKUP_NOT_CONFIGURED }, isError: true };
      const taskId = String(input.taskId ?? "").trim();
      if (!taskId) return { output: { error: "A taskId is required." }, isError: true };
      return clickupCall("update", async () => {
        const task = await updateClickupTask(taskId, {
          name: optionalText(input.name),
          description: optionalText(input.description),
          priority: input.priority as ClickupTaskFields["priority"] | undefined,
          dueDate: optionalText(input.dueDate),
          status: optionalText(input.status),
        });
        ctx.log(`Updated ClickUp task "${task.name}" (${task.id})`);
        return { ok: true, ...task };
      });
    }

    case "delete_clickup_task": {
      if (!isClickupConfigured()) return { output: { error: CLICKUP_NOT_CONFIGURED }, isError: true };
      const taskId = String(input.taskId ?? "").trim();
      if (!taskId) return { output: { error: "A taskId is required." }, isError: true };
      return clickupCall("delete", async () => {
        await deleteClickupTask(taskId);
        ctx.log(`Deleted ClickUp task ${taskId}`);
        return { ok: true, taskId };
      });
    }

    case "send_email": {
      if (!process.env.RESEND_API_KEY) return { output: { error: EMAIL_NOT_CONFIGURED }, isError: true };
      const to = String(input.to ?? "")
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean);
      const subject = String(input.subject ?? "").trim();
      const text = String(input.text ?? "");
      if (!to.length || !subject || !text.trim()) {
        return { output: { error: "to, subject, and text are all required." }, isError: true };
      }
      const badAddress = to.find((a) => !looksLikeEmail(a));
      if (badAddress) {
        return { output: { error: `"${badAddress}" isn't a valid email address.` }, isError: true };
      }
      const from = optionalText(input.from)?.trim();
      if (from && !isSiteSender(from)) {
        return {
          output: { error: `The sender must be an @${SENDER_DOMAIN} address (got "${from}").` },
          isError: true,
        };
      }
      const html = optionalText(input.html) ?? textToHtml(text);
      const sent = await sendEmail(to.length === 1 ? to[0] : to, subject, html, { text, from });
      if (!sent) return { output: { error: EMAIL_REFUSED }, isError: true };
      ctx.log(`Sent email to ${to.join(", ")}: "${subject}"`);
      return { output: { ok: true, to, subject } };
    }

    case "create_report": {
      if (!process.env.RESEND_API_KEY) return { output: { error: EMAIL_NOT_CONFIGURED }, isError: true };
      const title = String(input.title ?? "").trim();
      const sections = Array.isArray(input.sections)
        ? (input.sections as ReportSection[]).filter((s) => s && typeof s === "object" && String(s.heading ?? "").trim())
        : [];
      const recipients = Array.isArray(input.recipients)
        ? input.recipients.map((r) => String(r).trim()).filter(Boolean)
        : [];
      const emailSubject = String(input.emailSubject ?? "").trim();
      if (!title || sections.length === 0 || recipients.length === 0 || !emailSubject) {
        return {
          output: { error: "title, sections, recipients, and emailSubject are all required." },
          isError: true,
        };
      }
      const badAddress = recipients.find((a) => !looksLikeEmail(a));
      if (badAddress) {
        return { output: { error: `"${badAddress}" isn't a valid email address.` }, isError: true };
      }
      let pdf: Buffer;
      try {
        pdf = await generateReportPdf({
          title,
          subtitle: String(input.subtitle ?? ""),
          date: String(input.date ?? ""),
          sections,
          eyebrow: optionalString(input.eyebrow),
          preparedBy: optionalString(input.preparedBy),
          documentInfo:
            input.documentInfo && typeof input.documentInfo === "object"
              ? (input.documentInfo as ReportDocumentInfo)
              : undefined,
        });
      } catch (err) {
        return {
          output: { error: `The PDF couldn't be made, so nothing was sent: ${err instanceof Error ? err.message : String(err)}` },
          isError: true,
        };
      }
      const filename = reportFilename(title);
      const sent = await sendEmail(recipients, emailSubject, `<p>Attached: ${esc(title)}</p>`, {
        text: `Attached: ${title}`,
        attachments: [{ filename, content: pdf.toString("base64") }],
      });
      if (!sent) return { output: { error: EMAIL_REFUSED }, isError: true };
      ctx.log(`Created and emailed report "${title}" to ${recipients.join(", ")}`);
      return { output: { ok: true, filename, recipients, sizeBytes: pdf.length } };
    }

    default:
      return { output: { error: `Unknown tool "${name}"` }, isError: true };
  }
}
