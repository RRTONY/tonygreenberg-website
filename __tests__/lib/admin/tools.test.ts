import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as gh from "@/lib/admin/github-client";
import { client } from "@/lib/sanity/client";
import { addGalleryToDraft, attachImageToDraft, createDraft, cropImageInDraft, deleteDraft, getDocumentForEditing, patchDraft, uploadFileAsset, uploadImageAsset } from "@/lib/admin/sanity-content";
import { getAnalyticsSummary } from "@/lib/admin/ga4-client";
import { checkLighthouse } from "@/lib/admin/lighthouse-check";
import { getSearchPerformance, inspectUrls, listSitemaps, listSites } from "@/lib/admin/gsc-client";
import { checkPageSeo } from "@/lib/admin/seo-check";
import { checkCode } from "@/lib/admin/code-check";
import {
  ADMIN_TOOLS,
  EMAIL_NOT_CONFIGURED,
  EMAIL_REFUSED,
  normalizeRepoPath,
  applyTextEdits,
  searchRepoFiles,
  reportFilename,
  runAdminTool,
  waitForChecks,
  type AdminToolContext,
} from "@/lib/admin/tools";
import { sendEmail } from "@/lib/email";
import { generateReportPdf } from "@/lib/admin/report-pdf";
import { CLICKUP_NOT_CONFIGURED } from "@/lib/admin/clickup-client";
import { READ_ONLY_TOOLS } from "@/lib/admin/mcp-auth";
import { RULES_GATED_TOOLS } from "@/lib/admin/project-rules";

vi.mock("@/lib/admin/github-client", () => ({
  listDir: vi.fn(async () => []),
  getFile: vi.fn(async () => ({ content: "file body", sha: "s" })),
  putFile: vi.fn(async () => {}),
  putFileBase64: vi.fn(async () => {}),
  deleteFile: vi.fn(async () => {}),
  getPRChecksDetail: vi.fn(),
  getFailingCheckLogExcerpt: vi.fn(async () => "log tail"),
  getRepoTextFiles: vi.fn(async () => []),
}));
vi.mock("@/lib/admin/sanity-content", () => ({
  createDraft: vi.fn(async () => ({ _id: "drafts.new1" })),
  deleteDraft: vi.fn(async () => {}),
  getDocumentForEditing: vi.fn(),
  patchDraft: vi.fn(async () => {}),
  uploadImageAsset: vi.fn(async () => ({ assetId: "image-abc-1600x900-png", url: "https://cdn.sanity.io/x.png", width: 1600, height: 900 })),
  checkCrop: (c: unknown) => (c && (c as { top?: number }).top === 5 ? "crop.top must be a fraction between 0 and 0.9 (0.1 = cut 10% off that side)." : { top: 0, bottom: 0, left: 0, right: 0, ...(c as object) }),
  checkFocus: () => null,
  cropImageInDraft: vi.fn(async () => ({ previewUrl: "https://cdn.sanity.io/images/p/d/x.jpg?rect=0,0,1,1", path: "heroImage" })),
  addGalleryToDraft: vi.fn(async () => ({ key: "gal123" })),
  uploadFileAsset: vi.fn(async () => ({ assetId: "file-abc-mp4", url: "https://cdn.sanity.io/files/p/d/abc.mp4", size: 12, mimeType: "video/mp4" })),
  attachImageToDraft: vi.fn(async () => ({ key: "k123" })),
  isImageField: (f: string) => ["heroImage", "body", "updatedBody"].includes(f),
}));
vi.mock("@/lib/admin/seo-check", () => ({ checkPageSeo: vi.fn(async (p: string) => ({ url: p })) }));
vi.mock("@/lib/admin/link-check", () => ({ MAX_LINKS: 120, checkPageLinks: vi.fn(async (p: string) => ({ page: p, broken: [] })) }));
vi.mock("@/lib/admin/code-check", () => ({ checkCode: vi.fn(async () => ({ eslint: { errorCount: 0 }, patternIssues: [] })) }));
vi.mock("@/lib/admin/lighthouse-check", () => ({ checkLighthouse: vi.fn(async () => ({ ok: 1 })) }));
vi.mock("@/lib/admin/ga4-client", () => ({ getAnalyticsSummary: vi.fn(async () => ({ ok: 1 })) }));
vi.mock("@/lib/admin/gsc-client", async (orig) => ({
  ...(await orig<typeof import("@/lib/admin/gsc-client")>()),
  getSearchPerformance: vi.fn(async () => ({})),
  inspectUrls: vi.fn(async () => ({})),
  listSitemaps: vi.fn(async () => ({})),
  listSites: vi.fn(async () => []),
}));

vi.mock("@/lib/admin/report-pdf", async (orig) => ({
  ...(await orig<typeof import("@/lib/admin/report-pdf")>()),
  generateReportPdf: vi.fn(async () => Buffer.from("%PDF-1.3 fake")),
}));

function makeCtx(over: Partial<AdminToolContext> = {}): AdminToolContext {
  return {
    getReadBranch: vi.fn(async () => "main"),
    ensureWriteBranch: vi.fn(async () => "admin/mcp-20261016-abc123"),
    getPRNumber: vi.fn(async () => null),
    log: vi.fn(),
    claimContent: vi.fn(async () => null),
    ...over,
  };
}
let ctx: AdminToolContext;
beforeEach(() => {
  ctx = makeCtx();
});

describe("tool list", () => {
  it("every tool has a unique name, a description and an object input schema", () => {
    const names = ADMIN_TOOLS.map((t) => t.name);
    expect(new Set(names).size).toBe(names.length);
    for (const t of ADMIN_TOOLS) {
      expect(t.description.length, t.name).toBeGreaterThan(10);
      expect(t.input_schema.type).toBe("object");
    }
  });

  it("every tool that writes is rules-gated and not read-only", () => {
    for (const name of ["github_write_file", "github_delete_file", "github_write_binary_file", "sanity_patch_document", "sanity_create_document", "sanity_upload_image", "sanity_upload_file", "make_qr_code", "sanity_crop_image", "sanity_add_gallery"]) {
      expect(ADMIN_TOOLS.some((t) => t.name === name), name).toBe(true);
      expect(RULES_GATED_TOOLS.has(name), name).toBe(true);
      expect(READ_ONLY_TOOLS.has(name), name).toBe(false);
    }
  });

  it("every tool is classified: read-only or rules-gated", () => {
    for (const t of ADMIN_TOOLS) expect(READ_ONLY_TOOLS.has(t.name) || RULES_GATED_TOOLS.has(t.name), t.name).toBe(true);
  });
});

describe("normalizeRepoPath", () => {
  it("strips quotes, ./ and slashes, and maps root placeholders to ''", () => {
    expect(normalizeRepoPath('"src/app"')).toBe("src/app");
    expect(normalizeRepoPath(`'"./src/app/"'`)).toBe("src/app");
    expect(normalizeRepoPath("/src/app")).toBe("src/app");
    for (const root of ['""', ".", "/", "ROOT", "", null, undefined]) expect(normalizeRepoPath(root)).toBe("");
  });
});

