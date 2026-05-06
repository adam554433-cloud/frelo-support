"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { getAllArticles } from "@/data/articles";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return getAllArticles().filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="flex items-center gap-3 bg-white border-2 border-[rgba(185,146,59,0.3)] rounded-full px-5 py-3.5 focus-within:border-[#B9923B] transition-colors shadow-sm">
        <Search className="w-5 h-5 text-[#B9923B] flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for answers..."
          className="flex-1 bg-transparent outline-none text-[#1B0D02] placeholder:text-[rgba(27,13,2,0.4)] font-sans text-base"
        />
        {query && (
          <button onClick={() => setQuery("")} className="text-[rgba(27,13,2,0.4)] hover:text-[#1B0D02] transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[rgba(185,146,59,0.2)] shadow-xl overflow-hidden z-50">
          {results.map((r) => (
            <Link
              key={`${r.category.slug}-${r.slug}`}
              href={`/${r.category.slug}/${r.slug}`}
              onClick={() => setQuery("")}
              className="flex items-start gap-3 px-5 py-3.5 hover:bg-[#FFFAF3] transition-colors border-b border-[rgba(185,146,59,0.1)] last:border-0"
            >
              <span className="text-lg mt-0.5 flex-shrink-0">{r.category.icon}</span>
              <div>
                <div className="font-semibold text-[#1B0D02] text-sm">{r.title}</div>
                <div className="text-xs text-[rgba(27,13,2,0.5)] mt-0.5">{r.category.title}</div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {query.trim().length >= 2 && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[rgba(185,146,59,0.2)] shadow-xl px-5 py-4 text-sm text-[rgba(27,13,2,0.5)] z-50">
          No results for "{query}" — try different keywords or{" "}
          <a href="mailto:support@tryfrelo.com" className="text-[#B9923B] underline">contact us</a>.
        </div>
      )}
    </div>
  );
}
