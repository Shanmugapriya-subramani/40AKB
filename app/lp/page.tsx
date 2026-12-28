"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  GraduationCap,
  Landmark,
  Languages,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Cards, Section, Shell, ThemeIcon, iconFor } from "@/components/ui";
import data from "@/lib/content.json";

const sectors = [
  {
    icon: BriefcaseBusiness,
    title: "IT & AI",
    description:
      "Custom software, cloud platforms, AI integration and workflow automation for businesses and institutions.",
    href: "/it-ai",
    label: "Explore IT & AI",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Accessible digital learning, academic support and exam preparation, supported by practical AI tools.",
    href: "/edtech",
    label: "Explore EdTech",
  },
  {
    icon: Landmark,
    title: "Finance",
    description:
      "Beginner-friendly financial education and technology-enabled credit application support through regulated lenders.",
    href: "/fintech",
    label: "Explore FinTech",
  },
];

const products = [
  {
    icon: Bot,
    title: "AI Assistant",
    description:
      "Ask questions about banking, markets and personal finance, with explanations designed to be clear and approachable.",
    detail: "English, Hindi and Bengali support",
    href: "/ai-assistant",
  },
  {
    icon: BookOpen,
    title: "Learning Hub",
    description:
      "Explore practical financial lessons, structured topic guides and a step-by-step learning roadmap.",
    detail: "Beginner-friendly learning resources",
    href: "/learning-hub",
  },
  {
    icon: GraduationCap,
    title: "40AKB EduAI",
    description:
      "AI-integrated academic learning with study materials, assessments and teaching support.",
    detail: "Current MVP focuses on CBSE-oriented preparation",
    href: "/eduai",
  },
  {
    icon: Video,
    title: "40AKB AIVA",
    description:
      "Short animated lessons that help explain topics with visuals, examples and regional language options.",
    detail: "Educational video learning MVP",
    href: "/aiva",
  },
];

const audience = [
  "Students",
  "Farmers",
  "Working professionals",
  "Entrepreneurs & MSMEs",
  "Families",
  "First-time investors",
];

const values = [
  ["Accessible by design", "Make useful knowledge easier to understand and reach."],
  ["Responsible technology", "Build practical tools with care, clarity and transparency."],
  ["Learning first", "Use technology to support informed, confident decisions."],
];

const topics = [
  "Banking",
  "Stock Market",
  "Personal Finance",
  "Insurance",
  "Loans",
  "Government Schemes",
  "Mutual Funds",
  "Digital Payments",
  "Business Finance",
  "Financial Planning",
];