describe("repo file tools", () => {
  it("reads from the context's read branch", async () => {
    await expect(runAdminTool("github_read_file", { path: "src/app/page.tsx" }, ctx)).resolves.toEqual({ output: { content: "file body" } });
    expect(gh.getFile).toHaveBeenCalledWith("src/app/page.tsx", "main");
  });

  it("refuses to read secrets and admin code, but allows read-only build files", async () => {
    for (const path of [".env.local", "/src/lib/admin/mcp-auth.ts", "./pnpm-lock.yaml"]) {
      const r = await runAdminTool("github_read_file", { path }, ctx);
      expect(r.isError, path).toBe(true);
      expect(String((r.output as { error: string }).error)).toMatch(/off-limits/);
    }
    expect(gh.getFile).not.toHaveBeenCalled();
    expect((await runAdminTool("github_read_file", { path: "package.json" }, ctx)).isError).toBeUndefined();
  });

  it("reports a missing file and a missing path", async () => {
    vi.mocked(gh.getFile).mockResolvedValue(null);
    expect(await runAdminTool("github_read_file", { path: "nope.ts" }, ctx)).toEqual({ output: { error: "nope.ts does not exist" }, isError: true });
    expect((await runAdminTool("github_read_file", { path: "" }, ctx)).isError).toBe(true);
  });

  it("writes only to the change's own branch and logs it", async () => {
    const r = await runAdminTool("github_write_file", { path: "src/app/about/page.tsx", content: "x", message: "Fix typo" }, ctx);
    expect(r).toEqual({ output: { ok: true, path: "src/app/about/page.tsx", branch: "admin/mcp-20261016-abc123" } });
    expect(gh.putFile).toHaveBeenCalledWith("src/app/about/page.tsx", "x", "Fix typo", "admin/mcp-20261016-abc123");
    expect(ctx.log).toHaveBeenCalledWith(expect.stringContaining("Wrote src/app/about/page.tsx"));
  });

  it.each(["github_write_file", "github_delete_file", "github_write_binary_file"])("%s refuses denied paths before touching a branch", async (tool) => {
    for (const path of ["package.json", "src/proxy.ts", ".github/workflows/ci.yml", "netlify.toml", "src/lib/admin/tools.ts", "/.env"]) {
      const r = await runAdminTool(tool, { path, content: "x", base64Content: "AAAA" }, ctx);
      expect(r.isError, `${tool} ${path}`).toBe(true);
    }
    expect(ctx.ensureWriteBranch).not.toHaveBeenCalled();
    expect(gh.putFile).not.toHaveBeenCalled();
    expect(gh.deleteFile).not.toHaveBeenCalled();
  });

  it("a write fails when no change was started", async () => {
    ctx = makeCtx({ ensureWriteBranch: vi.fn(async () => { throw new Error("Start a change first"); }) });
    await expect(runAdminTool("github_write_file", { path: "a.ts", content: "x" }, ctx)).rejects.toThrow("Start a change first");
    expect(gh.putFile).not.toHaveBeenCalled();
  });

  it("binary writes check the bytes match the file type", async () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1]).toString("base64");
    const ok = await runAdminTool("github_write_binary_file", { path: "public/a.png", base64Content: png }, ctx);
    expect(ok.output).toMatchObject({ ok: true, sizeBytes: 9 });
    expect(gh.putFileBase64).toHaveBeenCalledWith("public/a.png", png, "MCP binary upload", "admin/mcp-20261016-abc123");
    const bad = await runAdminTool("github_write_binary_file", { path: "public/b.png", base64Content: Buffer.from("<html>").toString("base64") }, ctx);
    expect(bad.isError).toBe(true);
    expect(gh.putFileBase64).toHaveBeenCalledTimes(1);
  });
});

describe("sanity tools", () => {
  it("patch refuses a missing doc, a non-editable type and a refused claim", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(undefined as never);
    expect((await runAdminTool("sanity_patch_document", { id: "x", patch: {} }, ctx)).isError).toBe(true);

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "adminChange.1", _type: "adminChange" } as never);
    expect((await runAdminTool("sanity_patch_document", { id: "adminChange.1", patch: { status: "published" } }, ctx)).output).toEqual({ error: '"adminChange" documents are not editable by the MCP agent' });

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "drafts.p1", _type: "post", title: "Five Cups" } as never);
    ctx = makeCtx({ claimContent: vi.fn(async () => "It belongs to another waiting change.") });
    expect((await runAdminTool("sanity_patch_document", { id: "p1", patch: {} }, ctx)).output).toEqual({ error: "It belongs to another waiting change." });
    expect(ctx.claimContent).toHaveBeenCalledWith({ id: "p1", type: "post", title: "Five Cups", isNew: false });
    expect(patchDraft).not.toHaveBeenCalled();
  });

  it("patch writes a draft once the claim succeeds", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValue({ _id: "p1", _type: "post", title: "T" } as never);
    await expect(runAdminTool("sanity_patch_document", { id: "p1", patch: { title: "New" } }, ctx)).resolves.toEqual({ output: { ok: true, id: "p1" } });
    expect(patchDraft).toHaveBeenCalledWith("p1", { title: "New" });
  });

  it("create refuses disallowed types and removes the draft when the claim is refused", async () => {
    expect((await runAdminTool("sanity_create_document", { docType: "adminChange", fields: {} }, ctx)).isError).toBe(true);
    expect(createDraft).not.toHaveBeenCalled();
    ctx = makeCtx({ claimContent: vi.fn(async () => "Start a change first") });
    expect((await runAdminTool("sanity_create_document", { docType: "post", fields: { title: "New" } }, ctx)).output).toEqual({ error: "Start a change first" });
    expect(deleteDraft).toHaveBeenCalledWith("drafts.new1");
  });

  it("create returns the new draft id", async () => {
    await expect(runAdminTool("sanity_create_document", { docType: "redirect", fields: { source: "/a" } }, ctx)).resolves.toEqual({ output: { ok: true, id: "drafts.new1" } });
    expect(ctx.claimContent).toHaveBeenCalledWith({ id: "new1", type: "redirect", title: "New item", isNew: true });
  });

  it("query uses the read-only client", async () => {
    vi.mocked(client.fetch).mockResolvedValue([{ _id: "a" }] as never);
    await expect(runAdminTool("sanity_query", { groq: '*[_type=="post"][0...1]' }, ctx)).resolves.toEqual({ output: [{ _id: "a" }] });
  });
});

