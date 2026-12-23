"use client";
import {
  Shell,
  Section,
  Cards,
  Pills,
  Steps,
  Hero,
  ThemeIcon,
  iconFor,
} from "@/components/ui";
import data from "@/lib/content.json";
const d = data.hub,
  YT = "https://youtube.com/@akashlearninghub-m7n";

export default function Hub() {
  return (
    <Shell
      side={{
        title: "📺 Learning Hub",
        lines: ["💡 Status: Learning Hub MVP"],
        note: "Simplifying finance for every Indian.",
        listTitle: "Future Integrations",
        items: [
          "🔗 YouTube Data API v3",
          "☁️ Google Cloud Vertex AI",
          "🤖 Personalized AI Recommendations",
          "📈 User Progress & Badges Tracking",
        ],
      }}
    >
      <Hero title="📺 Learning Hub">
        <p className="text-xl text-gold">Learn Finance Visually with 40AKB</p>
        <p>
          Welcome to the official 40AKB Learning Hub. Learn Banking, Stock
          Market, Personal Finance, Government Schemes, and Business Finance
          through simple, beginner-friendly educational videos.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn" href="#categories">
            Explore Topics
          </a>
          <a className="ghost" href={YT} target="_blank" rel="noreferrer">
            Visit YouTube Channel
          </a>
        </div>
      </Hero>
      <Section title="🌟 Why Learn with 40AKB?">
        <Cards cols={4} items={d.why_data} />
      </Section>
      <Section
        id="categories"
        title="🗂️ Core Financial Pillars"
        note="Browse through our carefully structured pathways designed to take you from beginner to financially confident."
      >
        <Cards
          items={Object.entries(d.categories).map(([k, v]) => [
            k,
            ...v.map((t) => `• ${t}`),
          ])}
        />
      </Section>
      <Section
        title="🗺️ Recommended Roadmap"
        note="Follow this structured milestone timeline to progressively elevate your financial intelligence."
      >
        <Steps items={d.steps} />
      </Section>
      <Section title="🎥 Primary Media Resource">
        <div className="panel">
          <h4 className="text-gold">Official 40AKB Learning Hub</h4>
          <p className="mt-2">
            Watch beginner-friendly financial education videos designed strictly
            to match modern Indian market scenarios.
          </p>
          <p className="mb-5 mt-1 text-sm text-white/50">
            Channel Handle: <b className="text-white">@akashlearninghub-m7n</b>
          </p>
          <a className="btn" href={YT} target="_blank" rel="noreferrer">
            Visit Official YouTube Channel
          </a>
        </div>
      </Section>
      <Section title="🏷️ What You Will Learn">
        <Pills items={d.pill_items} />
      </Section>
      <div className="panel">
        <h4 className="mb-2 text-gold">Financial Education for Every Indian</h4>
        <p className="text-white/80">
          40AKB believes financial education should be simple, trustworthy,
          multilingual, and accessible. Our mission is to help students,
          farmers, professionals, entrepreneurs, and families make informed
          financial decisions through AI-powered learning modules and curated
          educational videos.
        </p>
      </div>
      <Section title="🚀 Upcoming Learning Innovations">
        <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {d.future_feats.map(([title, description]) => (
            <article key={title} className="card flex flex-col">
              <div className="mb-3 flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-gold/20 bg-gold/10">
                  <ThemeIcon icon={iconFor(title)} size={18} />
                </span>
                <h4 className="pt-1 text-gold">{title}</h4>
              </div>
              <p className="text-sm leading-relaxed text-white/65">
                {description}
              </p>
              <div className="mt-auto pt-5">
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center rounded-full border border-gold/40 bg-gold/15 px-4 py-2 text-sm font-semibold text-gold shadow-sm shadow-gold/10"
                >
                  Coming Soon
                </button>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
