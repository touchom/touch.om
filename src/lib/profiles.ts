// Where the app reads customer cards from.
// PHASE 1: fake data from fake-data.ts.
// PHASE 2: this file will read from Supabase instead. Nothing else needs to change.

import type { Profile } from "./types";
import { FAKE_PROFILES } from "./fake-data";

export async function getProfileBySlug(slug: string): Promise<Profile | null> {
  const profile = FAKE_PROFILES.find((p) => p.slug === slug.toLowerCase());
  return profile ?? null;
}
