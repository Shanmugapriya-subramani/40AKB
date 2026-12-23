"use client";
import { useState, type FormEvent } from "react";
import Markdown from "react-markdown";
import { Shell, Section, Cards, Pills, Hero, stripEmoji } from "@/components/ui";
import data from "@/lib/content.json";
const d = data.ai;
const LANGS: Record<string, string> = {
  English: "en-IN",
  Hindi: "hi-IN",
  Bengali: "bn-IN",
};
type Msg = {
  role: "user" | "ai";
  text: string;
  requested?: string;
  detected?: string;
};
const ROWS = [
  ["Backend", "Google Cloud Run"],
  ["User Auth", "Supabase (Future)"],
  ["Gateway", "FastAPI"],
  ["LLM Engine", "Cloud Run AI service"],
  ["LLM Orchestrator", "Backend managed"],
  ["Vector DB", "Backend configuration unverified"],
];

export default function Assistant() {
  const [chat, setChat] = useState<Msg[]>([
    {
      role: "ai",
      text: "Welcome to 40AKB! I'm your AI Financial Assistant. Ask me anything about banking, stock markets, personal finance, loans, insurance, taxes, or government schemes. I'll explain everything in simple language.",
    },
  ]);
  const [input, setInput] = useState(""),
    [lang, setLang] = useState("Auto"),
    [spoken, setSpoken] = useState("English");
  const [consent, setConsent] = useState(false),
    [busy, setBusy] = useState(false),
    [live, setLive] = useState(false),
    [note, setNote] = useState("");

  async function send(e: FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;
    setChat((c) => [...c, { role: "user", text: q }]);
    setInput("");
    setBusy(true);
    try {
      const r = await (
        await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, language: lang }),
        })
      ).json();
      if (r.ok) setLive(true);
      setChat((c) => [
        ...c,
        {
          role: "ai",
          text: r.answer,
          requested: r.requested,
          detected: r.detected,
        },
      ]);
    } catch {
      setChat((c) => [
        ...c,
        {
          role: "ai",
          text: "Unable to reach the AI server. Please try again later.",
        },
      ]);
    }
    setBusy(false);
  }
  function speak() {
    const w = window as any,
      SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    const fail = () =>
      setNote(
        "Transcription unavailable. Please try again or type your question.",
      );
    if (!SR) return fail();
    const rec = new SR();
    rec.lang = LANGS[spoken];
    rec.onresult = (ev: any) => {
      setInput(ev.results[0][0].transcript);
      setNote("Review your question below before sending.");
    };
    rec.onerror = fail;
    rec.start();
    setNote("Listening…");
  }

  return (
    <Shell
      side={{
        title: "🤖 AI Assistant Panel",
        lines: [
          `💡 Status: ${live ? "API responded in this session" : "Backend configured; awaiting successful request"}`,
        ],
        note: "Designed for absolute financial clarity.",
        listTitle: "System Architecture Overview",
        items: ROWS.map(([k, v]) => `${k}: ${v}`),
      }}
    >
      <Hero title="🤖 AI Financial Assistant">
        <p>
          Ask questions about banking, investments, loans, insurance, taxes, and
          government schemes in simple language.
        </p>
      </Hero>
      <div className="panel">
        <h4 className="mb-2 text-gold">Connected Assistant</h4>
        <p>
          <b>40AKB AI Assistant</b> helps users understand financial concepts in
          simple, jargon-free language. This interface is connected to our
          FastAPI backend configured for Google Cloud Run with multilingual
          response instructions.
        </p>
      </div>
      <Section
        title="💡 Quick Starters"
        note="Click any sample card below to auto-populate the AI input field and start learning instantly:"
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {d.quick_questions.map(([c, q]) => (
            <button
              key={q}
              className="card cursor-pointer text-left"
              onClick={() => {
                setInput(q);
                document.getElementById("q")?.focus();
              }}
            >
              <span className="text-sm text-gold">{stripEmoji(c)}</span>
              <span className="mt-1 block">{q}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section title="💬 Interactive Chat Studio">
        <div className="panel space-y-4">
          <label className="block text-sm">
            Answer language
            <select
              className="field mt-1"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="Auto">Auto (same as question)</option>
              {Object.keys(LANGS).map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <p className="text-xs text-white/50">
            Ask in English, हिंदी or বাংলা. Auto mode detects the question
            language; select a language to override it. For voice input, select
            the spoken language.
          </p>
          <div
            aria-live="polite"
            className="max-h-[32rem] space-y-3 overflow-y-auto"
          >
            {chat.map((m, i) => (
              <div
                key={i}
                className={`w-fit max-w-[85%] animate-rise rounded-2xl border p-4 ${m.role === "user" ? "ml-auto border-gold/30 bg-gold/15" : "border-white/10 bg-ink"}`}
              >
                <b className="text-glow">
                  {m.role === "user" ? "You" : "40AKB AI Expert"}
                </b>
                {m.requested && (
                  <p className="text-xs text-white/50">
                    Requested answer language: {m.requested}
                  </p>
                )}
                {m.detected && (
                  <p className="text-xs text-white/50">
                    Backend detected: {m.detected}
                  </p>
                )}
                {m.role === "user" ? (
                  <p>{m.text}</p>
                ) : (
                  <Markdown>{m.text}</Markdown>
                )}
              </div>
            ))}
            {busy && (
              <p className="animate-pulse text-gold">
                40AKB AI is preparing your answer…
              </p>
            )}
          </div>
          <details className="rounded-xl border border-gold/15 p-4">
            <summary className="cursor-pointer">Speak your question</summary>
            <div className="mt-3 space-y-3 text-sm">
              <label className="block">
                Spoken language
                <select
                  className="field mt-1"
                  value={spoken}
                  onChange={(e) => setSpoken(e.target.value)}
                >
                  {Object.keys(LANGS).map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </label>
              <label className="flex gap-2">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                Allow Google speech transcription. Do not record sensitive
                information.
              </label>
              <button className="ghost" disabled={!consent} onClick={speak}>
                Record your question
              </button>
              <p role="status">{note}</p>
            </div>
          </details>
          <form onSubmit={send} className="flex flex-wrap gap-3">
            <input
              id="q"
              aria-label="Your question"
              placeholder="Your question"
              className="field min-w-48 flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn" disabled={busy || !input.trim()}>
              Ask AI
            </button>
          </form>
        </div>
      </Section>
      <Section title="🏷️ Explore More Topics">
        <Pills items={d.suggested_topics} />
      </Section>
      <div className="panel">
        <h4 className="mb-2 text-glow">IMPORTANT EDUCATIONAL DISCLAIMER</h4>
        <p className="text-sm text-white/65">
          40AKB provides financial education for informational and knowledge
          purposes only. It does not constitute personalized investment, legal,
          statutory or tax advice. Always verify crucial financial actions or
          statutory decisions with qualified professional advisors.
        </p>
      </div>
      <Section title="🚀 Future Envisioned AI Suite">
        <Cards
          items={[
            [
              "🎙️ Voice Assistant",
              "Record and transcribe your question before sending.",
              "Voice input available",
            ],
            [
              "📄 Document Parsing",
              "Upload financial sheets, tax forms, or company reports for instant semantic breakdown.",
              "Coming Soon",
            ],
            [
              "🌐 Multi-lingual AI",
              "Access high-quality financial education in your preferred regional dialect dynamically.",
              "English · Hindi · Bengali",
            ],
          ]}
        />
      </Section>
    </Shell>
  );
}
