"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  GraduationCap,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  UsersRound,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";

export function ThemeIcon({
  icon: Icon,
  size = 20,
  className = "",
}: {
  icon: LucideIcon;
  size?: number;
  className?: string;
}) {
  return (
    <Icon
      aria-hidden="true"
      size={size}
      strokeWidth={1.8}
      className={`shrink-0 text-gold ${className}`}
    />
  );
}

export function iconFor(text: string): LucideIcon {
  const value = text.toLowerCase();
  if (
    value.includes("bank") ||
    value.includes("loan") ||
    value.includes("credit")
  )
    return Banknote;
  if (
    value.includes("stock") ||
    value.includes("market") ||
    value.includes("invest") ||
    value.includes("fund")
  )
    return BarChart3;
  if (
    value.includes("profile") ||
    value.includes("user") ||
    value.includes("team") ||
    value.includes("leadership")
  )
    return UserRound;
  if (
    value.includes("about") ||
    value.includes("mission") ||
    value.includes("target")
  )
    return Target;
  if (
    value.includes("video") ||
    value.includes("youtube") ||
    value.includes("media")
  )
    return Video;
  if (
    value.includes("assistant") ||
    value.includes("ai") ||
    value.includes("smart")
  )
    return Bot;
  if (value.includes("setting")) return Settings;
  if (
    value.includes("security") ||
    value.includes("insurance") ||
    value.includes("safe")
  )
    return ShieldCheck;
  if (
    value.includes("business") ||
    value.includes("msme") ||
    value.includes("work")
  )
    return BriefcaseBusiness;
  if (
    value.includes("learn") ||
    value.includes("education") ||
    value.includes("student")
  )
    return GraduationCap;
  if (value.includes("offer") || value.includes("service")) return BadgeCheck;
  if (
    value.includes("who") ||
    value.includes("serve") ||
    value.includes("audience")
  )
    return UsersRound;
  return Sparkles;
}

export const stripEmoji = (value: string) =>
  value
    .replace(
      /[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]/gu,
      "",
    )
    .replace(/^[^A-Za-z0-9]+/, "")
    .trim();

const NAV = [
  ["/", "Home"],
  ["/ai-assistant", "AI Assistant"],
  ["/learning-hub", "Learning Hub"],
  ["/eduai", "EduAI"],
  ["/aiva", "AIVA"],
  ["/it-ai", "IT & AI"],
  ["/edtech", "EdTech"],
  ["/fintech", "FinTech"],
  ["/about", "About 40AKB"],
  ["/profile", "Profile"],
];

type SideInfo = {
  title: string;
  lines?: ReactNode[];
  listTitle?: string;
  items?: string[];
  note?: string;
};
type Side = ReactNode | SideInfo;

function renderSide(side: Side) {
  if (side && typeof side === "object" && "title" in side) {
    return (
      <>
        <div className="mb-2 flex items-center gap-2">
          <ThemeIcon icon={iconFor(side.title)} size={17} />
          <b>{stripEmoji(side.title)}</b>
        </div>
        {side.lines?.map((line, i) => (
          <p key={i}>{typeof line === "string" ? stripEmoji(line) : line}</p>
        ))}
        {side.listTitle && <b>{side.listTitle}</b>}
        {side.items && (
          <ul>
            {side.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <ThemeIcon icon={iconFor(item)} size={14} className="mt-0.5" />
                <span>{stripEmoji(item)}</span>
              </li>
            ))}
          </ul>
        )}
        {side.note && <small>{side.note}</small>}
      </>
    );
  }
  return side as ReactNode;
}

