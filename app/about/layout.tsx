import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About 40AKB",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
