// The customer's card, exactly as visitors see it.
// The same component is used for the live public page AND for the
// phone preview inside the editor (Phase 3), so they always match.

import Link from "next/link";
import { FaUserPlus } from "react-icons/fa";
import type { Profile } from "@/lib/types";
import { LINK_CONFIG, buildHref } from "@/lib/links";
import { LinkIcon } from "./LinkIcon";
import { Logo } from "./Logo";

type Props = {
  profile: Pick<Profile, "slug" | "name" | "title" | "photoUrl" | "links">;
  preview?: boolean; // true inside the editor: "Save contact" does nothing
};

function initials(name: string): string {
  // First letter of the name (works for Arabic and English)
  return name.trim().charAt(0).toUpperCase() || "؟";
}

export function CardView({ profile, preview = false }: Props) {
  const links = profile.links
    .map((l) => ({ ...l, href: buildHref(l.type, l.value) }))
    .filter((l) => l.href);

  return (
    <div className="flex min-h-full flex-col items-center px-5 pb-6 pt-10">
      {/* Photo or initials */}
      {profile.photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photoUrl}
          alt={profile.name}
          className="h-28 w-28 rounded-full object-cover shadow-lg ring-4 ring-white"
        />
      ) : (
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-4xl font-extrabold text-white shadow-lg ring-4 ring-white">
          {initials(profile.name)}
        </div>
      )}

      <h1 className="mt-5 text-center text-3xl font-extrabold text-navy">
        {profile.name || "اسمك هنا"}
      </h1>
      {profile.title && (
        <p className="mt-2 text-center text-lg text-slate-500">{profile.title}</p>
      )}

      {/* Save contact */}
      <a
        href={preview ? undefined : `/${profile.slug}/vcf`}
        aria-disabled={preview}
        className="mt-7 flex h-16 w-full max-w-sm items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-blue-600 to-sky-500 text-xl font-bold text-white shadow-md active:scale-[0.98]"
      >
        <FaUserPlus size={24} aria-hidden />
        حفظ جهة الاتصال
      </a>

      {/* Link buttons */}
      <div className="mt-4 flex w-full max-w-sm flex-col gap-3">
        {links.map((l, i) => {
          const cfg = LINK_CONFIG[l.type];
          return (
            <a
              key={`${l.type}-${i}`}
              href={l.href!}
              target={l.type === "call" ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{ background: cfg.color, color: cfg.textColor }}
              className="flex h-16 items-center gap-4 rounded-2xl px-5 text-xl font-bold shadow-sm active:scale-[0.98]"
            >
              <LinkIcon type={l.type} />
              <span>{cfg.label}</span>
            </a>
          );
        })}
      </div>

      {/* Footer */}
      <Link
        href="/"
        className="mt-auto flex items-center gap-2 pt-10 text-sm text-slate-400"
      >
        <Logo size={20} />
        <span className="flex flex-col leading-tight">
          <span>
            صُنع بواسطة <b className="text-slate-500">لحقه</b>
          </span>
          <span dir="ltr" className="text-xs">Made with Lahqa</span>
        </span>
      </Link>
    </div>
  );
}
