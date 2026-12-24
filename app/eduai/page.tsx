"use client";
import Link from "next/link";
import { Shell, Section, Cards, Hero } from "@/components/ui";
import { Footer } from "@/components/footer";

export default function EduAI() {
  return (
    <Shell
      side={{ title: "🎓 EduAI", lines: ["AI-integrated board and competitive exam learning"] }}
      footer={<Footer line="40AKB EduAI - multilingual, AI-integrated academic learning." />}
    >
      <Hero title="40AKB EduAI">
        <p className="text-xl text-gold">Board & Competitive Examination Intelligence</p>
        <p>AI-integrated academic preparation with personalized study materials, intelligent assessments and multilingual teaching support.</p>
        <a className="btn" href="https://ai-integrated-board-preparation-kyyzvatdykkhbcvzu6vg9y.streamlit.app/" target="_blank" rel="noreferrer">
          Launch EduAI
        </a>
      </Hero>
      <Section title="🎓 What EduAI Offers">
        <Cards items={[
          ["Board Examination Preparation", "Board-oriented study materials, assessments and AI teaching support."],
          ["Competency-Based Learning", "NCF 2023 teaching principles and personalized learning resources."],
          ["Automated Assessments", "Intelligent question papers and tailored study support."],
          ["Multilingual Support", "Teaching and learning assistance across English, Hindi and Bengali."],
        ]} />
      </Section>
      <Section title="🗺️ Current Scope & Roadmap">
        <div className="panel">
          <p className="text-white/75">The linked MVP currently focuses on CBSE-oriented board preparation. Broader board coverage, JEE Main, NEET, NDA and official examination-pattern alignment remain roadmap items unless explicitly verified and implemented in the live application.</p>
          <Link className="btn mt-5" href="/learning-hub">Explore the Learning Hub</Link>
        </div>
      </Section>
    </Shell>
  );
}
