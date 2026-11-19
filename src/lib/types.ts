// The shape of one customer's card.
// In Phase 2 this will come from the Supabase database.

import type { LinkType } from "./links";

export type CardLink = {
  type: LinkType;
  value: string; // phone number, username, website or map link (as the customer typed it)
};

export type Profile = {
  slug: string; // the part after lahqa.om/  e.g. "ahmed"
  name: string;
  title: string | null; // job or short description
  photoUrl: string | null;
  links: CardLink[];
  isDisabled: boolean;
  createdAt: string;
};
