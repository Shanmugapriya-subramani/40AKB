import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About 40AKB",
  description:
    "Learn about 40AKB Private Limited, our IT & AI, EdTech and FinTech business scope, leadership and roadmap.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
