"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { filterEpisodes, type Topic, type Format } from "@/lib/data";
import { EpisodeCard } from "@/components/EpisodeCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Search, SlidersHorizontal, SearchX } from "lucide-react";

function DiscoverContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<Format[]>([]);
  const [durationRange, setDurationRange] = useState("");
  const [sort, setSort] = useState("newest");
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const topicParam = searchParams.get("topic");
    if (topicParam && ["AI", "Software", "HR", "Design", "Business"].includes(topicParam)) {
      setSelectedTopics([topicParam as Topic]);
    }
    const sortParam = searchParams.get("sort");
    if (sortParam === "popular") setSort("popular");
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const filteredEpisodes = useMemo(() => {
    return filterEpisodes({
      query: query || undefined,
      topics: selectedTopics.length > 0 ? selectedTopics : undefined,
      formats: selectedFormats.length > 0 ? selectedFormats : undefined,
      durationRange: (durationRange as "short" | "medium" | "long") || undefined,
      sort: sort as "newest" | "popular",
    });
  }, [query, selectedTopics, selectedFormats, durationRange, sort]);

  const handleTopicToggle = (t: Topic) => {
    setSelectedTopics((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
  };
  const handleFormatToggle = (f: Format) => {
    setSelectedFormats((prev) => prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]);
  };
  const handleClear = () => {
    setSelectedTopics([]); setSelectedFormats([]); setDurationRange(""); setSort("newest"); setQuery("");
  };
  const handleSearch = (value: string) => {
    setQuery(value);
    if (!isLoading) { setIsLoading(true); setTimeout(() => setIsLoading(false), 300); }
  };

  const sidebarContent = (
    <FilterSidebar
      selectedTopics={selectedTopics} selectedFormats={selectedFormats}
      durationRange={durationRange} sort={sort}
      onTopicToggle={handleTopicToggle} onFormatToggle={handleFormatToggle}
      onDurationChange={setDurationRange} onSortChange={setSort} onClear={handleClear}
    />
  );

  return (
    <div className="max-w-[1180px] mx-auto px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <span className="font-mono text-[12.5px] text-amber block mb-2">DISCOVER</span>
        <h1 className="font-heading text-[32px] font-medium tracking-tight m-0">All episodes</h1>
        <p className="text-ink-soft text-[14.5px] mt-1.5">
          Explore conversations, interviews, and insights from industry professionals.
        </p>
      </div>

      {/* Search + Mobile Filter */}
      <div className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft" />
          <input
            type="text"
            placeholder="Search by title, guest, company..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-line rounded-full bg-tape text-sm text-ink placeholder:text-ink-soft/60 outline-none focus:border-indigo transition-colors"
            aria-label="Search episodes"
          />
        </div>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger
            render={
              <button className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-line rounded-full text-sm text-ink-soft hover:border-ink transition-colors cursor-pointer" aria-label="Open filters">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            }
          />
          <SheetContent side="left" className="w-80 bg-paper">
            <SheetTitle className="sr-only">Filters</SheetTitle>
            <div className="mt-6">{sidebarContent}</div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div className="sticky top-24">{sidebarContent}</div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[22px]">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filteredEpisodes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-tape flex items-center justify-center mb-4">
                <SearchX className="w-8 h-8 text-ink-soft" />
              </div>
              <h3 className="font-heading font-medium text-lg mb-2">No episodes found</h3>
              <p className="text-sm text-ink-soft max-w-md mb-6">
                We couldn&apos;t find any episodes matching your current filters.
              </p>
              <button onClick={handleClear} className="px-5 py-2 rounded-full border border-line text-sm font-medium hover:border-ink transition-colors cursor-pointer">
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-ink-soft mb-5 font-mono text-xs uppercase tracking-wider">
                {filteredEpisodes.length} episode{filteredEpisodes.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[22px]">
                {filteredEpisodes.map((ep, i) => (
                  <div key={ep.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                    <EpisodeCard episode={ep} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={
      <div className="max-w-[1180px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[22px]">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    }>
      <DiscoverContent />
    </Suspense>
  );
}
