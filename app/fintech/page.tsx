"use client";
import Link from "next/link";
import { Shell, Section, Cards, Hero } from "@/components/ui";
import { Footer } from "@/components/footer";

export default function FinTech() {
  return (
    <Shell
      side={{ title: "🏦 FinTech", lines: ["Financial education and responsible credit access"] }}
      footer={<Footer line="40AKB FinTech solutions focused on financial knowledge and inclusion." />}
    >
      <Hero title="FinTech Solutions">
        <p className="text-xl text-gold">Financial knowledge and responsible access</p>
        <p>Financial education and a lending service provider model for responsible access to small-ticket credit.</p>
      </Hero>
      <Section title="🏦 Solutions">
        <Cards items={[
          ["Banking Knowledge", "Accounts, savings, deposits, digital payments and fraud awareness."],
          ["Stock Market Knowledge", "Market fundamentals, risks and investment concepts for education."],
          ["Financial Literacy", "Budgeting, credit awareness and responsible financial decisions."],
          ["Microloans", "LSP service model for students, gig workers, vendors and small businesses, subject to lender eligibility and approval."],
        ]} />
      </Section>
      <Section title="⚠️ Important Notice">
        <div className="panel">
          <p className="text-white/75">Financial education is informational only and is not individualized investment advice. The microloan model does not mean 40AKB is a direct lender or guarantee loan approval. Availability is subject to regulated lender requirements and applicable approvals.</p>
          <Link className="btn mt-5" href="/ai-assistant">Ask the AI Assistant</Link>
        </div>
      </Section>
    </Shell>
  );
}
