// All the button types a customer can add to their card.
// Each one knows: its Arabic label, what the customer must type, and how to build the real link.

import { normalizePhone } from "./phone";

export const LINK_TYPES = [
  "whatsapp",
  "call",
  "instagram",
  "snapchat",
  "tiktok",
  "website",
  "location",
] as const;

export type LinkType = (typeof LINK_TYPES)[number];

type InputKind = "phone" | "username" | "url" | "location";

export type LinkConfig = {
  label: string; // text on the button (Arabic)
  inputKind: InputKind;
  inputLabel: string; // the question shown in the editor
  placeholder: string;
  color: string; // button background
  textColor: string;
};

export const LINK_CONFIG: Record<LinkType, LinkConfig> = {
  whatsapp: {
    label: "واتساب",
    inputKind: "phone",
    inputLabel: "رقم الواتساب",
    placeholder: "9123 4567",
    color: "#25D366",
    textColor: "#ffffff",
  },
  call: {
    label: "اتصال",
    inputKind: "phone",
    inputLabel: "رقم الهاتف",
    placeholder: "9123 4567",
    color: "#1E6BFF",
    textColor: "#ffffff",
  },
  instagram: {
    label: "إنستغرام",
    inputKind: "username",
    inputLabel: "اسم المستخدم في إنستغرام",
    placeholder: "username",
    color: "linear-gradient(45deg,#F58529,#DD2A7B 50%,#8134AF)",
    textColor: "#ffffff",
  },
  snapchat: {
    label: "سناب شات",
    inputKind: "username",
    inputLabel: "اسم المستخدم في سناب",
    placeholder: "username",
    color: "#FFFC00",
    textColor: "#111111",
  },
  tiktok: {
    label: "تيك توك",
    inputKind: "username",
    inputLabel: "اسم المستخدم في تيك توك",
    placeholder: "username",
    color: "#111111",
    textColor: "#ffffff",
  },
  website: {
    label: "الموقع الإلكتروني",
    inputKind: "url",
    inputLabel: "رابط موقعك",
    placeholder: "example.com",
    color: "#0B1F3A",
    textColor: "#ffffff",
  },
  location: {
    label: "الموقع على الخريطة",
    inputKind: "location",
    inputLabel: "رابط خرائط جوجل أو العنوان",
    placeholder: "مسقط، الخوير",
    color: "#EA4335",
    textColor: "#ffffff",
  },
};

/** Removes "@", spaces and full profile URLs, leaving just the username. */
export function cleanUsername(raw: string): string {
  let v = raw.trim();
  // If they pasted a full link, keep only the last part
  v = v.replace(/^https?:\/\/[^/]+\/(add\/)?/i, "");
  v = v.replace(/[/?#].*$/, "");
  return v.replace(/^@/, "").replace(/\s/g, "");
}

/** Builds the real link that opens when a visitor taps the button. */
export function buildHref(type: LinkType, raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;

  switch (type) {
    case "whatsapp": {
      const d = normalizePhone(value);
      return d ? `https://wa.me/${d}` : null;
    }
    case "call": {
      const d = normalizePhone(value);
      return d ? `tel:+${d}` : null;
    }
    case "instagram":
      return `https://instagram.com/${cleanUsername(value)}`;
    case "snapchat":
      return `https://snapchat.com/add/${cleanUsername(value)}`;
    case "tiktok":
      return `https://www.tiktok.com/@${cleanUsername(value)}`;
    case "website":
      return /^https?:\/\//i.test(value) ? value : `https://${value}`;
    case "location":
      // A pasted Google Maps link is used as-is; plain text becomes a map search.
      return /^https?:\/\//i.test(value)
        ? value
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
  }
}