describe("checks and Google tools", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("check_pr_status says so when there's no PR", async () => {
    expect((await runAdminTool("check_pr_status", {}, ctx)).output).toMatchObject({ status: "no_pending_change" });
  });

  it("waitForChecks polls while pending, then gives up with a note", async () => {
    vi.useFakeTimers();
    vi.mocked(gh.getPRChecksDetail).mockResolvedValue({ status: "pending", previewUrl: null, failingChecks: [] });
    const p = waitForChecks(4);
    await vi.advanceTimersByTimeAsync(25_000);
    const r = await p;
    expect(r.note).toMatch(/Still pending after waiting ~\d+s/);
    expect(vi.mocked(gh.getPRChecksDetail).mock.calls.length).toBeGreaterThan(2);
  });

  it("waitForChecks returns as soon as checks finish", async () => {
    vi.mocked(gh.getPRChecksDetail).mockResolvedValue({ status: "success", previewUrl: null, failingChecks: [] });
    await expect(waitForChecks(4)).resolves.toEqual({ status: "success", previewUrl: null, failingChecks: [] });
    expect(gh.getPRChecksDetail).toHaveBeenCalledTimes(1);
  });

  it("get_check_log_excerpt needs a number", async () => {
    expect((await runAdminTool("get_check_log_excerpt", { checkRunId: "abc" }, ctx)).isError).toBe(true);
    expect((await runAdminTool("get_check_log_excerpt", { checkRunId: "12" }, ctx)).output).toEqual({ log: "log tail" });
  });

  it("clamps analytics days and defaults lighthouse to mobile", async () => {
    await runAdminTool("check_analytics", { days: 9999 }, ctx);
    await runAdminTool("check_analytics", { days: -1 }, ctx);
    expect(vi.mocked(getAnalyticsSummary).mock.calls).toEqual([[365], [7]]);
    await runAdminTool("lighthouse_check_page", { path: "/x", strategy: "tablet" }, ctx);
    expect(checkLighthouse).toHaveBeenCalledWith("/x", "mobile");
  });

  it("turns Google errors into tool errors", async () => {
    vi.mocked(getAnalyticsSummary).mockRejectedValue(new Error("GA4_PROPERTY_ID_TONYGREENBERG is not configured"));
    await expect(runAdminTool("check_analytics", {}, ctx)).resolves.toEqual({ output: { error: "GA4_PROPERTY_ID_TONYGREENBERG is not configured" }, isError: true });
  });

  it("inspect needs urls; a single url is accepted", async () => {
    expect((await runAdminTool("search_console_inspect_url", {}, ctx)).isError).toBe(true);
    await runAdminTool("search_console_inspect_url", { url: "https://tonygreenberg.com/" }, ctx);
    expect(inspectUrls).toHaveBeenCalledWith(undefined, ["https://tonygreenberg.com/"]);
  });

  it("unknown tools are refused", async () => {
    await expect(runAdminTool("rm_rf", {}, ctx)).resolves.toEqual({ output: { error: 'Unknown tool "rm_rf"' }, isError: true });
  });
});

describe("more repo file tools", () => {
  it("github_list_dir normalises the path and lists from the read branch", async () => {
    vi.mocked(gh.listDir).mockResolvedValue([{ name: "app", type: "dir" }] as never);
    await expect(runAdminTool("github_list_dir", { path: '"./src/"' }, ctx)).resolves.toEqual({ output: [{ name: "app", type: "dir" }] });
    expect(gh.listDir).toHaveBeenCalledWith("src", "main");
    await runAdminTool("github_list_dir", { path: "ROOT" }, ctx);
    expect(gh.listDir).toHaveBeenLastCalledWith("", "main");
  });

  it("github_write_file needs a path and defaults the commit message", async () => {
    expect(await runAdminTool("github_write_file", { path: "/", content: "x" }, ctx)).toEqual({ output: { error: "A repo-relative file path is required." }, isError: true });
    expect(ctx.ensureWriteBranch).not.toHaveBeenCalled();
    await runAdminTool("github_write_file", { path: "src/a.ts" }, ctx);
    expect(gh.putFile).toHaveBeenCalledWith("src/a.ts", "", "MCP edit", "admin/mcp-20261016-abc123");
  });

  it("github_delete_file deletes on the change's branch with a default message, and needs a path", async () => {
    expect((await runAdminTool("github_delete_file", {}, ctx)).isError).toBe(true);
    const r = await runAdminTool("github_delete_file", { path: "src/app/old/page.tsx" }, ctx);
    expect(r).toEqual({ output: { ok: true, path: "src/app/old/page.tsx", branch: "admin/mcp-20261016-abc123" } });
    expect(gh.deleteFile).toHaveBeenCalledWith("src/app/old/page.tsx", "MCP delete", "admin/mcp-20261016-abc123");
    expect(ctx.log).toHaveBeenCalledWith("Deleted src/app/old/page.tsx on admin/mcp-20261016-abc123: MCP delete");
  });

  it("github_write_binary_file needs a path and a file, and never opens a branch for a bad upload", async () => {
    expect((await runAdminTool("github_write_binary_file", { base64Content: "AAAA" }, ctx)).output).toEqual({ error: "A repo-relative file path is required." });
    const none = await runAdminTool("github_write_binary_file", { path: "public/a.png" }, ctx);
    expect(none.isError).toBe(true);
    expect(String((none.output as { error: string }).error)).toMatch(/No file was sent/);
    expect(ctx.ensureWriteBranch).not.toHaveBeenCalled();
  });

  it("github_write_binary_file downloads a source_url over fetch and commits the bytes", async () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 7, 7]);
    const fetchMock = vi.fn(async () => new Response(png, { status: 200, headers: { "content-type": "image/png" } }));
    vi.stubGlobal("fetch", fetchMock);
    const r = await runAdminTool("github_write_binary_file", { path: "public/logo.png", source_url: " https://images.example.com/logo.png ", message: "Add logo" }, ctx);
    expect(r.output).toMatchObject({ ok: true, path: "public/logo.png", sizeBytes: 10 });
    expect(String((fetchMock.mock.calls[0] as unknown[])[0])).toBe("https://images.example.com/logo.png");
    expect((fetchMock.mock.calls[0] as unknown[])[1]).toMatchObject({ redirect: "manual" });
    expect(gh.putFileBase64).toHaveBeenCalledWith("public/logo.png", png.toString("base64"), "Add logo", "admin/mcp-20261016-abc123");
    expect(ctx.log).toHaveBeenCalledWith("Wrote binary file public/logo.png on admin/mcp-20261016-abc123: Add logo");
  });

  it("github_write_binary_file refuses a non-https source_url without fetching", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const r = await runAdminTool("github_write_binary_file", { path: "public/logo.png", source_url: "http://127.0.0.1/logo.png" }, ctx);
    expect(r).toEqual({ output: { error: "Only public https links can be downloaded." }, isError: true });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(gh.putFileBase64).not.toHaveBeenCalled();
  });
});

