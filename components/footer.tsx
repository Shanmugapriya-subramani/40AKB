import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { ReactNode } from "react";

const FOOTER_LINK_GROUPS = [
  {
    title: "Explore",
    links: [
      ["/ai-assistant", "AI Assistant"],
      ["/learning-hub", "Learning Hub"],
      ["/eduai", "EduAI"],
      ["/aiva", "AIVA"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["/it-ai", "IT & AI"],
      ["/edtech", "EdTech"],
      ["/fintech", "FinTech"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/lp", "Overview"],
      ["/", "Home"],
      ["/about", "About 40AKB"],
      ["/profile", "Profile"],
    ],
  },
] as const;

export function FooterFrame({ children }: { children: ReactNode }) {
  return (
    <footer className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-panel/85 via-[#0d1220] to-[#080b12] px-5 py-8 shadow-2xl shadow-black/30 sm:px-8 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 size-64 rounded-full bg-gold/[0.07] blur-3xl"
      />
      <div className="relative">{children}</div>
    </footer>
  );
}

export function Footer({ line }: { line: string }) {
  return (
    <div>
      <div className="mb-9 flex flex-col gap-5 rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/[0.09] via-white/[0.025] to-transparent p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gold/10">
            <BookOpen size={20} aria-hidden="true" className="text-gold" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              40AKB Learning Hub
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              Build confidence, one lesson at a time.
            </h3>
            <p className="mt-1 text-sm text-white/60">
              Explore practical, beginner-friendly learning resources.
            </p>
          </div>
        </div>
        <Link
          href="/learning-hub"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold to-glow px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-gold/10 transition hover:-translate-y-0.5 hover:shadow-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          Explore Learning Hub
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-9 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)] md:gap-12">
        <div>
          <Link
            href="/"
            className="group inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
          >
            <Image
              src="/assets/logo.png"
              alt="40AKB Private Limited"
              width={240}
              height={160}
              className="h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Building intelligent technology and learning solutions across IT &
            AI, education and finance.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["IT & AI", "EdTech", "FinTech"].map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-wide text-white/65"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 sm:gap-x-6"
        >
          {FOOTER_LINK_GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group/link inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-gold/40 transition-colors group-hover/link:bg-gold"
                      />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="my-8 h-px bg-gradient-to-r from-gold/25 via-white/10 to-transparent" />
      <div className="flex flex-col gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl leading-relaxed">{line}</p>
        <p className="shrink-0">
          © 2026 40AKB PRIVATE LIMITED. All rights reserved.
        </p>
      </div>
    </div>
  );
}
