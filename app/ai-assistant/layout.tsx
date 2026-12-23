import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Financial Assistant",
};

export default function AssistantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