describe("check tools", () => {
  it("seo_check_page defaults to / and turns a failure into a tool error", async () => {
    await expect(runAdminTool("seo_check_page", {}, ctx)).resolves.toEqual({ output: { url: "/" } });
    await expect(runAdminTool("check_links", { path: "/blog/x" }, ctx)).resolves.toEqual({ output: { page: "/blog/x", broken: [] } });
    vi.mocked(checkPageSeo).mockRejectedValueOnce(new Error("timeout"));
    expect(await runAdminTool("seo_check_page", { path: "/about" }, ctx)).toEqual({ output: { error: "timeout" }, isError: true });
    vi.mocked(checkPageSeo).mockRejectedValueOnce("weird");
    expect(await runAdminTool("seo_check_page", { path: "/about" }, ctx)).toEqual({ output: { error: "Fetch failed" }, isError: true });
  });

  it("check_code_quality passes the normalised path and content, and reports failures", async () => {
    await expect(runAdminTool("check_code_quality", { path: "./src/a.tsx", content: "let a" }, ctx)).resolves.toEqual({ output: { eslint: { errorCount: 0 }, patternIssues: [] } });
    expect(checkCode).toHaveBeenCalledWith("src/a.tsx", "let a");
    vi.mocked(checkCode).mockRejectedValueOnce(new Error("eslint crashed"));
    expect(await runAdminTool("check_code_quality", { path: "a.ts" }, ctx)).toEqual({ output: { error: "eslint crashed" }, isError: true });
    vi.mocked(checkCode).mockRejectedValueOnce(42);
    expect(await runAdminTool("check_code_quality", { path: "a.ts" }, ctx)).toEqual({ output: { error: "Code check failed" }, isError: true });
  });

  it("check_pr_status waits on the change's PR and reports GitHub errors", async () => {
    ctx = makeCtx({ getPRNumber: vi.fn(async () => 7) });
    vi.mocked(gh.getPRChecksDetail).mockResolvedValue({ status: "success", previewUrl: "https://p", failingChecks: [] });
    expect((await runAdminTool("check_pr_status", {}, ctx)).output).toEqual({ status: "success", previewUrl: "https://p", failingChecks: [] });
    expect(gh.getPRChecksDetail).toHaveBeenCalledWith(7);
    vi.mocked(gh.getPRChecksDetail).mockRejectedValue(new Error("Bad credentials"));
    expect(await runAdminTool("check_pr_status", {}, ctx)).toEqual({ output: { error: "Bad credentials" }, isError: true });
    vi.mocked(gh.getPRChecksDetail).mockRejectedValue(null);
    expect(await runAdminTool("check_pr_status", {}, ctx)).toEqual({ output: { error: "Failed to check status" }, isError: true });
  });

  it("get_check_log_excerpt reports a failed log fetch", async () => {
    vi.mocked(gh.getFailingCheckLogExcerpt).mockRejectedValueOnce(new Error("404"));
    expect(await runAdminTool("get_check_log_excerpt", { checkRunId: 5 }, ctx)).toEqual({ output: { error: "404" }, isError: true });
    expect(gh.getFailingCheckLogExcerpt).toHaveBeenCalledWith(5);
    vi.mocked(gh.getFailingCheckLogExcerpt).mockRejectedValueOnce(undefined);
    expect(await runAdminTool("get_check_log_excerpt", { checkRunId: 5 }, ctx)).toEqual({ output: { error: "Failed to fetch log" }, isError: true });
  });

  it("lighthouse accepts desktop and defaults the path", async () => {
    await runAdminTool("lighthouse_check_page", { strategy: "desktop" }, ctx);
    expect(checkLighthouse).toHaveBeenCalledWith("/", "desktop");
    vi.mocked(checkLighthouse).mockRejectedValueOnce("nope");
    expect(await runAdminTool("lighthouse_check_page", {}, ctx)).toEqual({ output: { error: "Lighthouse check failed" }, isError: true });
  });
});

describe("Search Console tools", () => {
  it("search_console_sites wraps the list", async () => {
    vi.mocked(listSites).mockResolvedValue([{ siteUrl: "sc-domain:tonygreenberg.com" }] as never);
    expect(await runAdminTool("search_console_sites", {}, ctx)).toEqual({ output: { sites: [{ siteUrl: "sc-domain:tonygreenberg.com" }] } });
  });

  it("search_console_performance maps every input to the query it sends", async () => {
    await runAdminTool(
      "search_console_performance",
      { site: "  ", days: "28", startDate: "2026-09-01", endDate: " 2026-09-30 ", dimensions: ["query", 3], rowLimit: "50", searchType: "web", filters: [{ dimension: "page", operator: "contains", expression: "/blog" }, null], compare: true },
      ctx,
    );
    expect(getSearchPerformance).toHaveBeenCalledWith({
      site: undefined,
      days: 28,
      startDate: "2026-09-01",
      endDate: "2026-09-30",
      dimensions: ["query", "3"],
      rowLimit: 50,
      searchType: "web",
      filters: [
        { dimension: "page", operator: "contains", expression: "/blog" },
        { dimension: "", operator: undefined, expression: "" },
      ],
      compare: true,
    });
    await runAdminTool("search_console_performance", {}, ctx);
    expect(getSearchPerformance).toHaveBeenLastCalledWith({ site: undefined, days: undefined, startDate: undefined, endDate: undefined, dimensions: undefined, rowLimit: undefined, searchType: undefined, filters: undefined, compare: false });
  });

  it("search_console_performance turns an error into a tool error", async () => {
    vi.mocked(getSearchPerformance).mockRejectedValueOnce(new Error("User does not have sufficient permission"));
    expect(await runAdminTool("search_console_performance", {}, ctx)).toEqual({ output: { error: "User does not have sufficient permission" }, isError: true });
  });

  it("inspect accepts an array of urls and a site", async () => {
    await runAdminTool("search_console_inspect_url", { urls: ["https://tonygreenberg.com/a", "https://tonygreenberg.com/b"], site: "sc-domain:tonygreenberg.com" }, ctx);
    expect(inspectUrls).toHaveBeenCalledWith("sc-domain:tonygreenberg.com", ["https://tonygreenberg.com/a", "https://tonygreenberg.com/b"]);
  });

  it("search_console_sitemaps lists for the given site", async () => {
    vi.mocked(listSitemaps).mockResolvedValue({ sitemaps: [] } as never);
    expect(await runAdminTool("search_console_sitemaps", { site: "sc-domain:tonygreenberg.com" }, ctx)).toEqual({ output: { sitemaps: [] } });
    expect(listSitemaps).toHaveBeenCalledWith("sc-domain:tonygreenberg.com");
  });
});

describe("sanity_get_document and create titles", () => {
  it("returns the document, or an error when it's missing", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "p1", _type: "post" } as never);
    expect(await runAdminTool("sanity_get_document", { id: "p1" }, ctx)).toEqual({ output: { _id: "p1", _type: "post" } });
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(null as never);
    expect(await runAdminTool("sanity_get_document", { id: "gone" }, ctx)).toEqual({ output: { error: "No document found for gone" }, isError: true });
    expect(getDocumentForEditing).toHaveBeenLastCalledWith("gone");
  });

  it("patch claims by the published id with name or id as the title", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "drafts.a1", _type: "author", name: "Tony" } as never);
    await runAdminTool("sanity_patch_document", { id: "a1", patch: { bio: "x" } }, ctx);
    expect(ctx.claimContent).toHaveBeenLastCalledWith({ id: "a1", type: "author", title: "Tony", isNew: false });
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "c1", _type: "category" } as never);
    await runAdminTool("sanity_patch_document", { id: "c1" }, ctx);
    expect(ctx.claimContent).toHaveBeenLastCalledWith({ id: "c1", type: "category", title: "c1", isNew: false });
    expect(patchDraft).toHaveBeenLastCalledWith("c1", {});
  });

  it("create logs the new draft and uses name as the title", async () => {
    await runAdminTool("sanity_create_document", { docType: "author", fields: { name: "Kim" } }, ctx);
    expect(ctx.claimContent).toHaveBeenCalledWith({ id: "new1", type: "author", title: "Kim", isNew: true });
    expect(ctx.log).toHaveBeenCalledWith("Created Sanity draft drafts.new1 (author)");
    expect(deleteDraft).not.toHaveBeenCalled();
  });
});

