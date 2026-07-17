"use client";

import { use, useState } from "react";
import { getEpisodeById, episodes, formatTimeShort } from "@/lib/data";
import { usePlayer } from "@/context/PlayerContext";
import { EpisodeCard } from "@/components/EpisodeCard";
import { AICompanion } from "@/components/AICompanion";
import { Play, Pause, Calendar, Clock, Headphones, Sparkles, ArrowLeft, Video, Music, ExternalLink, MessageSquare, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function EpisodeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const episode = getEpisodeById(id);
  const { currentEpisode, isPlaying, play, pause } = usePlayer();
  const [mediaTab, setMediaTab] = useState<"audio" | "video">("video");
  const [activeContentTab, setActiveContentTab] = useState<"transcript" | "comments">("transcript");

  // Local comments state
  const [comments, setComments] = useState<Array<{ name: string; text: string; time: string }>>([
    { name: "Priya S.", text: "This was incredibly insightful! Loved the practical advice from industry leaders.", time: "2 days ago" },
    { name: "Rahul M.", text: "Great episode. The key moments feature makes it so easy to jump to important sections.", time: "1 week ago" },
    { name: "Sneha K.", text: "Can we get a follow-up episode diving deeper into system architecture?", time: "2 weeks ago" },
  ]);
  const [newComment, setNewComment] = useState("");

  if (!episode) {
    return (
      <div className="max-w-[1180px] mx-auto px-8 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-tape flex items-center justify-center mx-auto mb-6">
          <Headphones className="w-10 h-10 text-ink-soft" />
        </div>
        <h1 className="font-heading text-2xl font-medium mb-3">Episode Not Found</h1>
        <p className="text-ink-soft mb-6">The episode you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/discover" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line text-sm font-medium hover:border-ink transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Discover
        </Link>
      </div>
    );
  }

  const isCurrentlyPlaying = currentEpisode?.id === episode.id && isPlaying;
  const relatedEpisodes = episodes.filter((ep) => episode.relatedIds.includes(ep.id));

  const handlePlay = () => {
    if (isCurrentlyPlaying) pause();
    else play(episode);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments((prev) => [
      { name: "You (Listener)", text: newComment.trim(), time: "Just now" },
      ...prev,
    ]);
    setNewComment("");
  };

  return (
    <div className="max-w-[1180px] mx-auto px-8 py-8 pb-32">
      {/* Top Navigation & YouTube Channel Badge */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <Link href="/discover" className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Discover
        </Link>

        <a
          href={episode.youtubeUrl || "https://www.youtube.com/@Talkiepedia"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors shadow-sm"
        >
          <Video className="w-3.5 h-3.5" /> Watch on YouTube <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Media Player Header Switcher */}
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex gap-2">
              <button
                onClick={() => setMediaTab("video")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  mediaTab === "video"
                    ? "bg-ink text-paper"
                    : "bg-tape text-ink-soft hover:text-ink"
                }`}
              >
                <Video className="w-3.5 h-3.5" /> YouTube Video Embed
              </button>
              <button
                onClick={() => setMediaTab("audio")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  mediaTab === "audio"
                    ? "bg-ink text-paper"
                    : "bg-tape text-ink-soft hover:text-ink"
                }`}
              >
                <Music className="w-3.5 h-3.5" /> Audio & Artwork
              </button>
            </div>

            <span className="font-mono text-xs text-amber uppercase tracking-wider">
              {episode.format}
            </span>
          </div>

          {/* Media View — Video or Audio Artwork */}
          {mediaTab === "video" ? (
            <div className="relative aspect-video rounded-[14px] overflow-hidden bg-black shadow-lg border border-line">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${episode.youtubeEmbedId || "M7lc1UVf-VE"}?autoplay=0`}
                title={episode.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="relative aspect-video rounded-[14px] overflow-hidden art-1 flex items-end p-6">
              <Image
                src={episode.thumbnail}
                alt={episode.title}
                fill
                className="object-cover opacity-30 mix-blend-overlay"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative flex items-end justify-between w-full">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-amber block mb-2">
                    {episode.format} · {episode.topic}
                  </span>
                  <h1 className="font-heading text-2xl sm:text-3xl font-medium text-white leading-tight m-0">
                    {episode.title}
                  </h1>
                </div>
                <button
                  className="w-14 h-14 rounded-full bg-paper text-ink flex items-center justify-center shadow-xl flex-shrink-0 hover:bg-amber transition-colors ml-4"
                  onClick={handlePlay}
                  aria-label={isCurrentlyPlaying ? "Pause" : "Play"}
                >
                  {isCurrentlyPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </button>
              </div>
            </div>
          )}

          {/* Title & Guest Info */}
          <div>
            <h1 className="font-heading text-2xl font-medium text-ink mb-3">{episode.title}</h1>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo text-white flex items-center justify-center font-semibold text-sm">
                {episode.guest.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h2 className="font-medium text-ink m-0">{episode.guest}</h2>
                <p className="text-sm text-ink-soft m-0">{episode.role} at {episode.company}</p>
              </div>
            </div>
          </div>

          {/* Meta Tags */}
          <div className="flex flex-wrap gap-4 text-sm text-ink-soft border-y border-line py-3">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(episode.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {formatTimeShort(episode.duration)}
            </span>
            <span className="flex items-center gap-1.5">
              <Headphones className="w-4 h-4" />
              {episode.plays.toLocaleString()} plays
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-line text-xs font-mono uppercase text-amber">
              {episode.topic}
            </span>
          </div>

          {/* AI Summary */}
          <div className="bg-tape border border-line rounded-[14px] p-5">
            <h3 className="flex items-center gap-2 font-heading font-medium text-sm mb-3">
              <Sparkles className="w-4 h-4 text-indigo" /> AI-Generated Summary
            </h3>
            <ul className="space-y-2.5 m-0 p-0 list-none">
              {episode.aiSummary.map((point, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <span className="w-5 h-5 rounded-full bg-indigo/10 text-indigo flex items-center justify-center flex-shrink-0 text-xs font-medium mt-0.5 font-mono">
                    {i + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Tabs: Transcript vs Comments */}
          <div>
            <div className="flex gap-6 mb-4 border-b border-line">
              <button
                onClick={() => setActiveContentTab("transcript")}
                className={`pb-2.5 text-sm font-medium transition-colors ${
                  activeContentTab === "transcript"
                    ? "text-ink border-b-2 border-amber -mb-px"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Transcript
              </button>
              <button
                onClick={() => setActiveContentTab("comments")}
                className={`pb-2.5 text-sm font-medium transition-colors ${
                  activeContentTab === "comments"
                    ? "text-ink border-b-2 border-amber -mb-px"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Comments ({comments.length})
              </button>
            </div>

            {activeContentTab === "transcript" ? (
              <div className="bg-tape border border-line rounded-[14px] p-5 max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans text-ink-soft m-0">
                  {episode.transcript}
                </pre>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Add comment input */}
                <form onSubmit={handleAddComment} className="flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 px-4 py-2 border border-line rounded-full bg-tape text-sm text-ink placeholder:text-ink-soft outline-none focus:border-indigo"
                  />
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-ink text-paper rounded-full text-xs font-semibold hover:bg-indigo transition-colors disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Post
                  </button>
                </form>

                {/* Comments List */}
                <div className="space-y-3">
                  {comments.map((c, idx) => (
                    <div key={idx} className="bg-tape border border-line rounded-xl p-3.5">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-ink flex items-center gap-1.5">
                          <MessageSquare className="w-3 h-3 text-amber" /> {c.name}
                        </span>
                        <span className="text-[11px] font-mono text-ink-soft">{c.time}</span>
                      </div>
                      <p className="text-sm text-ink-soft m-0 leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column — AI Companion Panel */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 border border-line rounded-[14px] overflow-hidden bg-paper h-[600px] flex flex-col">
            <AICompanion episode={episode} />
          </div>
        </div>
      </div>

      {/* Related Episodes */}
      {relatedEpisodes.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="font-mono text-[12.5px] text-amber block mb-2">RELATED</span>
              <h2 className="font-heading text-[28px] font-medium m-0">You might also like</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {relatedEpisodes.map((ep) => (
              <EpisodeCard key={ep.id} episode={ep} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
