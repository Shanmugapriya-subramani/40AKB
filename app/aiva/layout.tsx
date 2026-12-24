import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AIVA",
  description:
    "40AKB AIVA creates short AI-powered animated video lessons for accessible English, Hindi and Bengali learning.",
};

export default function AIVALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
