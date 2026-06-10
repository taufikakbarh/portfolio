import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taufik Akbar Hidayat — Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer with 10+ years building scalable web apps, CMS platforms, and frontend systems. React, Next.js, TypeScript. Based in Jakarta, open to remote.",
  keywords: [
    "Frontend Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Jakarta",
    "Remote",
  ],
  openGraph: {
    title: "Taufik Akbar Hidayat — Senior Frontend Engineer",
    description:
      "Building scalable frontends that actually last. React, Next.js, TypeScript.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={interTight.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
