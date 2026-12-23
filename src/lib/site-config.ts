/**
 * Canonical base URL for metadata, OpenGraph, sitemap.xml, and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g., https://yourdomain.com).
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return vercel.startsWith("http")
      ? vercel.replace(/\/+$/, "")
      : `https://${vercel.replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}
