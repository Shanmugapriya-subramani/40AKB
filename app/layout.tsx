import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "40AKB Private Limited | IT, AI, Education & Finance",
    template: "%s | 40AKB",
  },
  description:
    "40AKB develops intelligent software and AI solutions for education, finance and businesses in English, Hindi and Bengali.",
  openGraph: {
    title: "40AKB Private Limited",
    description:
      "Building intelligence. Transforming possibilities across IT & AI, education and finance.",
    images: [
      {
        url: "/assets/launcher_logo.png",
        alt: "40AKB Private Limited",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "40AKB Private Limited",
    description:
      "IT & AI, EdTech and FinTech solutions for accessible, multilingual learning.",
    images: ["/assets/logo.png"],
  },
  icons: {
    icon: "/assets/40akb-chart-favicon.png",
    shortcut: "/assets/40akb-chart-favicon.png",
    apple: "/assets/40akb-chart-favicon.png",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
