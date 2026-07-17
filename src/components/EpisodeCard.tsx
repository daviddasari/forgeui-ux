"use client";

import { Episode, formatTimeShort } from "@/lib/data";
import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause } from "lucide-react";
import Link from "next/link";

const ART_CLASSES = ["art-1", "art-2", "art-3", "art-4", "art-5", "art-6"];

function getArtClass(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return ART_CLASSES[Math.abs(hash) % ART_CLASSES.length];
}

function getWaveBars(id: string): number[] {
  const bars: number[] = [];
  for (let i = 0; i < 6; i++) {
    bars.push(6 + ((id.charCodeAt(i % id.length) * (i + 1)) % 15));
  }
  return bars;
}

interface EpisodeCardProps {
  episode: Episode;
  className?: string;
}

export function EpisodeCard({ episode, className = "" }: EpisodeCardProps) {
  const { currentEpisode, isPlaying, play, pause } = usePlayer();
  const isCurrentlyPlaying = currentEpisode?.id === episode.id && isPlaying;
  const artClass = getArtClass(episode.id);
  const waveBars = getWaveBars(episode.id);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCurrentlyPlaying) pause();
    else play(episode);
  };

  return (
    <div className={`group relative bg-tape border border-line rounded-[14px] overflow-hidden flex flex-col hover:border-ink transition-colors ${className}`}>
      {/* Card Art */}
      <div className={`relative aspect-[16/10] ${artClass} flex items-end p-3.5 overflow-hidden`}>
        <span className="waveform text-white/85" aria-hidden="true">
          {waveBars.map((h, i) => (
            <span key={i} style={{ height: `${h}px` }} />
          ))}
        </span>
        <span className="ml-auto font-mono text-[11.5px] text-white bg-black/35 px-2 py-1 rounded-md">
          {formatTimeShort(episode.duration)}
        </span>

        {/* Play overlay button */}
        <button
          onClick={handlePlayClick}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 z-10 cursor-pointer"
          aria-label={isCurrentlyPlaying ? `Pause ${episode.title}` : `Play ${episode.title}`}
        >
          <div className="w-11 h-11 rounded-full bg-paper text-ink flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            {isCurrentlyPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </div>
        </button>
      </div>

      {/* Card Details Link */}
      <Link href={`/episode/${episode.id}`} className="p-[18px] flex flex-col gap-2.5 flex-1 z-0">
        <span className="font-mono text-[11px] uppercase tracking-wider text-amber">
          {episode.topic}
        </span>
        <h3 className="font-heading font-medium text-[18.5px] leading-snug m-0 group-hover:text-indigo transition-colors">
          {episode.title}
        </h3>
        <div className="mt-auto pt-2 border-t border-line text-[13px] text-ink-soft flex justify-between">
          <span>{episode.guest}</span>
          <span className="font-semibold text-ink">{episode.company}</span>
        </div>
      </Link>
    </div>
  );
}
