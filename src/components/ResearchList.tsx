"use client";

import { useMemo, useState } from "react";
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
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const catOk = active === "全部" || a.category === active;
      if (!catOk) return false;
      if (!normalizedQuery) return true;
      return (
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.summary.toLowerCase().includes(normalizedQuery) ||
        a.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [articles, active, normalizedQuery]);

  return (
    <div>
      {/* Filter & Instant Keyword Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-8 border-b border-[var(--color-rule)]">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="文章专题分类">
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
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(cat)}
                className={`h-10 px-4 text-sm font-medium transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                    : "bg-[var(--color-paper-card)] text-[var(--color-ink-muted)] border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] [@media(hover:hover)]:hover:text-[var(--color-ink)]"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-75 font-mono tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Keyword Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <label htmlFor="research-search" className="sr-only">
            搜索研究文章
          </label>
          <input
            id="research-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文章（如：零师、仓位、止损）"
            className="w-full h-10 pl-3.5 pr-8 text-sm bg-[var(--color-paper-card)] border border-[var(--color-rule)] text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] focus:border-[var(--color-ink)] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清空搜索词"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-xs text-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
            >
              ✕
            </button>
          ) : (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-ink-subtle)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Article Rows or Empty State */}
      {filtered.length === 0 ? (
        <div className="py-14 px-6 bg-[var(--color-paper-card)] border border-[var(--color-rule)] text-center">
          <p className="text-sm text-[var(--color-ink-muted)] mb-4">
            未找到与「{query.trim()}」匹配的研究文章。
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive("全部");
            }}
            className="inline-flex items-center justify-center h-9 px-4 text-xs font-semibold text-[var(--color-ink)] border border-[var(--color-ink)] bg-[var(--color-paper)] cursor-pointer"
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--color-rule)] border-b border-[var(--color-rule)]">
          {filtered.map((article, idx) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-6 transition-colors [@media(hover:hover)]:hover:bg-[var(--color-paper-card)] -mx-4 px-4"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-xs">
                    <span className="text-[var(--color-gold)] font-semibold tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-2 py-0.5 border border-[var(--color-rule)] text-[var(--color-ink-muted)] bg-[var(--color-paper)]">
                      {article.category}
                    </span>
                    {article.date && (
                      <span className="text-[var(--color-ink-subtle)] tabular-nums">
                        {article.date}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[var(--color-ink)] [@media(hover:hover)]:group-hover:text-[var(--color-gold)] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  {article.summary && (
                    <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed max-w-[68ch]">
                      {article.summary}
                    </p>
                  )}
                </div>
                <span className="shrink-0 mt-1 text-xs font-mono text-[var(--color-ink-subtle)] [@media(hover:hover)]:group-hover:text-[var(--color-ink)] transition-colors inline-flex items-center gap-1">
                  <span>公众号原文</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14 4h6m0 0v6m0-6L10 14M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
