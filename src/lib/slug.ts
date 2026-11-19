// Rules for the customer's link name (the "slug"): lahqa.om/<slug>

export const SLUG_MIN = 3;
export const SLUG_MAX = 30;

// Words that can never be a customer link, because the app uses them
// (or might use them later).
export const RESERVED_SLUGS = new Set([
  "admin", "login", "logout", "signup", "register", "auth", "api", "edit",
  "editor", "dashboard", "account", "settings", "profile", "app", "www",
  "help", "support", "about", "contact", "terms", "privacy", "lahqa",
  "static", "public", "assets", "images", "img", "_next", "favicon",
  "robots", "sitemap", "new", "card", "cards", "home", "index", "test",
]);

/** Lowercases and removes anything that isn't a-z, 0-9 or "-". */
export function cleanSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, SLUG_MAX);
}

/** Returns an Arabic error message, or null if the slug is valid. */
export function slugError(slug: string): string | null {
  if (slug.length < SLUG_MIN) return `الرابط لازم يكون ${SLUG_MIN} أحرف أو أكثر`;
  if (slug.length > SLUG_MAX) return `الرابط لازم يكون ${SLUG_MAX} حرف أو أقل`;
  if (!/^[a-z0-9-]+$/.test(slug)) return "استخدم أحرف إنجليزية وأرقام و - فقط";
  if (slug.startsWith("-") || slug.endsWith("-")) return "لا تبدأ أو تنتهي بـ -";
  if (RESERVED_SLUGS.has(slug)) return "هذا الاسم محجوز، جرّب اسم ثاني";
  return null;
}
