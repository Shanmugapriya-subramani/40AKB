import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Hub",
};

export default function LearningHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
