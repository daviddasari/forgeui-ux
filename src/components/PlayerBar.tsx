"use client";

import { usePlayer } from "@/context/PlayerContext";
import { formatDuration } from "@/lib/data";
import { Play, Pause, X, SkipBack, SkipForward } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function PlayerBar() {
  const { currentEpisode, isPlaying, currentTime, toggle, seek, close } = usePlayer();

  if (!currentEpisode) return null;

  const progress = currentEpisode.duration > 0 ? (currentTime / currentEpisode.duration) * 100 : 0;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " ") { e.preventDefault(); toggle(); }
    else if (e.key === "ArrowRight") seek(Math.min(currentTime + 10, currentEpisode.duration));
    else if (e.key === "ArrowLeft") seek(Math.max(currentTime - 10, 0));
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-ink text-paper animate-slide-up"
      role="region"
      aria-label="Audio player"
      onKeyDown={handleKeyDown}
    >
      {/* Thin amber progress line */}
      <div className="h-[2px] bg-ink-soft/30">
        <div
          className="h-full bg-amber transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="max-w-[1180px] mx-auto px-8 py-3 flex items-center gap-4">
        {/* Waveform icon */}
        <span className="waveform tiny text-amber hidden sm:flex" aria-hidden="true">
          <span style={{ height: "5px" }} /><span style={{ height: "10px" }} /><span style={{ height: "7px" }} /><span style={{ height: "11px" }} />
        </span>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{currentEpisode.title}</p>
          <p className="text-xs text-paper/60 truncate">
            {currentEpisode.guest} · {currentEpisode.company}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            className="hidden sm:flex w-8 h-8 items-center justify-center text-paper/60 hover:text-paper transition-colors rounded-full"
            onClick={() => seek(Math.max(currentTime - 15, 0))}
            aria-label="Rewind 15 seconds"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            className="w-9 h-9 rounded-full bg-paper text-ink flex items-center justify-center hover:bg-amber transition-colors"
            onClick={toggle}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <button
            className="hidden sm:flex w-8 h-8 items-center justify-center text-paper/60 hover:text-paper transition-colors rounded-full"
            onClick={() => seek(Math.min(currentTime + 15, currentEpisode.duration))}
            aria-label="Forward 15 seconds"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Scrubber */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs">
          <span className="font-mono text-xs text-paper/50 w-10 text-right tabular-nums">
            {formatDuration(currentTime)}
          </span>
          <Slider
            value={[currentTime]}
            max={currentEpisode.duration}
            step={1}
            onValueChange={(v) => seek(Array.isArray(v) ? v[0] : v)}
            className="flex-1"
            aria-label="Seek"
          />
          <span className="font-mono text-xs text-paper/50 w-10 tabular-nums">
            {formatDuration(currentEpisode.duration)}
          </span>
        </div>

        {/* Close */}
        <button
          className="w-8 h-8 flex items-center justify-center text-paper/40 hover:text-paper transition-colors rounded-full"
          onClick={close}
          aria-label="Close player"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
