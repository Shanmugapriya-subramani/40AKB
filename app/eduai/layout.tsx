import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EduAI",
  description:
    "40AKB EduAI provides AI-integrated board and competitive examination learning with personalized study materials.",
};

export default function EduAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
