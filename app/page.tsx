"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Shell,
  Section,
  Cards,
  Pills,
  Hero,
  ThemeIcon,
  iconFor,
} from "@/components/ui";
import { Footer } from "@/components/footer";
import data from "@/lib/content.json";
const d = data.home;
const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Banking: "Accounts, deposits, digital payments and everyday banking.",
  "Stock Market": "Market basics, mutual funds, SIPs and investment concepts.",
  "Personal Finance":
    "Build confidence in budgeting, saving and financial planning.",
  Insurance: "Understand coverage, premiums and choosing suitable protection.",
  Loans: "Learn about credit, EMIs and responsible borrowing.",
  "Govt Schemes": "Discover public benefit programs and eligibility basics.",
};

export default function Home() {
  return (
    <Shell
      side={{
        title: "Welcome to 40AKB",
        lines: [
          "AI-powered Education, Finance & Technology",
          "Affordable learning without language barriers.",
        ],
      }}
      footer={
        <Footer line="40AKB PRIVATE LIMITED focuses on technology, education and financial literacy. This website provides banking and stock market education." />
      }
    >
      <div>
        <Hero title="40AKB">
          <h2 className="text-lg uppercase tracking-widest text-gold">
            IT & AI · Education · Finance
          </h2>
          <p className="font-semibold text-white">
            Building intelligence. Transforming possibilities.
          </p>
          <p>
            40AKB Private Limited develops intelligent software and AI solutions
            for education, finance and businesses. Explore affordable knowledge,
            responsible financial access and digital innovation without language
            barriers.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className="btn" href="/learning-hub">
              Start Learning
            </Link>
            <Link className="ghost" href="/eduai">
              Explore EduAI
            </Link>
          </div>
        </Hero>
      </div>
      <Section title="🏢 Three Business Sectors">
        <div className="stagger grid gap-5 md:grid-cols-3">
          {[
            [
              "IT & AI",
              "Intelligent software and automation for businesses and educational institutions.",
              "/it-ai",
            ],
            [
              "Education",
              "Accessible academic and competitive exam preparation for modern learners.",
              "/edtech",
            ],
            [
              "Finance",
              "Financial knowledge and responsible, regulated access to small-ticket credit.",
              "/fintech",
            ],
          ].map(([title, description, href]) => (
            <Link key={title} href={href} className="card block">
              <h4 className="text-gold">{title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold">
                Explore solutions <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="🚀 AI Products">
        <div className="stagger grid gap-5 md:grid-cols-2">
          {[
            [
              "40AKB EduAI",
              "Board and competitive examination intelligence with personalized study materials and assessments.",
              "/eduai",
            ],
            [
              "40AKB AIVA",
              "AI-powered animated video learning that turns topics and written content into short visual lessons.",
              "/aiva",
            ],
          ].map(([title, description, href]) => (
            <Link key={title} href={href} className="card block">
              <h4 className="text-gold">{title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold">
                Explore product <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="📊 Platform Scalability">
        <div className="stagger grid grid-cols-2 gap-4 xl:grid-cols-4">
          {d.stats.map((s) => (
            <div key={s.label} className="card text-center">
              <div className="font-display text-4xl font-bold text-glow">
                {s.val}
              </div>
              <div className="mt-1 text-xs uppercase text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="🛠️ Core Offerings">
        <Cards
          items={d.services.map((s) => [`${s.icon} ${s.title}`, s.desc])}
        />
      </Section>
      <Section title="✨ Why 40AKB">
        <Cards items={d.reasons.map((r) => [r.title, r.desc])} />
      </Section>
      <Section title="🤝 Who We Serve">
        <Pills
          items={[
            "🎓 Students",
            "🚜 Farmers",
            "👔 Professionals",
            "🏢 MSMEs",
            "🏠 Families",
            "🌱 First Time Investors",
          ]}
        />
      </Section>
      <Section title="🗂️ Financial Categories">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {d.categories.map((category, index) => (
            <Link
              key={category}
              href="/learning-hub#categories"
              aria-label={`Explore ${category} learning topics`}
              className="group relative flex min-h-56 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-panel/90 via-panel/70 to-ink p-5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:shadow-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-32 rounded-full bg-gold/5 blur-2xl transition group-hover:bg-gold/10"
              />
              <div className="relative flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-gold/20 bg-gold/10 transition group-hover:border-gold/40 group-hover:bg-gold/15">
                  <ThemeIcon icon={iconFor(category)} size={21} />
                </span>
                <span className="text-xs font-medium tracking-[0.16em] text-white/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h4 className="relative mt-5 text-lg font-semibold text-white transition group-hover:text-gold">
                {category}
              </h4>
              <p className="relative mt-2 text-sm leading-relaxed text-white/60">
                {CATEGORY_DESCRIPTIONS[category]}
              </p>
              <span className="relative mt-auto flex items-center justify-between pt-5 text-sm font-medium text-gold/80">
                Explore topics
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="🎬 Learning Hub Preview">
        <div className="panel">
          <span className="rounded bg-gold px-2 py-1 text-xs font-bold text-ink">
            LEARN ON DEMAND
          </span>
          <h2 className="my-3 text-3xl">Learn Finance with 40AKB</h2>
          <p className="mb-5 text-white/65">
            Explore topics like Banking, Stock Market, Personal Finance,
            Insurance, Government Schemes, Mutual Funds, Business Finance, and
            MSME solutions.
          </p>
          <Link className="btn" href="/learning-hub">
            Explore Learning Hub
          </Link>
        </div>
      </Section>
      <Section title="👑 Founder Spotlight">
        <div className="panel">
          <h2 className="text-2xl">Akash Bauri</h2>
          <p className="text-sm uppercase tracking-wider text-gold">
            Founder, CEO, CTO & Founding AI Engineer
          </p>
          <blockquote className="my-5 text-lg italic text-white/80">
            “Our mission is to make financial knowledge simple, trustworthy, and
            accessible so that every Indian can make better financial decisions
            with confidence.”
          </blockquote>
          <Link className="btn" href="/about">
            Learn More
          </Link>
        </div>
      </Section>
      <Section title="🎯 Mission Preview">
        <div className="panel text-center">
          <p className="mb-5 font-display text-xl italic">
            “Making education affordable and accessible, breaking language
            barriers with AI and simplifying financial knowledge.”
          </p>
          <Link className="btn" href="/about">
            Read More
          </Link>
        </div>
      </Section>
    </Shell>
  );
}
