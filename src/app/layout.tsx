import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  preload: false,
});

export const metadata: Metadata = {
  title: "Suyash Agrawal · AI/ML Engineer who ships whole AI products",
  description:
    "Suyash Agrawal is an AI/ML Engineer in Bengaluru who designs, builds and runs production AI products end to end: two live SaaS products built solo, and AI agents in production at Appiness Interactive. Open to full-time roles, contracts and relocation.",
  keywords: [
    "Suyash Agrawal",
    "AI/ML Engineer",
    "AI agents",
    "LLM",
    "Voice AI",
    "Next.js",
    "PostgreSQL",
    "Bengaluru",
    "Portfolio",
  ],
  openGraph: {
    title: "Suyash Agrawal · AI/ML Engineer",
    description: "I ship whole AI products, alone. Two live SaaS products built solo, and AI agents in production.",
    siteName: "Suyash Agrawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suyash Agrawal · AI/ML Engineer",
    description: "I ship whole AI products, alone.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${instrumentSans.variable} ${mono.variable}`}>
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
