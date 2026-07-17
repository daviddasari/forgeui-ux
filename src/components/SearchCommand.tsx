"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { episodes } from "@/lib/data";
import { Headphones, Search } from "lucide-react";

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handler = () => setOpen(true);
    document.addEventListener("open-search", handler);
    return () => document.removeEventListener("open-search", handler);
  }, []);

  const filtered = query.length > 0
    ? episodes.filter(
        (ep) =>
          ep.title.toLowerCase().includes(query.toLowerCase()) ||
          ep.guest.toLowerCase().includes(query.toLowerCase()) ||
          ep.company.toLowerCase().includes(query.toLowerCase()) ||
          ep.topic.toLowerCase().includes(query.toLowerCase())
      )
    : episodes;

  const handleSelect = (id: string) => {
    setOpen(false);
    setQuery("");
    router.push(`/episode/${id}`);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput
        placeholder="Search episodes, guests, topics..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          <div className="flex flex-col items-center gap-2 py-6 text-muted-foreground">
            <Search className="w-8 h-8 opacity-50" />
            <p className="text-sm">No episodes found for &quot;{query}&quot;</p>
          </div>
        </CommandEmpty>
        <CommandGroup heading="Episodes">
          {filtered.map((ep) => (
            <CommandItem
              key={ep.id}
              value={`${ep.title} ${ep.guest} ${ep.company}`}
              onSelect={() => handleSelect(ep.id)}
              className="flex items-center gap-3 py-3"
            >
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Headphones className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{ep.title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {ep.guest} · {ep.company} · {ep.topic}
                </p>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
