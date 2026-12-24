"use client";
import Link from "next/link";
import { Shell, Section, Cards, Hero } from "@/components/ui";
import { Footer } from "@/components/footer";

export default function AIVA() {
  return (
    <Shell
      side={{ title: "🎬 AIVA", lines: ["AI-powered animated video learning"] }}
      footer={<Footer line="40AKB AIVA - AI-powered animated video learning." />}
    >
      <Hero title="40AKB AIVA">
        <p className="text-xl text-gold">AI-Powered Animated Video Learning</p>
        <p>Transform topics and written content into visual, engaging educational video lessons of 2–5 minutes.</p>
        <a className="btn" href="https://prototype-mvp-video-lession-npiznh7sqdotrafqdgwrvz.streamlit.app/" target="_blank" rel="noreferrer">
          Launch AIVA
        </a>
      </Hero>
      <Section title="🎬 What AIVA Offers">
        <Cards items={[
          ["Short Visual Lessons", "Animated explanations, diagrams and real-life examples."],
          ["Regional Language Options", "English, Hindi and Bengali language options for accessible learning."],
          ["Content Enrichment", "Visualizes supplied material while preserving its core meaning."],
          ["Complex Topic Simplification", "Designed to make difficult concepts easier to understand."],
        ]} />
      </Section>
      <Section title="📌 MVP Guidance">
        <div className="panel">
          <p className="text-white/75">AIVA is an MVP. Output quality, generation speed and language coverage depend on the live application and may change as the product develops.</p>
          <Link className="btn mt-5" href="/learning-hub">Explore the Learning Hub</Link>
        </div>
      </Section>
    </Shell>
  );
}
