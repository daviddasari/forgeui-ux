import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { Navbar } from "@/components/Navbar";
import { PlayerBar } from "@/components/PlayerBar";
import { SearchCommand } from "@/components/SearchCommand";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Talkiepedia — Voices That Lead",
  description:
    "Career insight, straight from the source. Talkiepedia sits down with engineers, founders, and hiring leads — unscripted conversations for anyone building a career.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${ibmPlexMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <PlayerProvider>
          <Navbar />
          <SearchCommand />
          <main className="flex-1">{children}</main>
          <PlayerBar />
          <Toaster position="bottom-left" />
        </PlayerProvider>
      </body>
    </html>
  );
}
