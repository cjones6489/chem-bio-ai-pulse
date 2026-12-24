import type { Metadata } from "next";
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Chem & Bio AI Pulse",
    template: "%s · Chem & Bio AI Pulse",
  },
  description:
    "Public intelligence dashboard for AI chemistry, biology, and autonomous labs, with an open JSON API and RSS feeds.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${sourceSerif.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="min-h-full bg-paper font-sans text-ink antialiased">
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 sm:px-6">
          <SiteHeader />
          <main className="flex-1 py-8">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
