// The public card page: lahqa.om/<slug>
// This is what opens when someone taps the NFC card.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardView } from "@/components/CardView";
import { getProfileBySlug } from "@/lib/profiles";

type Params = { params: Promise<{ slug: string }> };

// Always load fresh data, so edits show up immediately on the same link.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getProfileBySlug(slug);
  if (!profile || profile.isDisabled) return { title: "لحقه | Lahqa" };
  return {
    title: `${profile.name} | لحقه`,
    description: profile.title ?? "بطاقة أعمال رقمية على لحقه",
  };
}

export default async function CardPage({ params }: Params) {
  const { slug } = await params;
  const profile = await getProfileBySlug(slug);
  if (!profile || profile.isDisabled) notFound();

  return (
    <main className="mx-auto min-h-dvh max-w-md bg-white sm:my-6 sm:min-h-0 sm:rounded-3xl sm:shadow-xl">
      <CardView profile={profile} />
    </main>
  );
}
