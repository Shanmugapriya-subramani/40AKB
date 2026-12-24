import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Hub",
  description:
    "Explore beginner-friendly 40AKB lessons for banking, stock market, personal finance, insurance and government schemes.",
};

export default function LearningHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
