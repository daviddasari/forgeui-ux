"use client";

import { useState, useRef, useEffect } from "react";
import { usePlayer } from "@/context/PlayerContext";
import { Episode, formatDuration } from "@/lib/data";
import { Send, Sparkles, Clock, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamps?: number[];
}

interface AICompanionProps {
  episode: Episode;
}

export function AICompanion({ episode }: AICompanionProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { seek, play, currentEpisode } = usePlayer();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleTimestampClick = (time: number) => {
    if (!currentEpisode || currentEpisode.id !== episode.id) play(episode);
    setTimeout(() => seek(time), 100);
  };

  const findBestAnswer = (question: string): { answer: string; timestamps: number[] } => {
    const q = question.toLowerCase();
    for (const qa of episode.qa) {
      const keywords = qa.q.toLowerCase().split(" ").filter((w) => w.length > 3);
      const matchCount = keywords.filter((kw) => q.includes(kw)).length;
      if (matchCount >= 2 || q.includes(qa.q.toLowerCase().slice(0, 20))) {
        const timeMatches = qa.a.match(/\[(\d{2}:\d{2})\]/g) || [];
        const timestamps = timeMatches.map((t) => {
          const [m, s] = t.replace(/[\[\]]/g, "").split(":").map(Number);
          return m * 60 + s;
        });
        return { answer: qa.a, timestamps };
      }
    }
    const relatedMoment = episode.keyMoments[Math.floor(Math.random() * episode.keyMoments.length)];
    return {
      answer: `Based on the transcript, ${episode.guest} discusses related topics around the ${formatDuration(relatedMoment.time)} mark when talking about "${relatedMoment.label}". I'd recommend listening to that section for context.`,
      timestamps: [relatedMoment.time],
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsStreaming(true);

    const { answer, timestamps } = findBestAnswer(userMessage);
    let current = "";
    const words = answer.split(" ");
    for (let i = 0; i < words.length; i++) {
      current += (i > 0 ? " " : "") + words[i];
      const snapshot = current;
      await new Promise((r) => setTimeout(r, 30 + Math.random() * 40));
      setMessages((prev) => {
        const updated = [...prev];
        const lastMsg = updated[updated.length - 1];
        if (lastMsg?.role === "assistant") {
          updated[updated.length - 1] = { ...lastMsg, content: snapshot, timestamps };
        } else {
          updated.push({ role: "assistant", content: snapshot, timestamps });
        }
        return updated;
      });
    }
    setIsStreaming(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-line">
        <div className="w-8 h-8 rounded-lg bg-indigo flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-heading font-medium">Ask this episode</h3>
          <p className="text-[11px] text-ink-soft font-mono uppercase tracking-wider">AI-powered · transcript-grounded</p>
        </div>
      </div>

      {/* Key Moments */}
      <div className="p-4 border-b border-line">
        <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-soft mb-2.5 flex items-center gap-1.5">
          <Clock className="w-3 h-3" /> Key Moments
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {episode.keyMoments.map((km) => (
            <button
              key={km.time}
              className="px-2.5 py-1 rounded-full border border-line text-[11px] text-ink-soft hover:border-indigo hover:text-indigo transition-colors cursor-pointer font-mono"
              onClick={() => handleTimestampClick(km.time)}
            >
              {formatDuration(km.time)} — {km.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0" aria-live="polite" aria-label="AI conversation">
        {messages.length === 0 && (
          <div className="text-center py-8 text-ink-soft">
            <Bot className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Ask anything about this episode</p>
            <p className="text-[11px] mt-1 opacity-60 font-mono">e.g. &quot;What skills are recommended?&quot;</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-indigo flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-ink text-paper rounded-br-md"
                  : "bg-tape text-ink rounded-bl-md"
              }`}
            >
              {msg.content}
              {msg.role === "assistant" && msg.timestamps && msg.timestamps.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {msg.timestamps.map((t) => (
                    <button
                      key={t}
                      className="px-2 py-0.5 rounded-full border border-line text-[10px] font-mono hover:border-indigo hover:text-indigo transition-colors cursor-pointer"
                      onClick={() => handleTimestampClick(t)}
                    >
                      ▶ {formatDuration(t)}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-full bg-tape flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5 text-ink-soft" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="h-px bg-line" />

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this episode..."
          className="flex-1 bg-tape rounded-full px-4 py-2 text-sm outline-none border border-line focus:border-indigo transition-colors"
          disabled={isStreaming}
          aria-label="Ask a question about this episode"
        />
        <button
          type="submit"
          className="w-9 h-9 rounded-full bg-ink text-paper flex items-center justify-center flex-shrink-0 disabled:opacity-40 hover:bg-indigo transition-colors cursor-pointer"
          disabled={!input.trim() || isStreaming}
          aria-label="Send question"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
