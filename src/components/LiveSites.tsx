"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Globe, MonitorPlay, RefreshCw } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { liveSites } from "@/data/portfolio";

export default function LiveSites() {
  const [activeId, setActiveId] = useState(liveSites[0].id);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [reloadKey, setReloadKey] = useState(0);

  const active = liveSites.find((site) => site.id === activeId) ?? liveSites[0];
  const isLoaded = Boolean(loaded[active.id]);

  function selectSite(id: string) {
    setActiveId(id);
    setReloadKey(0);
  }

  return (
    <section id="sites" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        kicker="Website interface"
        title="Explore the live sites"
        desc="A little browser built into my portfolio — pick a project and preview the real website without leaving the page."
      />

      <Reveal>
        <div className="glass overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          {/* site tabs */}
          <div role="tablist" aria-label="Live deployed projects" className="flex flex-wrap gap-2 border-b border-white/10 px-3 py-3 sm:px-5">
            {liveSites.map((site) => {
              const selected = site.id === active.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectSite(site.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition sm:text-sm ${
                    selected
                      ? "bg-gradient-to-r from-fuchsia-500/80 to-violet-600/80 text-white shadow-lg shadow-fuchsia-900/40"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-cyan-200" : "bg-slate-500"}`} />
                  {site.name}
                </button>
              );
            })}
          </div>

          {/* browser chrome */}
          <div className="bg-white/[0.03] px-3 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                <Globe size={14} className="shrink-0 text-cyan-300" />
                <span className="truncate font-mono text-[11px] text-slate-300 sm:text-xs">{active.domain}</span>
                {isLoaded && !active.embedBlocked && (
                  <button
                    type="button"
                    onClick={() => setReloadKey((key) => key + 1)}
                    className="ml-auto shrink-0 text-slate-400 transition hover:text-white"
                    aria-label="Reload preview"
                    title="Reload preview"
                  >
                    <RefreshCw size={13} />
                  </button>
                )}
              </div>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg border border-white/15 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                aria-label={`Open ${active.name} in a new tab`}
              >
                <span className="hidden sm:inline">Open site </span>
                <ExternalLink size={13} className="inline" />
              </a>
            </div>
          </div>

          {/* viewport */}
          <div className="relative h-[340px] bg-[#070a16] sm:h-[480px]">
            <div className={`absolute inset-0 bg-gradient-to-br ${active.accent} opacity-30`} aria-hidden="true" />

            {!isLoaded || active.embedBlocked ? (
              <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="glass flex h-16 w-16 items-center justify-center rounded-2xl">
                  <MonitorPlay size={30} className="text-cyan-200" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">{active.name}</h3>
                <p className="max-w-md text-sm text-slate-300">{active.blurb}</p>
                {active.embedBlocked ? (
                  <>
                    <a
                      href={active.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                    >
                      <ExternalLink size={15} /> Launch live site
                    </a>
                    <p className="text-[11px] text-slate-400">
                      This app protects sessions by blocking iframe previews (X-Frame-Options: DENY).
                    </p>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLoaded((prev) => ({ ...prev, [active.id]: true }))}
                    className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                  >
                    <MonitorPlay size={15} /> Load live preview
                  </button>
                )}
              </div>
            ) : (
              <iframe
                key={`${active.id}-${reloadKey}`}
                src={active.url}
                title={`${active.name} live website preview`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full border-0 bg-white"
              />
            )}
          </div>

          {/* status bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {active.embedBlocked
                ? "Opens in a new tab (embedding disabled by site security)"
                : isLoaded
                  ? "Showing live website"
                  : "Preview ready to load"}
              {!active.embedBlocked && (
                <span className="hidden sm:inline">· If a site blocks embedding, use Open site.</span>
              )}
            </span>
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-cyan-200 hover:text-cyan-100"
            >
              Visit {active.domain} <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
