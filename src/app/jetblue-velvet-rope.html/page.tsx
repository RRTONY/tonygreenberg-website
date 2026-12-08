import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import "../jetblue-illustrated/article.css";

export const dynamic = "force-static";

const title = "JetBlue Put Tuesday Behind a Velvet Rope";
const description = "Three quotes and a $0 rebooking. Bekki got us through, but changing a JetBlue flight should not take an executive office.";
const canonical = "https://tonygreenberg.com/jetblue-velvet-rope.html";

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article", authors: ["Tony Greenberg"] },
};

export default function JetBlueIllustratedPage() {
  // Keep the approved, self-contained editorial source intact. Extract only
  // its body; the root layout supplies the actual site header and footer.
  const source = readFileSync(join(process.cwd(), "src", "lib", "content", "jetblue-velvet-rope.html"), "utf8");
  const body = source.match(/<main>([\s\S]*?)<\/main>/)?.[1];
  if (!body) throw new Error("JetBlue editorial body missing");
  return (
    <div className="jetblue-editorial">
      <div className="jetblue-inner" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