describe("send_email", () => {
  const email = { to: "kim@example.com", subject: "Hello", text: "Line one\nLine two\n\nNew <para>" };
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sends through the site's email helper with an HTML body built from the text", async () => {
    const r = await runAdminTool("send_email", email, ctx);
    expect(r).toEqual({ output: { ok: true, to: ["kim@example.com"], subject: "Hello" } });
    expect(sendEmail).toHaveBeenCalledWith("kim@example.com", "Hello", "<p>Line one<br>Line two</p>\n<p>New &lt;para&gt;</p>", {
      text: email.text,
      from: undefined,
    });
    expect(ctx.log).toHaveBeenCalledWith('Sent email to kim@example.com: "Hello"');
  });

  it("passes several recipients, the given HTML and an @tonygreenberg.com sender", async () => {
    await runAdminTool("send_email", { ...email, to: "a@x.com, b@y.org", html: "<b>Hi</b>", from: "Tony <TONY@tonygreenberg.com>" }, ctx);
    expect(sendEmail).toHaveBeenCalledWith(["a@x.com", "b@y.org"], "Hello", "<b>Hi</b>", { text: email.text, from: "Tony <TONY@tonygreenberg.com>" });
  });

  it("refuses a sender outside tonygreenberg.com, a bad address, or missing fields, and sends nothing", async () => {
    for (const from of ["boss@ramprate.com", "Tony <tony@tonygreenberg.com.evil.io>", "not-an-address"]) {
      const r = await runAdminTool("send_email", { ...email, from }, ctx);
      expect(r.isError, from).toBe(true);
      expect(String((r.output as { error: string }).error)).toMatch(/must be an @tonygreenberg\.com address/);
    }
    const bad = await runAdminTool("send_email", { ...email, to: "kim@example.com, oops" }, ctx);
    expect(bad).toEqual({ output: { error: '"oops" isn\'t a valid email address.' }, isError: true });
    for (const missing of ["to", "subject", "text"]) {
      const r = await runAdminTool("send_email", { ...email, [missing]: " " }, ctx);
      expect(r).toEqual({ output: { error: "to, subject, and text are all required." }, isError: true });
    }
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("says plainly when email isn't set up, without trying to send", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await runAdminTool("send_email", email, ctx)).toEqual({ output: { error: EMAIL_NOT_CONFIGURED }, isError: true });
    expect(EMAIL_NOT_CONFIGURED).toMatch(/RESEND_API_KEY/);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("reports a refused send as an error", async () => {
    vi.mocked(sendEmail).mockResolvedValue(false);
    expect(await runAdminTool("send_email", email, ctx)).toEqual({ output: { error: EMAIL_REFUSED }, isError: true });
    expect(ctx.log).not.toHaveBeenCalled();
  });
});

describe("create_report", () => {
  const report = {
    title: "Weekly Traffic: Oct 16",
    subtitle: "First week live",
    date: "October 16, 2026",
    sections: [{ heading: "Highlights", paragraphs: ["Steady."] }, { heading: "  " }, null],
    recipients: ["tony@example.com", " kim@example.com "],
    emailSubject: "This week's report",
  };
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders the PDF from the real sections and emails it as an attachment", async () => {
    const r = await runAdminTool("create_report", { ...report, eyebrow: "Internal Guide", documentInfo: { owner: "Tony" } }, ctx);
    expect(r).toEqual({
      output: { ok: true, filename: "Weekly-Traffic-Oct-16.pdf", recipients: ["tony@example.com", "kim@example.com"], sizeBytes: 13 },
    });
    expect(generateReportPdf).toHaveBeenCalledWith({
      title: "Weekly Traffic: Oct 16",
      subtitle: "First week live",
      date: "October 16, 2026",
      sections: [{ heading: "Highlights", paragraphs: ["Steady."] }],
      eyebrow: "Internal Guide",
      preparedBy: undefined,
      documentInfo: { owner: "Tony" },
    });
    expect(sendEmail).toHaveBeenCalledWith(["tony@example.com", "kim@example.com"], "This week's report", "<p>Attached: Weekly Traffic: Oct 16</p>", {
      text: "Attached: Weekly Traffic: Oct 16",
      attachments: [{ filename: "Weekly-Traffic-Oct-16.pdf", content: Buffer.from("%PDF-1.3 fake").toString("base64") }],
    });
    expect(ctx.log).toHaveBeenCalledWith('Created and emailed report "Weekly Traffic: Oct 16" to tony@example.com, kim@example.com');
  });

  it("refuses missing fields or a bad recipient before making anything", async () => {
    for (const over of [{ title: "" }, { sections: [] }, { sections: "nope" }, { recipients: [] }, { recipients: "tony@example.com" }, { emailSubject: "" }]) {
      const r = await runAdminTool("create_report", { ...report, ...over }, ctx);
      expect(r, JSON.stringify(over)).toEqual({ output: { error: "title, sections, recipients, and emailSubject are all required." }, isError: true });
    }
    const bad = await runAdminTool("create_report", { ...report, recipients: ["tony"] }, ctx);
    expect(bad).toEqual({ output: { error: '"tony" isn\'t a valid email address.' }, isError: true });
    expect(generateReportPdf).not.toHaveBeenCalled();
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("says plainly when email isn't set up", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await runAdminTool("create_report", report, ctx)).toEqual({ output: { error: EMAIL_NOT_CONFIGURED }, isError: true });
    expect(generateReportPdf).not.toHaveBeenCalled();
  });

  it("sends nothing when the PDF fails, and reports a refused send", async () => {
    vi.mocked(generateReportPdf).mockRejectedValue(new Error("font missing"));
    const failed = await runAdminTool("create_report", report, ctx);
    expect(failed).toEqual({ output: { error: "The PDF couldn't be made, so nothing was sent: font missing" }, isError: true });
    vi.mocked(generateReportPdf).mockRejectedValue("boom");
    expect(String(((await runAdminTool("create_report", report, ctx)).output as { error: string }).error)).toMatch(/: boom$/);
    expect(sendEmail).not.toHaveBeenCalled();
    vi.mocked(generateReportPdf).mockResolvedValue(Buffer.from("%PDF"));
    vi.mocked(sendEmail).mockResolvedValue(false);
    expect(await runAdminTool("create_report", report, ctx)).toEqual({ output: { error: EMAIL_REFUSED }, isError: true });
  });

  it("makes a safe file name from the title", () => {
    expect(reportFilename("  SEO / audit: Q4 ")).toBe("SEO-audit-Q4.pdf");
    expect(reportFilename("???")).toBe("report.pdf");
  });
});

