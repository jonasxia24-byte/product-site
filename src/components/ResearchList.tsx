"use client";

import { useState } from "react";
import {
  articleCategories,
  type ArticleCategory,
  type ResearchArticle,
} from "@/data/research";

export default function ResearchList({
  articles,
}: {
  articles: ResearchArticle[];
}) {
  const [active, setActive] = useState<ArticleCategory | "全部">("全部");

  const filtered =
    active === "全部"
      ? articles
      : articles.filter((a) => a.category === active);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-[var(--color-rule)]">
        {(["全部", ...articleCategories] as const).map((cat) => {
          const isSelected = active === cat;
          const count =
            cat === "全部"
              ? articles.length
              : articles.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`h-9 px-4 text-sm font-medium transition-colors cursor-pointer border ${
                isSelected
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "bg-[var(--color-paper-card)] text-[var(--color-ink-muted)] border-[var(--color-rule)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              }`}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-70 font-mono">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Article Rows */}
      <div className="divide-y divide-[var(--color-rule)] border-b border-[var(--color-rule)]">
        {filtered.map((article, idx) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block py-6 transition-colors hover:bg-[var(--color-paper-card)] -mx-4 px-4"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 mb-2 font-mono text-xs">
                  <span className="text-[var(--color-gold)] font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="px-2 py-0.5 border border-[var(--color-rule)] text-[var(--color-ink-muted)] bg-[var(--color-paper)]">
                    {article.category}
                  </span>
                  {article.date && (
                    <span className="text-[var(--color-ink-subtle)]">
                      {article.date}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-[var(--color-ink)] group-hover:text-[var(--color-gold)] transition-colors leading-snug">
                  {article.title}
                </h2>
                {article.summary && (
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                    {article.summary}
                  </p>
                )}
              </div>
              <span className="shrink-0 mt-1 text-xs font-mono text-[var(--color-ink-subtle)] group-hover:text-[var(--color-ink)] transition-colors inline-flex items-center gap-1">
                阅读
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
