import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quantum4 — We Build Digital Futures",
  description:
    "Quantum4 is a next-generation tech agency building AI agents, mobile apps, websites, and automation that give your business a real competitive edge.",
  authors: [{ name: "Quantum4" }],
  openGraph: {
    title: "Quantum4 — We Build Digital Futures",
    description:
      "AI Agents · Mobile Apps · Websites · Automation. Premium engineering for ambitious businesses.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Quantum4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — preconnect first, then stylesheet */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
