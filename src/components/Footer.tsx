import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <Image
            src="/profile.jpg"
            alt={profile.name}
            width={36}
            height={36}
            sizes="36px"
            className="h-9 w-9 rounded-xl border border-white/20 object-cover object-top"
          />
          <div>
            <p className="text-sm text-slate-300">© 2026 {profile.name}</p>
            <p className="bg-gradient-to-r from-fuchsia-300 to-cyan-300 bg-clip-text text-[11px] font-bold text-transparent">
              Co-Founder &amp; CTO · MavroNex Solutions
            </p>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
          <Link href="/#projects" className="transition hover:text-white">Projects</Link>
          <Link href="/#sites" className="transition hover:text-white">Live Sites</Link>
          <Link href="/cv" className="transition hover:text-white">CV</Link>
          <a href="https://mavronex-solutions.vercel.app" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">MavroNex</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
