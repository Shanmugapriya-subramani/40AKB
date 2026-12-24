"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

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

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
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
  );
}