export default function LandingPage() {
  const stats = data.home.stats;

  return (
    <Shell
      side={{
        title: "40AKB",
        lines: ["IT & AI · Education · Finance", "Accessible solutions for people and businesses."],
      }}
      footer={
        <Footer line="40AKB PRIVATE LIMITED develops technology and learning solutions. Financial content is informational; lending support is subject to regulated lender requirements, eligibility and approval." />
      }
    >
      <section className="hero panel relative isolate overflow-hidden px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 -z-10 size-80 rounded-full border border-gold/10 bg-gold/[0.04] blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-20 -z-10 size-72 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <Sparkles size={14} aria-hidden="true" />
            40AKB Private Limited
          </span>
          <h1 className="shine mx-auto mt-6 max-w-4xl text-4xl font-semibold !leading-tight sm:text-6xl lg:text-7xl">
            Technology for a more informed tomorrow.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            We bring together intelligent software, accessible education and
            practical financial learning to help people and organizations move
            forward with confidence.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link className="btn inline-flex items-center gap-2" href="#solutions">
              Explore our solutions <ArrowDown size={16} aria-hidden="true" />
            </Link>
            <Link className="ghost inline-flex items-center gap-2" href="/about">
              About 40AKB <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/55">
            <span className="inline-flex items-center gap-2">
              <Languages size={16} className="text-gold" aria-hidden="true" />
              English · Hindi · Bengali
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-gold" aria-hidden="true" />
              Responsible, transparent approach
            </span>
          </div>
        </div>
      </section>

      <section
        aria-label="Platform highlights"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="card text-center">
            <p className="font-display text-3xl font-bold text-glow sm:text-4xl">
              {stat.val}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-white/55 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <Section
        id="solutions"
        title="Three areas, one purpose"
        note="We apply technology where it can make learning, work and everyday decisions more accessible."
      >
        <div className="stagger grid gap-5 md:grid-cols-3">
          {sectors.map(({ icon: Icon, title, description, href, label }) => (
            <Link key={title} href={href} className="card group flex flex-col">
              <span className="grid size-12 place-items-center rounded-2xl border border-gold/20 bg-gold/10">
                <Icon size={22} className="text-gold" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl text-white">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">
                {description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold">
                {label}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        title="Services at a glance"
        note="From learning tools to business technology, our services bring the three areas together."
      >
        <Cards
          items={data.home.services.map((service) => [
            service.title,
            service.desc,
          ])}
        />
        <Link
          className="ghost mt-5 inline-flex items-center gap-2"
          href="/about#mission"
        >
          View our full service scope <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>

      <Section
        title="Tools built around learning"
        note="Explore 40AKB products and learning experiences, each with a dedicated page for more detail."
      >
        <div className="stagger grid gap-5 sm:grid-cols-2">
          {products.map(({ icon: Icon, title, description, detail, href }) => (
            <Link key={title} href={href} className="card group flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gold/10">
                <Icon size={20} className="text-gold" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white">{title}</span>
                  <ArrowUpRight
                    size={15}
                    className="text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-white/65">
                  {description}
                </span>
                <span className="mt-3 block text-xs font-medium text-gold/80">
                  {detail}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="learning"
        title="Knowledge for everyday decisions"
        note="Browse practical financial topics at your own pace in the 40AKB Learning Hub."
      >
        <div className="panel">
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Link
                key={topic}
                href="/learning-hub#categories"
                className="chip inline-flex items-center gap-2 text-sm text-white/80"
              >
                <ThemeIcon icon={iconFor(topic)} size={15} />
                {topic}
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-white/60">
              Start with the basics, build practical understanding and explore
              topics in English, Hindi or Bengali.
            </p>
            <Link className="btn inline-flex shrink-0 items-center gap-2" href="/learning-hub">
              Visit the Learning Hub <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section
        title="Designed for people and organizations"
        note="Our work supports a broad range of learners, communities and teams."
      >
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card">
            <h3 className="text-lg text-white">Who we serve</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {audience.map((person) => (
                <span key={person} className="chip inline-flex items-center gap-2 text-sm text-white/80">
                  <ThemeIcon icon={iconFor(person)} size={15} />
                  {person}
                </span>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg text-white">What guides us</h3>
            <ul className="mt-4 space-y-4">
              {values.map(([title, description]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 text-gold" aria-hidden="true">✦</span>
                  <span>
                    <span className="block text-sm font-semibold text-gold">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/60">
                      {description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <section className="panel relative overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1/4 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Our mission
        </span>
        <h2 className="mx-auto mt-3 max-w-3xl text-2xl leading-snug text-white sm:text-3xl">
          Make technology, education and financial knowledge more accessible
          through responsible innovation.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
          40AKB is based in Dhanbad, Jharkhand. Learn about our team, services,
          company journey and the work behind our products.
        </p>
        <Link className="btn mt-6 inline-flex items-center gap-2" href="/about">
          Meet 40AKB <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section className="rounded-2xl border border-sky-300/15 bg-sky-400/[0.04] p-5 text-sm leading-relaxed text-white/60 sm:p-6">
        <h2 className="mb-2 inline-flex items-center gap-2 font-semibold text-sky-200">
          <ShieldCheck size={17} aria-hidden="true" />
          Important information
        </h2>
        <p>
          Financial learning content is for general educational purposes and is
          not individualized investment, tax or legal advice. 40AKB is not a
          bank or direct lender. Loan application assistance is provided
          through regulated lending partners, subject to eligibility, lender
          assessment and applicable requirements; approval is not guaranteed.
          Product features and availability may change as the products develop.
        </p>
      </section>
    </Shell>
  );
}
