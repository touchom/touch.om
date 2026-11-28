// The public address of the site.
// Order: NEXT_PUBLIC_SITE_URL (set it to https://lahqa.om later) →
//        the Vercel address (filled in automatically by Vercel) → localhost.

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : null;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000"
).replace(/\/$/, "");

/** "https://lahqa.om/ahmed" */
export function cardUrl(slug: string): string {
  return `${SITE_URL}/${slug}`;
}

/** "lahqa.om/ahmed" (shorter, for showing and writing on the NFC card) */
export function cardUrlShort(slug: string): string {
  return cardUrl(slug).replace(/^https?:\/\//, "");
}
