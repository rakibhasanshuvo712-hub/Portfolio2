import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 pt-32 pb-20 text-center">
      <p className="rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-200">
        404 Error
      </p>
      <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 text-slate-400">
        The link you followed may be broken or moved. Jump back to my portfolio
        or view my interactive CV instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:scale-105"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <Link
          href="/cv"
          className="glass inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white transition hover:border-amber-300/50 hover:text-amber-200"
        >
          <FileText size={16} /> View Smart CV
        </Link>
      </div>
    </section>
  );
}
