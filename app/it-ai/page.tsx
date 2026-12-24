"use client";
import Link from "next/link";
import { Shell, Section, Cards, Hero } from "@/components/ui";
import { Footer } from "@/components/footer";

export default function ITAI() {
  return (
    <Shell
      side={{ title: "💻 IT & AI", lines: ["Software, cloud, AI and automation solutions"] }}
      footer={<Footer line="40AKB IT & AI solutions for businesses and institutions." />}
    >
      <Hero title="IT & AI Solutions">
        <p className="text-xl text-gold">Information Technology & Services</p>
        <p>Intelligent software and automation for businesses and educational institutions.</p>
      </Hero>
      <Section title="🛠️ Solutions">
        <Cards items={[
          ["Custom Software", "Websites, mobile applications, SaaS and enterprise software."],
          ["AI & Automation", "AI agents, chatbots, workflow automation and data analytics."],
          ["Cloud & Integration", "API development, cloud solutions and IT consulting."],
          ["Institutional Technology", "School ERP, learning management and digital classroom solutions."],
        ]} />
      </Section>
      <Section title="🎯 Designed For">
        <div className="panel text-center">
          <p className="mb-5 text-white/75">Businesses, schools, educators, startups and institutions.</p>
          <Link className="btn" href="/ai-assistant">Explore the AI Assistant</Link>
        </div>
      </Section>
    </Shell>
  );
}
