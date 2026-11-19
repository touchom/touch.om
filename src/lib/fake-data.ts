// PHASE 1 ONLY: pretend customers, so we can see the public page before the database exists.

import type { Profile } from "./types";

export const FAKE_PROFILES: Profile[] = [
  {
    slug: "ahmed",
    name: "أحمد البلوشي",
    title: "مصمم جرافيك ومصور",
    photoUrl: null,
    isDisabled: false,
    createdAt: "2026-11-01T10:00:00Z",
    links: [
      { type: "whatsapp", value: "9123 4567" },
      { type: "call", value: "9123 4567" },
      { type: "instagram", value: "@ahmed.design" },
      { type: "snapchat", value: "ahmed_om" },
      { type: "tiktok", value: "ahmed.om" },
      { type: "website", value: "ahmed-design.om" },
      { type: "location", value: "مسقط، الخوير" },
    ],
  },
  {
    slug: "sara",
    name: "سارة الحارثية",
    title: "حلويات منزلية 🍰",
    photoUrl: null,
    isDisabled: false,
    createdAt: "2026-11-05T10:00:00Z",
    links: [
      { type: "whatsapp", value: "9876 5432" },
      { type: "instagram", value: "sara.sweets" },
    ],
  },
  {
    slug: "closed",
    name: "صفحة موقوفة",
    title: null,
    photoUrl: null,
    isDisabled: true,
    createdAt: "2026-11-06T10:00:00Z",
    links: [],
  },
];