export function Shell({
  side,
  footer,
  children,
}: {
  side: Side;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative isolate overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none fixed -top-40 -left-32 -z-10 size-[32rem] animate-drift rounded-full bg-royal/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -right-40 bottom-0 -z-10 size-[28rem] animate-drift rounded-full bg-gold/10 blur-3xl [animation-delay:-9s]"
      />
      <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/85 shadow-lg shadow-black/10 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/assets/logo.png"
              alt="40AKB Private Limited"
              width={340}
              height={227}
              className="h-11 w-auto rounded-lg"
              priority
            />
            {/* <span className="font-display text-xl font-bold">40AKB</span> */}
          </Link>
          <button
            className="rounded-lg border border-gold/30 px-3 py-1 lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav
            className={`${open ? "flex animate-rise rounded-2xl border border-white/10 bg-panel/95 p-3 shadow-xl shadow-black/20" : "hidden"} w-full flex-col gap-1 pt-3 lg:flex lg:w-auto lg:flex-row lg:border-0 lg:bg-transparent lg:p-0 lg:pt-0 lg:shadow-none`}
          >
            {NAV.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={path === href ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:origin-left after:bg-glow after:transition-transform ${path === href ? "bg-gold/10 text-glow after:scale-x-100" : "text-white/70 after:scale-x-0 hover:bg-white/5 hover:text-white hover:after:scale-x-100"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:space-y-16 sm:px-6 sm:py-10">
        <div key={path} className="stagger space-y-14 sm:space-y-16">
          {children}
        </div>
        {/* <aside className="reveal panel columns-1 gap-8 space-y-2 text-sm text-white/70 md:columns-2 [&_b]:block [&_b]:text-gold">
          {renderSide(side)}
        </aside> */}
        <footer className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-panel/95 via-[#151922] to-ink px-6 py-7 shadow-xl shadow-black/25 sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-gold/10 blur-3xl"
          />
          <div className="relative">
            {footer ?? <Foot line="AI Powered Financial Education Platform" />}
          </div>
        </footer>
      </main>
    </div>
  );
}
export const Foot = ({ line }: { line: string }) => (
  <div>
    <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <Link href="/" className="group flex items-center gap-3">
        <Image
          src="/assets/logo.png"
          alt="40AKB Private Limited"
          width={72}
          height={48}
          className="h-12 w-[72px] rounded-lg object-cover ring-1 ring-white/10 transition group-hover:ring-gold/50"
        />
        <span>
          <span className="block text-lg font-bold tracking-wide text-white">
            40AKB
          </span>
          <span className="mt-1 block text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Learn · Grow · Prosper
          </span>
        </span>
      </Link>
      <nav
        aria-label="Footer navigation"
        className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60"
      >
        {NAV.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="transition-colors hover:text-gold"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
    <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    <div className="flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-end sm:justify-between">
      <p className="max-w-2xl leading-relaxed">{line}</p>
      <p className="shrink-0">
        © 2026 40AKB PRIVATE LIMITED. All rights reserved.
      </p>
    </div>
  </div>
);
export const Section = ({
  title,
  id,
  note,
  children,
}: {
  title: string;
  id?: string;
  note?: string;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-24">
    <div className="mb-6 flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="h-px w-8 shrink-0 bg-gradient-to-r from-gold to-transparent"
      />
      <ThemeIcon icon={iconFor(title)} size={14} />
      <h3 className="min-w-0 text-sm font-semibold uppercase tracking-[0.22em] text-gold sm:text-base">
        {stripEmoji(title)}
      </h3>
    </div>
    {note && <p className="-mt-2 mb-5 text-white/60">{note}</p>}
    {children}
  </section>
);
export const Cards = ({
  items,
  cols = 3,
}: {
  items: string[][];
  cols?: 3 | 4;
}) => (
  <div
    className={`stagger grid gap-5 sm:grid-cols-2 ${cols === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}
  >
    {items.map(([t, ...rest]) => (
      <div key={t} className="card">
        <div className="mb-4 flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gold/10">
            <ThemeIcon icon={iconFor(t)} size={18} />
          </span>
          <h4 className="pt-1 text-base leading-snug text-gold">
            {stripEmoji(t)}
          </h4>
        </div>
        {rest.map((r, i) => (
          <p key={i} className="mt-2 text-sm leading-relaxed text-white/70">
            {r}
          </p>
        ))}
      </div>
    ))}
  </div>
);
export const Pills = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((p) => (
      <span
        key={p}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-panel/70 px-4 py-2 text-sm text-white/80"
      >
        <ThemeIcon icon={iconFor(p)} size={15} />
        {stripEmoji(p)}
      </span>
    ))}
  </div>
);
export const Steps = ({
  items,
  colors,
}: {
  items: string[][];
  colors?: string[];
}) => (
  <ol className="ml-2 border-l-2 border-gold/60">
    {items.map(([t, d], i) => (
      <li key={t} className="relative pb-8 pl-8 last:pb-0">
        <span
          className={`absolute -left-[9px] top-1 size-4 rounded-full ${colors?.[i] ?? "bg-gold"}`}
        />
        <strong className="text-gold">{t}</strong>
        <p className="mt-1 text-sm text-white/65">{d}</p>
      </li>
    ))}
  </ol>
);
export const Hero = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <header className="panel hero relative overflow-hidden px-5 py-12 text-center sm:px-8 sm:py-16">
    <div className="flex flex-wrap items-center justify-center gap-3">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-gold/25 bg-gold/10">
        <ThemeIcon icon={iconFor(title)} size={26} />
      </span>
      <h1 className="shine max-w-full pb-2 text-3xl font-semibold !leading-tight sm:text-5xl lg:text-6xl">
        {stripEmoji(title)}
      </h1>
    </div>
    <div className="mx-auto mt-5 max-w-3xl animate-rise space-y-3 text-white/70 [animation-delay:.2s]">
      {children}
    </div>
  </header>
);
