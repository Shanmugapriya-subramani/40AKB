import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EdTech Solutions",
  description:
    "Discover 40AKB educational technology, board and competitive exam support, visual learning and smart classrooms.",
};

export default function EdTechLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
