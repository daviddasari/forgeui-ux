"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Discover", href: "/discover" },
  { label: "Topics", href: "/discover?view=topics" },
  { label: "Mentors", href: "/discover?sort=popular" },
  { label: "About", href: "/discover" },
];

function Waveform({ tiny = false }: { tiny?: boolean }) {
  const bars = tiny
    ? [6, 11, 8, 13]
    : [8, 16, 11, 19, 9];
  return (
    <span className={`waveform ${tiny ? "tiny" : ""} text-indigo`} aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} style={{ height: `${h}px` }} />
      ))}
    </span>
  );
}

export { Waveform };

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.dispatchEvent(new CustomEvent("open-search"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 glass-warm border-b border-line">
      <div className="max-w-[1180px] mx-auto px-8 flex items-center justify-between h-[68px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-xl font-semibold">
          <Waveform />
          Talkiepedia
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href ||
              (link.href !== "/" && pathname?.startsWith(link.href.split("?")[0]));
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-[14.5px] font-medium pb-1 transition-colors ${
                  isActive
                    ? "text-ink after:absolute after:left-0 after:right-0 after:bottom-[-6px] after:h-0.5 after:bg-amber"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 border border-line rounded-full bg-tape text-[13px] text-ink-soft cursor-pointer hover:border-ink-soft transition-colors"
            onClick={() => document.dispatchEvent(new CustomEvent("open-search"))}
            aria-label="Search episodes"
          >
            Search episodes
            <kbd className="font-mono text-[11px] bg-paper border border-line rounded px-1.5 py-0.5">
              ⌘K
            </kbd>
          </button>

          <div
            className="w-[34px] h-[34px] rounded-full bg-indigo text-white flex items-center justify-center text-[13px] font-semibold cursor-default"
            title="Profile (coming soon)"
          >
            DK
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="w-5 h-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72 bg-paper">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-1 mt-8">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-ink-soft hover:text-ink hover:bg-tape transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <button
                  className="mt-4 mx-4 flex items-center justify-center gap-2 px-4 py-2.5 border border-line rounded-full text-sm text-ink-soft"
                  onClick={() => {
                    setOpen(false);
                    document.dispatchEvent(new CustomEvent("open-search"));
                  }}
                >
                  Search episodes
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