describe("ClickUp tools", () => {
  const task = { id: "86abc", name: "Fix footer", url: "https://app.clickup.com/t/86abc", status: { status: "to do" } };
  let fetchMock: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    vi.stubEnv("CLICKUP_API_TOKEN", "pk_test");
    fetchMock = vi.fn(async () => new Response(JSON.stringify(task)));
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });
  const sent = (i = 0) => {
    const [url, init] = fetchMock.mock.calls[i] as unknown as [string, RequestInit];
    return { url, method: init.method, auth: (init.headers as Record<string, string>).Authorization, body: init.body ? JSON.parse(init.body as string) : undefined };
  };

  it("create_clickup_task posts the task to the tonygreenberg.com list", async () => {
    const r = await runAdminTool("create_clickup_task", { name: " Fix footer ", description: "Grey links", priority: "low", dueDate: "2026-11-01" }, ctx);
    expect(r).toEqual({ output: { ok: true, id: "86abc", name: "Fix footer", url: "https://app.clickup.com/t/86abc", status: "to do" } });
    expect(sent()).toEqual({
      url: "https://api.clickup.com/api/v2/list/901114763560/task",
      method: "POST",
      auth: "pk_test",
      body: { name: "Fix footer", description: "Grey links", priority: 4, due_date: Date.parse("2026-11-01") },
    });
    expect(ctx.log).toHaveBeenCalledWith('Created ClickUp task "Fix footer" (86abc)');
  });

  it("update_clickup_task PUTs only the fields given", async () => {
    await runAdminTool("update_clickup_task", { taskId: "86abc", status: "complete" }, ctx);
    expect(sent()).toMatchObject({ url: "https://api.clickup.com/api/v2/task/86abc", method: "PUT", body: { status: "complete" } });
    expect(ctx.log).toHaveBeenCalledWith('Updated ClickUp task "Fix footer" (86abc)');
  });

  it("delete_clickup_task deletes that task", async () => {
    expect(await runAdminTool("delete_clickup_task", { taskId: "86abc" }, ctx)).toEqual({ output: { ok: true, taskId: "86abc" } });
    expect(sent()).toMatchObject({ url: "https://api.clickup.com/api/v2/task/86abc", method: "DELETE" });
    expect(ctx.log).toHaveBeenCalledWith("Deleted ClickUp task 86abc");
  });

  it("refuses a missing name or task id", async () => {
    expect(await runAdminTool("create_clickup_task", { name: " " }, ctx)).toEqual({ output: { error: "A task name is required." }, isError: true });
    for (const tool of ["update_clickup_task", "delete_clickup_task"]) {
      expect(await runAdminTool(tool, {}, ctx), tool).toEqual({ output: { error: "A taskId is required." }, isError: true });
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["create_clickup_task", "update_clickup_task", "delete_clickup_task"])("%s says plainly when ClickUp isn't set up and never calls it", async (tool) => {
    vi.stubEnv("CLICKUP_API_TOKEN", "");
    const r = await runAdminTool(tool, { name: "x", taskId: "1" }, ctx);
    expect(r).toEqual({ output: { error: CLICKUP_NOT_CONFIGURED }, isError: true });
    expect(CLICKUP_NOT_CONFIGURED).toMatch(/CLICKUP_API_TOKEN/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ["create_clickup_task", { name: "x" }, "Failed to create the ClickUp task"],
    ["update_clickup_task", { taskId: "1" }, "Failed to update the ClickUp task"],
    ["delete_clickup_task", { taskId: "1" }, "Failed to delete the ClickUp task"],
  ])("%s passes on ClickUp's error", async (tool, input, fallback) => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ err: "Task not found" }), { status: 404 }));
    expect(await runAdminTool(tool, input, ctx)).toEqual({ output: { error: "Task not found" }, isError: true });
    fetchMock.mockRejectedValue("offline");
    expect(await runAdminTool(tool, input, ctx)).toEqual({ output: { error: fallback }, isError: true });
  });
});

describe("applyTextEdits", () => {
  it("applies edits in order, each against the result of the last", () => {
    expect(applyTextEdits("a b c", [{ old_text: "a", new_text: "x" }, { old_text: "x b", new_text: "y" }])).toEqual({ ok: true, content: "y c" });
  });

  it("keeps $ patterns in new_text literal", () => {
    expect(applyTextEdits("price", [{ old_text: "price", new_text: "$& $1" }])).toEqual({ ok: true, content: "$& $1" });
  });

  it("refuses empty, missing and ambiguous old_text, naming which edit", () => {
    expect(applyTextEdits("a", [{ old_text: "", new_text: "x" }])).toMatchObject({ ok: false, error: expect.stringMatching(/^Edit 1 of 1: old_text is empty/) });
    expect(applyTextEdits("a", [{ old_text: "a", new_text: "b" }, { old_text: "zz", new_text: "y" }])).toMatchObject({ ok: false, error: expect.stringMatching(/^Edit 2 of 2: old_text was not found/) });
    expect(applyTextEdits("a a", [{ old_text: "a", new_text: "b" }])).toMatchObject({ ok: false, error: expect.stringMatching(/appears 2 times/) });
  });
});

describe("searchRepoFiles", () => {
  const files = [
    { path: "docs/find-your-coffee.md", content: "Notes" },
    { path: "_legacy-manus-app/FindYourCoffee.tsx", content: "Find your coffee" },
    { path: "src/app/find-your-coffee/page.tsx", content: "line one\n  <h1>Find Your Coffee</h1>\nend" },
  ];

  it("matches names by slug or every word, code first, and lines with numbers", () => {
    const r = searchRepoFiles(files, "Find your coffee");
    expect(r.fileNameMatches).toEqual(["src/app/find-your-coffee/page.tsx", "docs/find-your-coffee.md", "_legacy-manus-app/FindYourCoffee.tsx"]);
    expect(r.textMatches).toEqual([
      { path: "src/app/find-your-coffee/page.tsx", lines: ["2: <h1>Find Your Coffee</h1>"] },
      { path: "_legacy-manus-app/FindYourCoffee.tsx", lines: ["1: Find your coffee"] },
    ]);
    expect(r.textMatchFileCount).toBe(2);
  });

  it("caps lines per file and the number of files", () => {
    const many = Array.from({ length: 25 }, (_, i) => ({ path: `src/f${i}.ts`, content: "hit\nhit\nhit\nhit" }));
    const r = searchRepoFiles(many, "hit");
    expect(r.textMatches).toHaveLength(20);
    expect(r.textMatches[0].lines).toHaveLength(3);
    expect(r.textMatchFileCount).toBe(25);
  });
});

describe("github_search_code", () => {
  beforeEach(() => {
    vi.mocked(gh.getRepoTextFiles).mockResolvedValue([
      { path: "src/app/page.tsx", content: "Essays" },
      { path: "src/components/essays.tsx", content: "<h2>Essays</h2>" },
      { path: ".env.local", content: "Essays" },
    ]);
  });

  it("needs a query", async () => {
    expect(await runAdminTool("github_search_code", { query: "  " }, ctx)).toEqual({ output: { error: "Say what to look for in `query`." }, isError: true });
  });

  it("searches the change's branch, skips off-limits files and honours path_prefix", async () => {
    vi.mocked(ctx.getReadBranch).mockResolvedValue("admin/mcp-x");
    const r = await runAdminTool("github_search_code", { query: "essays", path_prefix: "src/components" }, ctx);
    expect(gh.getRepoTextFiles).toHaveBeenCalledWith("admin/mcp-x");
    expect(r.output).toMatchObject({ fileNameMatches: ["src/components/essays.tsx"], textMatchFileCount: 1, next: expect.stringMatching(/github_edit_file/) });
    const all = await runAdminTool("github_search_code", { query: "essays" }, ctx);
    expect(JSON.stringify(all.output)).not.toContain(".env.local");
  });

  it("says when nothing matched", async () => {
    const r = await runAdminTool("github_search_code", { query: "nothing like this" }, ctx);
    expect((r.output as { next: string }).next).toMatch(/^Nothing matched/);
  });
});

