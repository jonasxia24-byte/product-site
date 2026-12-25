import type { Metadata } from "next";
import Link from "next/link";
import { researchArticles } from "@/data/research";
import { siteConfig } from "@/data/site";
import ResearchList from "@/components/ResearchList";

export const metadata: Metadata = {
  title: "研究文章档案",
  description: `${siteConfig.author}的原创交易研究目录，涵盖零师专题、缠论实战、交易心理与市场结构拆解。`,
  alternates: {
    canonical: `${siteConfig.url}/research`,
  },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <div className="mx-auto max-w-[1040px] px-6 md:px-10 pt-14 pb-24 md:pt-20 md:pb-28">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-ink-muted)] [@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors mb-8"
        >
          <span aria-hidden="true">←</span>
          <span>返回首页</span>
        </Link>

        <div className="pb-8 mb-8 border-b-2 border-[var(--color-ink)]">
          <p
            lang="en"
            className="font-mono text-xs font-bold text-[var(--color-gold)] tracking-[0.14em] uppercase mb-3"
          >
            RESEARCH ARCHIVE · {researchArticles.length} ARTICLES
          </p>
          <h1 className="font-editorial text-4xl md:text-5xl font-bold text-[var(--color-ink)] leading-tight mb-4">
            研究文章档案
          </h1>
          <p className="text-base text-[var(--color-ink-muted)] leading-relaxed max-w-2xl">
            {siteConfig.author}（{siteConfig.chineseName}）的原创交易研究与复盘长文。支持按专题筛选或输入关键词即时检索，点击标题前往微信公众号阅读全文。
          </p>
        </div>

        <ResearchList articles={researchArticles} />
      </div>
    </div>
  );
}
