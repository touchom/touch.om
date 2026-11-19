import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
      <Logo size={80} />
      <h1 className="mt-6 text-3xl font-extrabold text-navy">الصفحة غير موجودة</h1>
      <p className="mt-3 text-lg text-slate-500">هذا الرابط غير متوفر حالياً.</p>
      <Link
        href="/"
        className="mt-8 flex h-16 w-full items-center justify-center rounded-2xl bg-navy text-xl font-bold text-white"
      >
        الصفحة الرئيسية
      </Link>
    </main>
  );
}
