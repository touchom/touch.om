// Builds a vCard (.vcf) file so visitors can "Save contact" in one tap.

import type { Profile } from "./types";
import { buildHref } from "./links";
import { normalizePhone } from "./phone";

function esc(v: string): string {
  return v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

export function buildVCard(profile: Profile, cardUrl: string): string {
  const lines = ["BEGIN:VCARD", "VERSION:3.0"];
  lines.push(`FN:${esc(profile.name)}`);
  lines.push(`N:;${esc(profile.name)};;;`);
  if (profile.title) lines.push(`TITLE:${esc(profile.title)}`);

  const phones = new Set<string>();
  for (const link of profile.links) {
    if (link.type === "call" || link.type === "whatsapp") {
      const d = normalizePhone(link.value);
      if (d && !phones.has(d)) {
        phones.add(d);
        lines.push(`TEL;TYPE=CELL:+${d}`);
      }
    }
  }

  lines.push(`URL:${cardUrl}`);
  for (const link of profile.links) {
    if (link.type === "website") {
      const href = buildHref("website", link.value);
      if (href) lines.push(`URL:${href}`);
    }
  }
  if (profile.photoUrl) lines.push(`PHOTO;VALUE=URI:${profile.photoUrl}`);

  lines.push("END:VCARD");
  return lines.join("\r\n");
}
