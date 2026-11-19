import {
  FaWhatsapp,
  FaInstagram,
  FaSnapchatGhost,
  FaTiktok,
  FaPhoneAlt,
  FaGlobe,
  FaMapMarkerAlt,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import type { LinkType } from "@/lib/links";

const ICONS: Record<LinkType, IconType> = {
  whatsapp: FaWhatsapp,
  call: FaPhoneAlt,
  instagram: FaInstagram,
  snapchat: FaSnapchatGhost,
  tiktok: FaTiktok,
  website: FaGlobe,
  location: FaMapMarkerAlt,
};

export function LinkIcon({ type, size = 28 }: { type: LinkType; size?: number }) {
  const Icon = ICONS[type];
  return <Icon size={size} aria-hidden />;
}
