import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FinTech Solutions",
  description:
    "Learn about 40AKB banking, investment, financial literacy and responsible microloan facilitation solutions.",
};

export default function FinTechLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
