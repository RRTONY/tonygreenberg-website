import { afterEach, describe, expect, it, vi } from "vitest";
import { checkPageLinks, classify, describeError, extractLinks } from "@/lib/admin/link-check";

describe("extractLinks", () => {
  const page = "https://tonygreenberg.com/blog/post";

  it("finds links, pictures and media once each, resolved and without #fragments", () => {
    const html = `
      <a href="/about">About</a><a href="/about#team">Team</a>
      <a href="https://example.com/x?a=1&amp;b=2">Out</a>
      <img alt="" src="/pic.png"><video src="https://cdn.sanity.io/files/v.mp4"></video>
      <source src="clip.webm">`;
    expect(extractLinks(html, page)).toEqual([
      { url: "https://tonygreenberg.com/about", kind: "link", internal: true },
      { url: "https://example.com/x?a=1&b=2", kind: "link", internal: false },
      { url: "https://tonygreenberg.com/pic.png", kind: "image", internal: true },
      { url: "https://cdn.sanity.io/files/v.mp4", kind: "media", internal: false },
      { url: "https://tonygreenberg.com/blog/clip.webm", kind: "media", internal: true },
    ]);
  });

  it("skips anchors, mail/phone/script/data links and private hosts", () => {
    const html = `<a href="#top"></a><a href="mailto:a@b.c"></a><a href="tel:1"></a>
      <a href="javascript:void(0)"></a><img src="data:image/png;base64,AA">
      <a href="http://localhost:3000/x"></a><a href="http://10.0.0.1/"></a><a href="ftp://x.com/f"></a>`;
    expect(extractLinks(html, page)).toEqual([]);
  });
});

describe("classify", () => {
  it("sorts status codes into ok, broken and blocked", () => {
    expect(classify(200, true)).toBe("ok");
    expect(classify(301, false)).toBe("ok");
    expect(classify(404, true)).toBe("broken");
    expect(classify(500, false)).toBe("broken");
    expect(classify(null, false)).toBe("broken");
    expect(classify(403, false)).toBe("blocked");
    expect(classify(429, false)).toBe("blocked");
    // Our own site never gets the benefit of the doubt.
    expect(classify(403, true)).toBe("broken");
  });
});

describe("describeError", () => {
  const withCode = (code: string) => Object.assign(new TypeError("fetch failed"), { cause: { code } });
  it("says why a link failed in plain words", () => {
    expect(describeError(withCode("ENOTFOUND")).error).toMatch(/no longer exists/);
    expect(describeError(withCode("ERR_SSL_WRONG_VERSION_NUMBER")).error).toMatch(/certificate/);
    expect(describeError(Object.assign(new Error("x"), { name: "TimeoutError" })).error).toBe("timed out");
    expect(describeError(withCode("UND_ERR_HEADERS_OVERFLOW"))).toMatchObject({ answered: true });
    expect(describeError(new TypeError("fetch failed")).error).toBe("fetch failed");
  });
});

describe("checkPageLinks", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("fetches the page, probes each address and reports broken and blocked ones", async () => {
    const html = `<a href="/ok">a</a><a href="/gone">b</a><a href="https://shy.example/x">c</a>
      <a href="https://nohead.example/y">d</a><img src="https://down.example/i.png"><a href="https://bigheaders.example/">e</a>`;
    const fetchMock = vi.fn(async (url: string | URL, init?: RequestInit) => {
      const u = String(url);
      const m = init?.method ?? "GET";
      if (u.endsWith("/blog/post")) return new Response(html, { status: 200 });
      if (u.endsWith("/ok")) return new Response(null, { status: 200 });
      if (u.endsWith("/gone")) return new Response(null, { status: 404 });
      if (u.includes("shy.example")) return new Response(null, { status: 403 });
      if (u.includes("nohead.example")) return new Response(null, { status: m === "HEAD" ? 405 : 200 });
      if (u.includes("bigheaders.example")) throw Object.assign(new TypeError("fetch failed"), { cause: { code: "UND_ERR_HEADERS_OVERFLOW" } });
      throw new TypeError("fetch failed");
    });
    vi.stubGlobal("fetch", fetchMock);

    const r = await checkPageLinks("/blog/post");
    expect(r.pageStatus).toBe(200);
    expect(r.checked).toBe(6);
    expect(r.skipped).toBe(0);
    expect(r.okCount).toBe(2);
    expect(r.broken.map((b) => [b.url.replace(/^https:\/\/[^/]+/, ""), b.status])).toEqual([
      ["/gone", 404],
      ["/i.png", null],
    ]);
    expect(r.broken[1].error).toBe("fetch failed");
    expect(r.blocked.map((b) => b.url)).toEqual(["https://shy.example/x", "https://bigheaders.example/"]);
  });

  it("stops starting new checks when the time budget runs out and counts the rest as skipped", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: string | URL) =>
      String(url).endsWith("/p") ? new Response('<a href="/a">a</a><a href="/b">b</a>') : new Response(null, { status: 200 })));
    const r = await checkPageLinks("/p", 0);
    expect(r.checked).toBe(0);
    expect(r.skipped).toBe(2);
  });
});
