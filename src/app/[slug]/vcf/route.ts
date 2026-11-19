// lahqa.om/<slug>/vcf  →  downloads the contact file (.vcf)

import { getProfileBySlug } from "@/lib/profiles";
import { buildVCard } from "@/lib/vcard";
import { cardUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getProfileBySlug(slug);
  if (!profile || profile.isDisabled) {
    return new Response("Not found", { status: 404 });
  }

  const vcf = buildVCard(profile, cardUrl(profile.slug));
  return new Response(vcf, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.slug}.vcf"`,
      "Cache-Control": "no-store",
    },
  });
}
