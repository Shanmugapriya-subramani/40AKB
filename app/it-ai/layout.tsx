import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT & AI Solutions",
  description:
    "Explore 40AKB custom software, AI, automation, cloud, integration and institutional technology solutions.",
};

export default function ITAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
