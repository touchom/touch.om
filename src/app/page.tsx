// Home page: lahqa.om

import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <Logo size={120} />
      <h1 className="mt-6 text-5xl font-extrabold text-navy">لحقه</h1>
      <p className="mt-2 text-xl font-bold text-brand" dir="ltr">
        Tap to Connect
      </p>
      <p className="mt-6 text-lg leading-relaxed text-slate-600">
        بطاقة أعمالك الرقمية. لمسة وحدة على البطاقة، وكل حساباتك قدامهم.
      </p>

      {/* Phase 1: only an example. Phase 2 will make this "ابدأ" (start) */}
      <Link
        href="/ahmed"
        className="mt-10 flex h-16 w-full items-center justify-center rounded-2xl bg-navy text-xl font-bold text-white shadow-md active:scale-[0.98]"
      >
        شوف مثال
      </Link>
    </main>
  );
}
