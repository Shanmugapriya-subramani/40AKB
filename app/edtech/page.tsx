"use client";
import Link from "next/link";
import { Shell, Section, Cards, Hero } from "@/components/ui";
import { Footer } from "@/components/footer";

export default function EdTech() {
  return (
    <Shell
      side={{ title: "🎓 EdTech", lines: ["Accessible academic and examination preparation"] }}
      footer={<Footer line="40AKB EdTech solutions for accessible education." />}
    >
      <Hero title="EdTech Solutions">
        <p className="text-xl text-gold">Accessible, affordable learning</p>
        <p>Academic and competitive exam preparation made more accessible, affordable and engaging.</p>
      </Hero>
      <Section title="🎓 Solutions">
        <Cards items={[
          ["Board Examinations", "Board-oriented study materials, assessments and AI teaching support."],
          ["Competitive Examinations", "A roadmap for JEE Main, NEET, NDA and broader competitive exam coverage."],
          ["Visual Learning", "Short animated lessons, examples and diagrams with AIVA."],
          ["Smart Classrooms", "Online learning and planned offline smart-board education."],
        ]} />
      </Section>
      <Section title="🚀 Explore Our Products">
        <div className="flex flex-wrap justify-center gap-3">
          <Link className="btn" href="/eduai">40AKB EduAI</Link>
          <Link className="ghost" href="/aiva">40AKB AIVA</Link>
        </div>
      </Section>
    </Shell>
  );
}
