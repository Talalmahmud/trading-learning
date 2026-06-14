"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { glossaryTerms } from "@/data/courses";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function GlossaryPage() {
  const [search, setSearch] = useState("");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return glossaryTerms.filter((t) => {
      if (q) return t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
      if (activeLetter) return t.term.toUpperCase().startsWith(activeLetter);
      return true;
    });
  }, [search, activeLetter]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof glossaryTerms> = {};
    for (const term of filtered) {
      const letter = term.term[0].toUpperCase();
      if (!map[letter]) map[letter] = [];
      map[letter].push(term);
    }
    return map;
  }, [filtered]);

  const availableLetters = new Set(
    glossaryTerms.map((t) => t.term[0].toUpperCase())
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Forex Glossary</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          {glossaryTerms.length} essential forex trading terms explained clearly.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search terms or definitions..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setActiveLetter(null); }}
          className="pl-9"
        />
      </div>

      {/* Alphabet filter */}
      {!search && (
        <div className="flex flex-wrap gap-1 mb-8">
          <button
            onClick={() => setActiveLetter(null)}
            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              activeLetter === null
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              disabled={!availableLetters.has(letter)}
              onClick={() => setActiveLetter(letter === activeLetter ? null : letter)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                activeLetter === letter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          No terms found for &ldquo;{search}&rdquo;
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(grouped)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([letter, terms]) => (
              <div key={letter}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                    {letter}
                  </span>
                  <div className="h-px flex-1 bg-border/50" />
                  <Badge variant="secondary" className="text-xs">{terms.length}</Badge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {terms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-lg border border-border/50 bg-muted/10 p-4 hover:bg-muted/20 transition-colors"
                    >
                      <div className="font-semibold text-sm text-foreground mb-1.5">{item.term}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
