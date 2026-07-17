"use client";

import { episodes, TOPICS, formatDuration } from "@/lib/data";
import { EpisodeCard } from "@/components/EpisodeCard";
import { TopicChip } from "@/components/TopicChip";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { Waveform } from "@/components/Navbar";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";

export default function HomePage() {
  const { history, play } = usePlayer();
  const continueListening = episodes.filter((ep) => history.includes(ep.id));
  const trending = [...episodes].sort((a, b) => b.plays - a.plays).slice(0, 3);
  const recent = episodes.slice(3);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="border-b border-line">
        <div className="max-w-[1180px] mx-auto px-8 py-[88px] pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-14 items-end">
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-wider text-amber mb-5">
                <span className="w-[7px] h-[7px] rounded-full bg-amber animate-pulse-dot" />
                ON AIR — NEW EPISODE THURSDAYS
              </div>

              <h1 className="font-heading font-medium text-[clamp(40px,5.4vw,66px)] leading-[1.03] tracking-tight m-0 mb-5">
                Career insight,<br />
                <em className="italic text-indigo">straight from the source.</em>
              </h1>

              <p className="text-[17px] leading-relaxed text-ink-soft max-w-[46ch] mb-8">
                Talkiepedia sits down with engineers, founders, and hiring leads from Microsoft,
                Deloitte, Collins Aerospace, and beyond — unscripted conversations for anyone
                building a career, not just watching one.
              </p>

              <div className="flex gap-3.5 flex-wrap">
                <Link
                  href="/discover"
                  className="inline-flex items-center gap-2 px-[22px] py-[13px] rounded-full text-[14.5px] font-semibold bg-ink text-paper border border-transparent hover:bg-indigo transition-colors"
                >
                  Browse episodes →
                </Link>
                <Link
                  href="/discover?sort=popular"
                  className="inline-flex items-center gap-2 px-[22px] py-[13px] rounded-full text-[14.5px] font-semibold bg-transparent text-ink border border-line hover:border-ink transition-colors"
                >
                  Meet the guests
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="lg:border-l lg:border-line lg:pl-9 flex lg:flex-col gap-6 lg:gap-0">
              {[
                { num: "20+", label: "Episodes recorded" },
                { num: "7", label: "Companies represented" },
                { num: "1,000+", label: "Listeners this quarter" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`lg:py-[18px] ${i < 2 ? "lg:border-b lg:border-line" : ""} ${i === 0 ? "lg:pt-0" : ""}`}
                >
                  <div className="font-heading text-[34px] font-medium">{stat.num}</div>
                  <div className="text-[12.5px] uppercase tracking-wider text-ink-soft mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TOPIC RAIL ============ */}
      <div className="border-b border-line">
        <div className="max-w-[1180px] mx-auto px-8 py-[26px] flex items-center gap-3.5 overflow-x-auto scrollbar-hide">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-soft whitespace-nowrap mr-1.5">
            Filter by topic
          </span>
          <TopicChip topic="All" active />
          {TOPICS.map((t) => (
            <TopicChip key={t} topic={t} />
          ))}
        </div>
      </div>

      {/* ============ CONTINUE LISTENING ============ */}
      {continueListening.length > 0 && (
        <section className="max-w-[1180px] mx-auto px-8 py-16 border-b border-line">
          <div className="flex items-end justify-between mb-8 gap-6">
            <div>
              <span className="font-mono text-[12.5px] text-amber block mb-2">CONTINUE LISTENING</span>
              <h2 className="font-heading text-[28px] font-medium m-0">Pick up where you left off</h2>
            </div>
          </div>
          <div className="flex gap-[22px] overflow-x-auto scrollbar-hide pb-2">
            {continueListening.map((ep) => (
              <div key={ep.id} className="min-w-[300px] max-w-[340px] flex-shrink-0">
                <EpisodeCard episode={ep} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============ TRENDING ============ */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-8">
          <div className="flex items-end justify-between mb-8 gap-6">
            <div>
              <span className="font-mono text-[12.5px] text-amber block mb-2">01 — TRENDING NOW</span>
              <h2 className="font-heading text-[28px] font-medium m-0">Most listened this month</h2>
              <p className="text-ink-soft text-[14.5px] mt-1.5">Ranked by completed plays, not just clicks.</p>
            </div>
            <Link href="/discover?sort=popular" className="text-[13.5px] font-semibold text-indigo whitespace-nowrap hover:underline pb-1.5">
              View all episodes →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {trending.map((ep) => (
              <EpisodeCard key={ep.id} episode={ep} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED TRANSCRIPT-STYLE STRIP ============ */}
      <section className="border-t border-b border-line py-14">
        <div className="max-w-[1180px] mx-auto px-8">
          <div className="mb-2">
            <span className="font-mono text-[12.5px] text-amber block mb-2">02 — CONTINUE THE CONVERSATION</span>
            <h2 className="font-heading text-[28px] font-medium m-0">Recently published</h2>
          </div>

          {recent.map((ep, i) => (
            <div
              key={ep.id}
              className={`grid grid-cols-[auto_1fr_auto] items-center gap-7 py-5 ${
                i < recent.length - 1 ? "border-b border-line" : ""
              } group cursor-pointer`}
              onClick={() => play(ep)}
              role="button"
              tabIndex={0}
              aria-label={`Play ${ep.title}`}
              onKeyDown={(e) => { if (e.key === "Enter") play(ep); }}
            >
              <span className="font-mono text-[12.5px] text-ink-soft min-w-[64px]">
                {formatDuration(0)}
              </span>
              <div>
                <h4 className="font-heading text-[20px] font-medium m-0 mb-1 group-hover:text-indigo transition-colors">
                  {ep.title}
                </h4>
                <p className="text-[13px] text-ink-soft m-0">
                  {ep.guest} · {ep.company} · {new Date(ep.publishedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </p>
              </div>
              <span className="w-[38px] h-[38px] rounded-full border border-line flex items-center justify-center text-ink group-hover:bg-ink group-hover:border-ink group-hover:text-paper transition-all hidden sm:flex">
                ▶
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PARTNERS ============ */}
      <PartnerMarquee />

      {/* ============ NEWSLETTER CTA ============ */}
      <section className="bg-ink text-paper py-16">
        <div className="max-w-[1180px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <h2 className="font-heading text-[30px] font-medium m-0 mb-2.5">
              Get the next episode before it airs.
            </h2>
            <p className="text-[#B8B6AD] text-[14.5px] max-w-[42ch] m-0">
              One email a week. New conversations, guest picks, and nothing else.
            </p>
          </div>
          <form className="flex gap-2.5" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email-cta" className="sr-only">Email address</label>
            <input
              id="email-cta"
              type="email"
              placeholder="you@email.com"
              className="flex-1 px-4 py-[13px] rounded-full border border-[#3A3A3A] bg-[#232323] text-white text-sm placeholder:text-[#8A8A85] outline-none focus:border-amber"
              required
            />
            <button
              type="submit"
              className="px-[22px] py-[13px] rounded-full text-[14.5px] font-semibold bg-amber text-ink border border-transparent hover:bg-[#c97c22] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="py-14">
        <div className="max-w-[1180px] mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-9 border-b border-line">
            <div>
              <Link href="/" className="flex items-center gap-2 text-xl font-semibold mb-2.5">
                <Waveform />
                Talkiepedia
              </Link>
              <p className="text-[13.5px] text-ink-soft max-w-[32ch] mt-3.5">
                A Forge Alumnus initiative bridging students and the working world, one conversation at a time.
              </p>
            </div>
            {[
              { title: "Explore", links: [{ label: "Discover", href: "/discover" }, { label: "Topics", href: "/discover?view=topics" }, { label: "Mentors", href: "/discover?sort=popular" }] },
              { title: "Company", links: [{ label: "About Us", href: "/discover" }, { label: "Team", href: "/discover" }, { label: "Contact", href: "/discover" }] },
              { title: "Follow", links: [{ label: "YouTube", href: "https://www.youtube.com/@Talkiepedia" }, { label: "Instagram", href: "https://www.instagram.com/talkiepedia/" }, { label: "LinkedIn", href: "/discover" }] },
            ].map((col) => (
              <div key={col.title}>
                <h5 className="text-[12.5px] uppercase tracking-wider text-ink-soft mb-4 m-0 font-medium">
                  {col.title}
                </h5>
                <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-ink-soft hover:text-ink transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm text-ink-soft hover:text-ink transition-colors">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-6 text-[13px] text-ink-soft">
            <span>© 2026 Forge Alumnus Services Pvt. Ltd.</span>
            <span>Hitech City, Hyderabad</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
