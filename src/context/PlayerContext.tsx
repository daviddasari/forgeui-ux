"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Episode } from "@/lib/data";

interface PlayerState {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  currentTime: number;
  history: string[];
}

interface PlayerContextType extends PlayerState {
  play: (episode: Episode) => void;
  pause: () => void;
  toggle: () => void;
  seek: (time: number) => void;
  close: () => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentEpisode: null,
    isPlaying: false,
    currentTime: 0,
    history: [],
  });

  useEffect(() => {
    if (state.isPlaying && state.currentEpisode) {
      const interval = setInterval(() => {
        setState((prev) => {
          if (!prev.isPlaying || !prev.currentEpisode) return prev;
          if (prev.currentTime >= prev.currentEpisode.duration) {
            return { ...prev, isPlaying: false };
          }
          return { ...prev, currentTime: prev.currentTime + 1 };
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [state.isPlaying, state.currentEpisode]);

  const play = useCallback((episode: Episode) => {
    setState((prev) => ({
      ...prev,
      currentEpisode: episode,
      isPlaying: true,
      currentTime: prev.currentEpisode?.id === episode.id ? prev.currentTime : 0,
      history: prev.history.includes(episode.id)
        ? prev.history
        : [...prev.history, episode.id],
    }));
  }, []);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: false }));
  }, []);

  const toggle = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const seek = useCallback((time: number) => {
    setState((prev) => ({ ...prev, currentTime: Math.max(0, time) }));
  }, []);

  const close = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentEpisode: null,
      isPlaying: false,
      currentTime: 0,
    }));
  }, []);

  return (
    <PlayerContext.Provider value={{ ...state, play, pause, toggle, seek, close }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
