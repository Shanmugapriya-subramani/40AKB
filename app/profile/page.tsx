"use client";
import Image from "next/image";
import { Shell, Section, Cards, Hero, stripEmoji } from "@/components/ui";
import data from "@/lib/content.json";
const d = data.profile;
const INFO = [
  ["Full Name", "Akash Bauri"],
  ["Email", "Coming Soon"],
  ["Phone", "Coming Soon"],
  ["State", "Jharkhand"],
  ["District", "Dhanbad"],
  ["Preferred Language", "English"],
];
const STATUS = [
  ["🟢 Frontend Ready", "Premium UI Complete"],
  ["⏳ Supabase Authentication", "Integration Pending"],
  ["⏳ Google Login", "OAuth Protocol Setup Next"],
  ["🟢 FastAPI Backend", "Cloud Run API previously tested"],
  ["⏳ AI Chat History", "Persisted RAG Logging Next"],
];
const METRICS = [
  ["Financial Lessons", "24", "Demo Account"],
  ["AI Conversations", "0", "Not tracked"],
  ["Videos Watched", "12", "Active Learner"],
  ["Knowledge Score", "92%", "+5% this week"],
];

export default function Profile() {
  return (
    <Shell
      side={{
        title: "👤 Profile Page",
        lines: [
          "💡 Status: MVP deployed • Cloud Run API tested; live connection may vary",
        ],
        note: "Created with ❤️ for a financially literate India.",
        listTitle: "Future Features",
        items: [
          "🔐 Supabase Authentication",
          "🔑 Google Login",
          "🧠 AI Personalization",
          "💬 Chat History",
          "📚 Saved Learning",
        ],
      }}
    >
      <Hero title="👤 My Profile">
        <p className="text-gold">
          Founder profile preview • user login is not yet enabled.
        </p>
      </Hero>
      <div className="panel flex flex-wrap items-center gap-6">
        <Image
          src="/assets/team/akash_bauri.png"
          alt="Akash Bauri"
          width={320}
          height={320}
          className="size-40 rounded-full border-2 border-gold object-cover object-top"
        />
        <div className="space-y-1">
          <h2 className="text-3xl text-gold">Akash Bauri</h2>
          <p className="font-semibold">
            Founder, CEO, CTO & Founding AI Engineer
          </p>
          <p className="text-sm">
            Membership: <b className="text-gold">Founder profile (demo)</b>
          </p>
          <p className="text-sm">
            Status: <b className="text-green-400">MVP stage</b>
          </p>
          <p className="text-sm">
            Backend: <b className="text-orange-400">Cloud Run configured</b>
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h4 className="mb-3 text-gold">Personal Information</h4>
          {INFO.map(([k, v]) => (
            <p
              key={k}
              className="flex justify-between border-b border-white/5 py-2 text-sm"
            >
              <span className="text-white/50">{k}</span>
              {v}
            </p>
          ))}
        </div>
        <div className="card">
          <h4 className="mb-3 text-gold">Account & Integration Status</h4>
          {STATUS.map(([k, v]) => (
            <p key={k} className="py-2 text-sm text-white/70">
              <b className="text-white">{stripEmoji(k)}</b> - {v}
            </p>
          ))}
        </div>
      </div>
      <Section title="📈 Learning Progress">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {METRICS.map(([l, v, n]) => (
            <div key={l} className="card">
              <p className="text-xs uppercase text-white/60">{l}</p>
              <p className="font-display text-3xl font-bold text-glow">{v}</p>
              <p className="text-sm text-green-400">{n}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="🏅 Achievements">
        <Cards cols={4} items={d.achievements} />
      </Section>
      <Section title="⚙️ Settings">
        <div className="card grid gap-4 md:grid-cols-2">
          <label
            title="Backend configured in AI Assistant."
            className="text-sm"
          >
            Preferred Interface Language
            <select
              className="field mt-1 opacity-50 cursor-not-allowed"
              disabled
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Bengali</option>
            </select>
          </label>
          {[
            ["Force High-Contrast Dark Theme (Glassmorphism)", true],
            ["Enable Push & Email Notifications", false],
            ["Enable Personalized AI Recommendations", false],
          ].map(([l, c]) => (
            <label key={String(l)} className="flex gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                className="cursor-not-allowed"
                checked={Boolean(c)}
                disabled
                readOnly
              />
              {l}
            </label>
          ))}
        </div>
      </Section>
      <Section title="🔮 Upcoming Core Engine Enhancements">
        <Cards cols={4} items={d.features.map(([t, x]) => [`✨ ${t}`, x])} />
      </Section>
    </Shell>
  );
}