describe("github_edit_file", () => {
  const edit = (input: Record<string, unknown>) => runAdminTool("github_edit_file", { path: "src/app/page.tsx", message: "Blue heading", ...input }, ctx);

  it("checks the path and the edits list", async () => {
    expect((await edit({ path: "" })).isError).toBe(true);
    expect((await edit({ path: ".env.local", edits: [{ old_text: "a", new_text: "b" }] })).output).toMatchObject({ error: expect.stringMatching(/off-limits/) });
    for (const edits of [undefined, [], ["x"], [{ old_text: 1, new_text: "b" }]]) {
      expect((await edit({ edits })).output).toEqual({ error: "`edits` must be a list of { old_text, new_text } pairs (at least one)." });
    }
    expect(gh.putFile).not.toHaveBeenCalled();
  });

  it("refuses a file that doesn't exist, or an edit that doesn't apply", async () => {
    vi.mocked(gh.getFile).mockResolvedValueOnce(null);
    expect((await edit({ edits: [{ old_text: "a", new_text: "b" }] })).output).toMatchObject({ error: expect.stringMatching(/does not exist. Use github_write_file/) });
    expect((await edit({ edits: [{ old_text: "missing", new_text: "b" }] })).output).toMatchObject({ error: expect.stringMatching(/not found/) });
    expect(gh.putFile).not.toHaveBeenCalled();
  });

  it("writes the edited file to the change's branch", async () => {
    const r = await edit({ edits: [{ old_text: "file body", new_text: "new body" }] });
    expect(gh.putFile).toHaveBeenCalledWith("src/app/page.tsx", "new body", "Blue heading", "admin/mcp-20261016-abc123");
    expect(r.output).toEqual({ ok: true, path: "src/app/page.tsx", branch: "admin/mcp-20261016-abc123", editsApplied: 1 });
  });

  it("does nothing when the edit changes nothing", async () => {
    const r = await edit({ message: undefined, edits: [{ old_text: "file body", new_text: "file body" }] });
    expect(r.output).toEqual({ ok: true, path: "src/app/page.tsx", branch: "admin/mcp-20261016-abc123", unchanged: true });
    expect(gh.putFile).not.toHaveBeenCalled();
  });
});

describe("sanity_add_gallery", () => {
  const two = [{ assetId: "image-a-10x10-jpg", alt: "A" }, { assetId: "image-b-10x10-jpg", alt: "B", caption: "b" }];

  it("checks field, count, asset ids and alt text before touching the post", async () => {
    const f = await runAdminTool("sanity_add_gallery", { documentId: "p1", field: "heroImage", images: two }, ctx);
    expect((f.output as { error: string }).error).toMatch(/body" or "updatedBody/);
    const one = await runAdminTool("sanity_add_gallery", { documentId: "p1", field: "body", images: [two[0]] }, ctx);
    expect((one.output as { error: string }).error).toMatch(/needs 2 to 24 pictures; got 1/);
    const id = await runAdminTool("sanity_add_gallery", { documentId: "p1", field: "body", images: [two[0], { assetId: "photo.jpg", alt: "x" }] }, ctx);
    expect((id.output as { error: string }).error).toMatch(/Picture 2: assetId/);
    const alt = await runAdminTool("sanity_add_gallery", { documentId: "p1", field: "body", images: [two[0], { assetId: "image-c-1x1-png", alt: " " }] }, ctx);
    expect((alt.output as { error: string }).error).toMatch(/Picture 2: alt is required/);
    expect(getDocumentForEditing).not.toHaveBeenCalled();
    expect(addGalleryToDraft).not.toHaveBeenCalled();
  });

  it("only goes in essays, claims the post, then adds the gallery to the draft", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "pg", _type: "page" } as never);
    const page = await runAdminTool("sanity_add_gallery", { documentId: "pg", field: "body", images: two }, ctx);
    expect((page.output as { error: string }).error).toMatch(/only go in essays/);

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "p1", _type: "post", title: "Yotta" } as never);
    const ok = await runAdminTool("sanity_add_gallery", { documentId: "p1", field: "body", images: two, afterBlockKey: "t1", caption: " Trip " }, ctx);
    expect(ok.isError).toBeFalsy();
    expect(ctx.claimContent).toHaveBeenCalledWith(expect.objectContaining({ id: "p1", type: "post", title: "Yotta" }));
    expect(addGalleryToDraft).toHaveBeenCalledWith("p1", "body", [
      { assetId: "image-a-10x10-jpg", alt: "A", caption: undefined },
      { assetId: "image-b-10x10-jpg", alt: "B", caption: "b" },
    ], { afterBlockKey: "t1", caption: "Trip" });
    expect(ok.output).toMatchObject({ ok: true, key: "gal123", pictures: 2 });
  });
});

describe("make_qr_code", () => {
  it("refuses a non-https link or a missing label without uploading", async () => {
    const r1 = await runAdminTool("make_qr_code", { url: "http://x.com", label: "x" }, ctx);
    expect((r1.output as { error: string }).error).toMatch(/https/);
    const r2 = await runAdminTool("make_qr_code", { url: "https://x.com", label: " " }, ctx);
    expect((r2.output as { error: string }).error).toMatch(/label is required/);
    expect(uploadImageAsset).not.toHaveBeenCalled();
  });

  it("makes a PNG, stores it in Sanity and returns the permanent link and a ready image value", async () => {
    const r = await runAdminTool("make_qr_code", { url: "https://tonygreenberg.com/thanksdoing", label: "ThanksDOING video!", size: 50 }, ctx);
    expect(r.isError).toBeFalsy();
    const [bytes, name] = vi.mocked(uploadImageAsset).mock.calls[0];
    expect(name).toBe("qr-thanksdoing-video.png");
    expect((bytes as Buffer).subarray(1, 4).toString("latin1")).toBe("PNG");
    expect((bytes as Buffer).readUInt32BE(16)).toBe(300);
    expect(r.output).toMatchObject({ ok: true, opens: "https://tonygreenberg.com/thanksdoing", size: 300, permanentLink: "https://cdn.sanity.io/x.png", alt: "QR code: ThanksDOING video!" });
  });
});

describe("sanity_crop_image", () => {
  it("only crops pictures on posts, after claiming the post, and returns the preview", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "page1", _type: "page" } as never);
    const page = await runAdminTool("sanity_crop_image", { documentId: "page1", field: "heroImage" }, ctx);
    expect((page.output as { error: string }).error).toMatch(/Only pictures on essays/);

    const bad = await runAdminTool("sanity_crop_image", { documentId: "p1", field: "heroImage", crop: { top: 5 } }, ctx);
    expect((bad.output as { error: string }).error).toMatch(/crop.top/);
    const field = await runAdminTool("sanity_crop_image", { documentId: "p1", field: "seo" }, ctx);
    expect(field.isError).toBe(true);
    expect(cropImageInDraft).not.toHaveBeenCalled();

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "drafts.p1", _type: "post", title: "Gratitude" } as never);
    const ok = await runAdminTool("sanity_crop_image", { documentId: "p1", field: "heroImage", crop: { top: 0.1 } }, ctx);
    expect(ok.isError).toBeFalsy();
    expect(ctx.claimContent).toHaveBeenCalledWith(expect.objectContaining({ id: "p1", type: "post" }));
    expect(cropImageInDraft).toHaveBeenCalledWith("p1", "heroImage", undefined, expect.objectContaining({ top: 0.1 }), null);
    expect(ok.output).toMatchObject({ ok: true, previewUrl: expect.stringContaining("rect=") });
  });
});

