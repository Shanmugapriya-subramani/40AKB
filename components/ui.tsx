"use client";
import Header from "@/components/header";
import { Footer, FooterFrame } from "@/components/footer";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  BadgeCheck,
  Banknote,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  GraduationCap,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  UsersRound,
  Video,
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
      <Header />
      <main className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:space-y-16 sm:px-6 sm:py-10">
        <div key={path} className="stagger space-y-14 sm:space-y-16">
          {children}
        </div>
        {/* <aside className="reveal panel columns-1 gap-8 space-y-2 text-sm text-white/70 md:columns-2 [&_b]:block [&_b]:text-gold">
          {renderSide(side)}
        </aside> */}
        <FooterFrame>
          {footer ?? <Footer line="AI Powered Financial Education Platform" />}
        </FooterFrame>
      </main>
    </div>
  );
}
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
