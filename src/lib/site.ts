// The public address of the site. Change it in the .env.local file (and on Vercel).
// Example: NEXT_PUBLIC_SITE_URL=https://lahqa.om

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** "https://lahqa.om/ahmed" */
export function cardUrl(slug: string): string {
  return `${SITE_URL}/${slug}`;
}

/** "lahqa.om/ahmed" (shorter, for showing and writing on the NFC card) */
export function cardUrlShort(slug: string): string {
  return cardUrl(slug).replace(/^https?:\/\//, "");
}
