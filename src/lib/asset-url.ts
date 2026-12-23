/** Resolves a static asset in `public/` against Vite's configured `base` path. */
export function assetUrl(file: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  const cleanFile = file.replace(/^\/+/, "");
  return `${cleanBase}${cleanFile}`;
}
