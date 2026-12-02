import { renderHomeMirror } from "./home";
import { renderServiceMirror } from "./services";
import type { MarkdownMirror } from "./types";

// Maps the segments of a /<path>.md request to the page it mirrors:
// "/es.md" ("/es/index.md" alias) is the Spanish home, "/en.md" the English
// one, and "/index.md" mirrors the root, which redirects to the Spanish home.
// Every other path resolves against the service pages.
export async function resolveMirror(
  segments: string[],
): Promise<MarkdownMirror | null> {
  if (segments.length === 0) return null;

  const path = segments.join("/");
  if (path === "index" || path === "es" || path === "es/index") {
    return renderHomeMirror("es");
  }
  if (path === "en") return renderHomeMirror("en");

  return renderServiceMirror(`/${path}`);
}
