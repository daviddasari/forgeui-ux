"use client";

import Link from "next/link";
import type { Topic } from "@/lib/data";

interface TopicChipProps {
  topic: Topic | "All";
  active?: boolean;
}

export function TopicChip({ topic, active = false }: TopicChipProps) {
  const href = topic === "All" ? "/discover" : `/discover?topic=${topic}`;

  return (
    <Link
      href={href}
      className={`whitespace-nowrap px-4 py-2 rounded-full border text-[13.5px] font-medium transition-all ${
        active
          ? "bg-ink border-ink text-paper"
          : "bg-paper border-line text-ink-soft hover:border-ink hover:text-ink"
      }`}
    >
      {topic}
    </Link>
  );
}
