"use client";

import { TOPICS, FORMATS, type Topic, type Format } from "@/lib/data";
import { X } from "lucide-react";

interface FilterSidebarProps {
  selectedTopics: Topic[];
  selectedFormats: Format[];
  durationRange: string;
  sort: string;
  onTopicToggle: (t: Topic) => void;
  onFormatToggle: (f: Format) => void;
  onDurationChange: (d: string) => void;
  onSortChange: (s: string) => void;
  onClear: () => void;
}

const DURATIONS = [
  { value: "", label: "All" },
  { value: "short", label: "< 15 min" },
  { value: "medium", label: "15–30 min" },
  { value: "long", label: "30+ min" },
];

function FilterBadge({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-all cursor-pointer ${
        active
          ? "bg-ink border-ink text-paper"
          : "bg-paper border-line text-ink-soft hover:border-ink hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}

export function FilterSidebar({
  selectedTopics,
  selectedFormats,
  durationRange,
  sort,
  onTopicToggle,
  onFormatToggle,
  onDurationChange,
  onSortChange,
  onClear,
}: FilterSidebarProps) {
  const hasFilters =
    selectedTopics.length > 0 || selectedFormats.length > 0 || durationRange !== "" || sort !== "newest";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-medium text-sm">Filters</h2>
        {hasFilters && (
          <button
            onClick={onClear}
            className="text-xs text-ink-soft hover:text-ink flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      <div className="h-px bg-line" />

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-3">Topic</h3>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <FilterBadge key={t} label={t} active={selectedTopics.includes(t)} onClick={() => onTopicToggle(t)} />
          ))}
        </div>
      </div>

      <div className="h-px bg-line" />

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-3">Format</h3>
        <div className="flex flex-wrap gap-2">
          {FORMATS.map((f) => (
            <FilterBadge key={f} label={f} active={selectedFormats.includes(f)} onClick={() => onFormatToggle(f)} />
          ))}
        </div>
      </div>

      <div className="h-px bg-line" />

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-3">Duration</h3>
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <FilterBadge key={d.value} label={d.label} active={durationRange === d.value} onClick={() => onDurationChange(d.value)} />
          ))}
        </div>
      </div>

      <div className="h-px bg-line" />

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-3">Sort By</h3>
        <div className="flex flex-wrap gap-2">
          {["newest", "popular"].map((s) => (
            <FilterBadge key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} active={sort === s} onClick={() => onSortChange(s)} />
          ))}
        </div>
      </div>
    </div>
  );
}
