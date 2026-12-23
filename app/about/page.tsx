"use client";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock3,
  Linkedin,
} from "lucide-react";
import {
  Shell,
  Section,
  Cards,
  Hero,
  Foot,
} from "@/components/ui";
import data from "@/lib/content.json";
const d = data.about;
const CONTACT_VALUES = Object.fromEntries(d.contact_details);
const FOUNDER_LINKS = [
  { label: "LinkedIn", href: CONTACT_VALUES.LinkedIn },
  { label: "GitHub", href: CONTACT_VALUES.GitHub },
  { label: "YouTube", href: CONTACT_VALUES["YouTube Channel"] },
  { label: "Contact Direct", href: CONTACT_VALUES.Email },
];
const JOURNEY_STATUSES = [
  { label: "Completed", state: "completed" },
  { label: "In progress", state: "in-progress" },
  { label: "Deployed & tested", state: "completed" },
  { label: "MVP testing", state: "in-progress" },
  { label: "Upcoming", state: "upcoming" },
  { label: "Future", state: "upcoming" },
];

export default function About() {
  return (
    <Shell
      footer={<Foot line="Technology • Education • Financial Literacy" />}
      side={{
        title: "🏢 About Page",
        lines: [
          "💡 Status: MVP deployed • Cloud Run API tested; live connection may vary",
        ],
        note: "Created with ❤️ for a financially literate India.",
        listTitle: "Future Capabilities",
        items: [
          "🔗 Supabase Secure Auth",
          "☁️ Backend reliability and security improvements",
          "🤖 Multi-LLM Orchestration",
          "🧠 Personalized Dynamic Roadmap",
        ],
      }}
    >
      <Hero title="🏢 About 40AKB">
        <p className="text-xl text-gold">
          Technology • Education • Financial Knowledge
        </p>
        <p>
          40AKB PRIVATE LIMITED is a technology, education and financial
          literacy company focused on AI, software, digital learning and
          financial technology. Our business scope includes the seven objectives
          in our Memorandum of Association, together with stock market and
          banking education. This website is a financial education MVP; other
          services are business objectives and may be introduced subject to
          readiness and applicable approvals.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn" href="#mission">
            Explore Our Mission
          </a>
          <a className="ghost" href="#team">
            Meet Our Team
          </a>
        </div>
      </Hero>
      <figure>
        <Image
          src="/assets/hero_banner.png"
          alt="40AKB services"
          width={1536}
          height={1024}
          className="w-full rounded-3xl"
        />
        <figcaption className="mt-2 text-center text-sm text-white/50">
          Technology, education and financial literacy for everyone.
        </figcaption>
      </figure>
      <Section
        id="mission"
        title="🎯 Our Services & Business Objectives"
        note="Our seven MOA business objectives and additional financial education and microloan services are outlined below:"
      >
        <Cards items={d.missions} />
        <p className="mt-5 rounded-xl bg-sky-500/10 p-4 text-sm text-sky-200">
          Financial education is informational only. 40AKB does not claim to be
          a bank, direct lender, broker or registered investment adviser.
          Regulated activities require applicable approvals and arrangements.
        </p>
      </Section>
      <Section title="👥 Who We Serve">
        <Cards items={d.audience} />
      </Section>
      <Section title="🌍 Our Vision">
        <div className="panel text-center">
          <h4 className="mb-3 text-gold">
            Building Accessible Technology and Education Solutions
          </h4>
          <p className="text-lg">
            “To make technology, education and financial knowledge accessible
            through responsible innovation.”
          </p>
        </div>
      </Section>
      <Section title="💡 Our Core Values">
        <Cards cols={4} items={d.values} />
      </Section>
      <Section title="🛠️ Our Tech Stack">
        <Cards items={d.tech_stack} />
      </Section>
      <Section title="🗺️ Our Evolutionary Journey">
        <div className="space-y-4">
          {d.steps.map(([title, description], index) => {
            const status = JOURNEY_STATUSES[index];
            const isCompleted = status.state === "completed";
            const isInProgress = status.state === "in-progress";
            const StatusIcon = isCompleted
              ? CheckCircle2
              : isInProgress
                ? Clock3
                : Circle;
            const stateClasses = isCompleted
              ? "border-l-green-500 bg-green-500/5"
              : isInProgress
                ? "border-l-gold bg-gold/5"
                : "border-l-gray-500 bg-white/[0.02]";
            const textClasses = isCompleted
              ? "text-green-400"
              : isInProgress
                ? "text-gold"
                : "text-white/60";
            const badgeClasses = isCompleted
              ? "border-green-500/30 bg-green-500/10 text-green-400"
              : isInProgress
                ? "border-gold/30 bg-gold/10 text-gold"
                : "border-gray-500/30 bg-gray-500/10 text-gray-400";

            return (
              <article
                key={title}
                className={`rounded-2xl border border-white/5 border-l-4 p-5 ${stateClasses}`}
              >
                <div className={`flex flex-wrap items-center gap-2 ${textClasses}`}>
                  <StatusIcon size={16} aria-hidden="true" />
                  <h4 className="font-semibold">
                    {title.replace(/\s*\([^)]*\)\s*$/, "")}
                  </h4>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium ${badgeClasses}`}
                  >
                    {status.label}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {description}
                </p>
              </article>
            );
          })}
        </div>
      </Section>
      <Section title="👨‍💻 Founder Profile">
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <Image
            src="/assets/team/akash_bauri.png"
            alt="Akash Bauri"
            width={560}
            height={700}
            className="w-full max-w-[280px] self-start rounded-2xl"
          />
          <div className="panel">
            <h3 className="text-2xl text-gold">Akash Bauri</h3>
            <p>Founder, CEO & Founding AI Engineer</p>
            <p className="text-gold">AI Researcher | Product Architect</p>
            <p className="text-sm text-white/60">40AKB</p>
            {d.bio.map((p, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-white/70">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {FOUNDER_LINKS.map(({ label, href }) => {
            const isAvailable =
              href.startsWith("https://") || href.startsWith("mailto:");
            if (!isAvailable) {
              return (
                <button key={label} className="ghost" disabled>
                  {label} · Coming Soon
                </button>
              );
            }
            const isExternal = href.startsWith("https://");
            return (
              <a
                key={label}
                className="ghost inline-flex items-center justify-center gap-2"
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
              >
                {label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </Section>
      <Section id="team" title="👥 Founder & Leadership Details">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {d.team_members.map((m) => (
            <div key={m.name} className="card">
              <Image
                src={m.img}
                alt={m.name}
                width={192}
                height={192}
                className="mb-4 size-24 rounded-full border-2 border-gold/50 object-cover object-top"
              />
              <h4>{m.name}</h4>
              <p className="text-sm text-gold">{m.role}</p>
              {m.linkedin && (
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/60 transition hover:text-gold"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              <p className="mt-2 text-sm text-white/65">{m.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm italic text-white/60">
          We are growing! More roles, financial creators, and engineering
          positions are coming soon.
        </p>
      </Section>
      <Section title="🏆 Why Choose 40AKB?">
        <Cards cols={4} items={d.reasons} />
      </Section>
      <Section title="📞 Get in Touch">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {d.contact_details.map(([l, v]) => (
            <div key={l} className="card text-center">
              <p className="font-bold text-gold">{l}</p>
              {v.startsWith("https://") || v.startsWith("mailto:") ? (
                <a
                  href={v}
                  target={v.startsWith("https://") ? "_blank" : undefined}
                  rel={v.startsWith("https://") ? "noreferrer" : undefined}
                  className="mt-2 flex w-full min-w-0 flex-wrap items-center justify-center gap-1 text-center text-sm text-white/70 transition hover:text-gold"
                >
                  <span className={l === "Email" ? "min-w-0 break-all" : ""}>
                    {l === "Email"
                      ? v.slice("mailto:".length)
                      : l === "LinkedIn"
                        ? "View Profile"
                        : l === "YouTube Channel"
                          ? "Visit Channel"
                          : "Open link"}
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-2 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                  {v}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