describe("sanity_upload_file", () => {
  const mp4 = Buffer.from([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]).toString("base64");

  it("refuses an unsupported ending or a missing description, without uploading", async () => {
    
    const r1 = await runAdminTool("sanity_upload_file", { filename: "clip.png", description: "x", base64Content: mp4 }, ctx);
    expect(r1.isError).toBe(true);
    expect((r1.output as { error: string }).error).toMatch(/sanity_upload_image/);
    const r2 = await runAdminTool("sanity_upload_file", { filename: "clip.mp4", description: " ", base64Content: mp4 }, ctx);
    expect((r2.output as { error: string }).error).toMatch(/description is required/);
    expect(uploadFileAsset).not.toHaveBeenCalled();
  });

  it("refuses a file whose bytes don't match its ending", async () => {
    const r = await runAdminTool("sanity_upload_file", { filename: "clip.mp4", description: "x", base64Content: Buffer.from("<html>").toString("base64") }, ctx);
    expect((r.output as { error: string }).error).toMatch(/isn't a real \.mp4/);
    expect(uploadFileAsset).not.toHaveBeenCalled();
  });

  it("uploads and returns the permanent link", async () => {
    const r = await runAdminTool("sanity_upload_file", { filename: "thanksdoing.mp4", description: "ThanksDOING video", base64Content: mp4 }, ctx);
    expect(r.isError).toBeFalsy();
    expect(uploadFileAsset).toHaveBeenCalledWith(expect.any(Buffer), "thanksdoing.mp4");
    expect(r.output).toMatchObject({ ok: true, assetId: "file-abc-mp4", permanentLink: "https://cdn.sanity.io/files/p/d/abc.mp4" });
  });
});

describe("sanity_upload_image", () => {
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]).toString("base64");
  const post = { _id: "drafts.p1", _type: "post", title: "Gratitude" };

  it("refuses a bad file name or missing alt before doing anything", async () => {
    const r1 = await runAdminTool("sanity_upload_image", { filename: "art.pdf", alt: "x", base64Content: png }, ctx);
    expect(r1.isError).toBe(true);
    const r2 = await runAdminTool("sanity_upload_image", { filename: "art.png", alt: "  ", base64Content: png }, ctx);
    expect(r2.output).toEqual({ error: "alt is required: describe what the picture shows in plain words." });
    expect(uploadImageAsset).not.toHaveBeenCalled();
  });

  it("uploads only, returning an image value ready for sanity_patch_document", async () => {
    const r = await runAdminTool("sanity_upload_image", { filename: "art.png", alt: "A turkey", base64Content: png }, ctx);
    expect(r.isError).toBeFalsy();
    expect(r.output).toMatchObject({ ok: true, assetId: "image-abc-1600x900-png", imageValue: { _type: "image", asset: { _type: "reference", _ref: "image-abc-1600x900-png" } } });
    expect(uploadImageAsset).toHaveBeenCalledWith(expect.any(Buffer), "art.png");
    expect(attachImageToDraft).not.toHaveBeenCalled();
    expect(ctx.claimContent).not.toHaveBeenCalled();
  });

  it("refuses a file whose bytes aren't the named format, without uploading", async () => {
    const html = Buffer.from("<html>login</html>").toString("base64");
    const r = await runAdminTool("sanity_upload_image", { filename: "art.png", alt: "x", base64Content: html }, ctx);
    expect(r.isError).toBe(true);
    expect(uploadImageAsset).not.toHaveBeenCalled();
  });

  it("places the picture inline in a post's draft after claiming the post", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(post as never);
    const r = await runAdminTool("sanity_upload_image", { filename: "art.png", alt: "A turkey", caption: "2014", base64Content: png, attach_to: { documentId: "p1", field: "body", afterBlockKey: "b7" } }, ctx);
    expect(r.output).toMatchObject({ ok: true, documentId: "p1", field: "body", blockKey: "k123" });
    expect(ctx.claimContent).toHaveBeenCalledWith({ id: "p1", type: "post", title: "Gratitude", isNew: false });
    expect(attachImageToDraft).toHaveBeenCalledWith("p1", "body", { assetId: "image-abc-1600x900-png", alt: "A turkey", caption: "2014" }, "b7");
  });

  it("sets the hero image without a block key", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(post as never);
    vi.mocked(attachImageToDraft).mockResolvedValueOnce({});
    const r = await runAdminTool("sanity_upload_image", { filename: "hero.jpg", alt: "Hero", base64Content: Buffer.from([0xff, 0xd8, 0xff, 0]).toString("base64"), attach_to: { documentId: "p1", field: "heroImage" } }, ctx);
    expect(r.output).toMatchObject({ ok: true, field: "heroImage" });
    expect(r.output).not.toHaveProperty("blockKey");
  });

  it("refuses bad targets before uploading", async () => {
    const field = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "p1", field: "seo" } }, ctx);
    expect(field.output).toEqual({ error: 'attach_to.field must be "heroImage", "body" or "updatedBody".' });

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(null as never);
    const missing = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "nope", field: "body" } }, ctx);
    expect(missing.output).toEqual({ error: "No document found for nope" });

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce({ _id: "a1", _type: "author" } as never);
    const author = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "a1", field: "body" } }, ctx);
    expect(author.isError).toBe(true);

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(post as never);
    const heroKey = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "p1", field: "heroImage", afterBlockKey: "b1" } }, ctx);
    expect(heroKey.output).toEqual({ error: "afterBlockKey only applies to body or updatedBody." });

    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(post as never);
    ctx = makeCtx({ claimContent: vi.fn(async () => "It belongs to another waiting change.") });
    const claimed = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "p1", field: "body" } }, ctx);
    expect(claimed.output).toEqual({ error: "It belongs to another waiting change." });
    expect(uploadImageAsset).not.toHaveBeenCalled();
  });

  it("reports when the upload worked but placing it failed", async () => {
    vi.mocked(getDocumentForEditing).mockResolvedValueOnce(post as never);
    vi.mocked(attachImageToDraft).mockRejectedValueOnce(new Error('No paragraph with _key "zz" in body.'));
    const r = await runAdminTool("sanity_upload_image", { filename: "a.png", alt: "x", base64Content: png, attach_to: { documentId: "p1", field: "body", afterBlockKey: "zz" } }, ctx);
    expect(r.isError).toBe(true);
    expect((r.output as { error: string }).error).toContain("image-abc-1600x900-png");
    expect((r.output as { error: string }).error).toContain('No paragraph with _key "zz"');
  });
});
