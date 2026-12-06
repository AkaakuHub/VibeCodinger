import { WORKSPACE_IMAGE_PREVIEW_EXTENSIONS } from "./mediaPreview.ts";

export const PROJECT_FAVICON_FALLBACK_MARKER = "project-favicon-missing";

export const PROJECT_FAVICON_EXTENSIONS = [...WORKSPACE_IMAGE_PREVIEW_EXTENSIONS, ".icns"] as const;

export function isProjectFaviconPath(path: string): boolean {
  const literalPath = path.toLowerCase();
  return PROJECT_FAVICON_EXTENSIONS.some((extension) => literalPath.endsWith(extension));
}

export function getProjectFaviconResourceKey(
  environmentId: string,
  workspaceRoot: string,
  faviconPath?: string | null,
) {
  return JSON.stringify([environmentId, workspaceRoot, faviconPath || null]);
}

// Lists read this for every row, and parsing with URL (a JS polyfill on Hermes) is slow and walks
// a whole inline data: favicon; the last path segment is all either caller needs.
function lastPathSegment(url: string): string {
  const end = url.search(/[?#]/);
  const path = end === -1 ? url : url.slice(0, end);
  return path.slice(path.lastIndexOf("/") + 1);
}

export function getProjectFaviconCacheKey(
  environmentId: string,
  workspaceRoot: string,
  url: string,
) {
<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
  let revision = url;

  try {
    const pathname = new URL(url, "https://vc.invalid").pathname;
    revision = pathname.slice(pathname.lastIndexOf("/") + 1);
  } catch {}

  return JSON.stringify([environmentId, workspaceRoot, revision]);
}

export function isProjectFaviconFallbackUrl(url: string | null | undefined): boolean {
  if (!url) return false;

  try {
    const pathname = new URL(url, "https://vc.invalid").pathname;
    return pathname.slice(pathname.lastIndexOf("/") + 1) === PROJECT_FAVICON_FALLBACK_MARKER;
  } catch {
    return false;
  }
=======
  return JSON.stringify([environmentId, workspaceRoot, lastPathSegment(url)]);
}

export function isProjectFaviconFallbackUrl(url: string | null | undefined): boolean {
  if (!url || url.startsWith("data:")) return false;
  return lastPathSegment(url) === PROJECT_FAVICON_FALLBACK_MARKER;
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8
}
