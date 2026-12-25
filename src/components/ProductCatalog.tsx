"use client";

import Link from "next/link";
import { useState } from "react";
import {
  selectionPaths,
  type Product,
} from "@/data/products";

type FilterKey = "全部" | "重点推荐" | "工具包" | "指标与服务";

function ProductCard({ product }: { product: Product }) {
  const isGoldTag =
    product.tag === "已售 100+" ||
    product.tag === "典藏实体书" ||
    product.tag === "Pro 专享";

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col bg-[var(--color-paper-card)] border border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_12px_30px_rgba(22,22,20,0.07)] transition-[border-color,box-shadow,transform] duration-200"
    >
      {/* Clean Thumbnail */}
      <div className="aspect-[16/10] bg-[var(--color-paper)] border-b border-[var(--color-rule-light)] overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            width={640}
            height={400}
            className="w-full h-full object-contain p-3 [@media(hover:hover)]:group-hover:scale-[1.02] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-ink-subtle)] text-xs font-mono">
            NO PREVIEW
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px]">
          <span className="font-mono font-semibold text-[var(--color-ink-subtle)] tracking-wider">
            {product.stageLabel} · {product.category}
          </span>
          {product.tag && (
            <span
              className={`px-2 py-0.5 font-mono font-semibold tracking-wide shrink-0 ${
                isGoldTag
                  ? "bg-[var(--color-gold)] text-[var(--color-paper)]"
                  : "bg-[var(--color-paper)] border border-[var(--color-rule)] text-[var(--color-ink)]"
              }`}
            >
              {product.tag}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[var(--color-ink)] [@media(hover:hover)]:group-hover:text-[var(--color-gold)] transition-colors mb-1.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed mb-3 line-clamp-2">
          {product.subtitle}
        </p>

        {/* Audience Clarity Line */}
        <p className="text-xs text-[var(--color-ink-subtle)] leading-relaxed mb-4 flex-1">
          {product.audience}
        </p>

        {product.highlights && product.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {product.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="text-[11px] px-2 py-0.5 bg-[var(--color-paper)] border border-[var(--color-rule-light)] text-[var(--color-ink-muted)]"
              >
                {h}
              </span>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-[var(--color-rule-light)] flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2 tabular-nums text-[var(--color-ink)]">
              <div className="flex items-baseline gap-0.5">
                <span className="text-xs font-mono text-[var(--color-ink-subtle)]">
                  ¥
                </span>
                <span className="font-mono text-xl font-bold">
                  {product.price}
                </span>
              </div>
              {product.originalPrice && (
                <span className="font-mono text-xs text-[var(--color-ink-subtle)] line-through">
                  ¥{product.originalPrice}
                </span>
              )}
            </div>
            {product.priceNote && (
              <div className="text-[11px] font-medium text-[var(--color-gold)] mt-0.5 leading-tight">
                {product.priceNote}
              </div>
            )}
          </div>
          <span className="text-xs font-mono font-semibold text-[var(--color-ink-muted)] [@media(hover:hover)]:group-hover:text-[var(--color-ink)] transition-colors inline-flex items-center gap-1 shrink-0 pb-0.5">
            <span>查看详情</span>
            <span
              aria-hidden="true"
              className="[@media(hover:hover)]:group-hover:translate-x-0.5 transition-transform"
            >
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProductCatalog({
  products,
  flagship,
}: {
  products: Product[];
  flagship?: Product;
}) {
  const [filter, setFilter] = useState<FilterKey>("全部");

  const nonFlagship = products.filter((p) => p.id !== flagship?.id);

  const matchCategory = (p: Product, key: FilterKey) => {
    if (key === "全部") return true;
    if (key === "重点推荐") return p.category === "重点推荐";
    if (key === "工具包") return p.category === "工具包";
    return p.category === "指标类" || p.category === "其他";
  };

  const displayedProducts =
    filter === "全部"
      ? nonFlagship
      : products.filter((p) => matchCategory(p, filter));

  const filterTabs: { key: FilterKey; label: string; count: number }[] = [
    { key: "全部", label: "全部其他产品", count: nonFlagship.length },
    {
      key: "重点推荐",
      label: "重点推荐",
      count: products.filter((p) => matchCategory(p, "重点推荐")).length,
    },
    {
      key: "工具包",
      label: "图谱与工具包",
      count: products.filter((p) => matchCategory(p, "工具包")).length,
    },
    {
      key: "指标与服务",
      label: "指标与 1V1 咨询",
      count: products.filter((p) => matchCategory(p, "指标与服务")).length,
    },
  ];

  return (
    <div>
      {/* Editorial Quick-Selection Matrix: Zero Decision Paralysis */}
      <div className="mb-12 bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-6 md:p-7">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[var(--color-rule-light)]">
          <div className="flex items-center gap-2.5">
            <span
              lang="en"
              className="font-mono text-[11px] font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase"
            >
              SELECTION GUIDE
            </span>
            <h3 className="text-base font-bold text-[var(--color-ink)]">
              选型速查：按当前阶段对号入座
            </h3>
          </div>
          <span className="text-xs text-[var(--color-ink-subtle)]">
            点击任一路径直达对应方案说明
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {selectionPaths.map((item) => (
            <Link
              key={item.step}
              href={`/product/${item.productId}`}
              className="group flex flex-col justify-between p-4 bg-[var(--color-paper)] border border-[var(--color-rule-light)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-[var(--color-gold)]">
                    PATH {item.step}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[var(--color-ink-subtle)] tabular-nums">
                    {item.priceLabel}
                  </span>
                </div>
                <div className="text-sm font-bold text-[var(--color-ink)] mb-1.5">
                  {item.stage}
                </div>
                <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mb-3">
                  {item.need}
                </p>
              </div>
              <div className="pt-2.5 border-t border-[var(--color-rule-light)] flex items-center justify-between text-xs font-semibold text-[var(--color-ink)] [@media(hover:hover)]:group-hover:text-[var(--color-gold)] transition-colors">
                <span className="truncate">{item.recommendName}</span>
                <span aria-hidden="true" className="shrink-0 ml-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Flagship Spotlight with Editorial Double-Mat Frame */}
      {flagship && (
        <div className="mb-12 p-1.5 border border-[var(--color-gold)]/55 bg-[var(--color-paper-card)] shadow-[0_10px_30px_rgba(22,22,20,0.05)]">
          <div className="border border-[var(--color-rule-light)] p-6 md:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold text-[var(--color-gold)] mb-3">
                  <span
                    lang="en"
                    className="px-2 py-0.5 tracking-[0.1em] bg-[var(--color-gold)] text-[var(--color-paper)]"
                  >
                    FLAGSHIP
                  </span>
                  <span>旗舰主力方案 · {flagship.tag}</span>
                </div>

                <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-3">
                  {flagship.name}
                </h3>
                <p className="text-[15px] text-[var(--color-ink-muted)] leading-relaxed mb-6 max-w-[62ch]">
                  建立「理论学习 + 每日复盘」的完整闭环。包含 2.3GB 零师完整资料库与专属网页版同构笔复盘终端，支持 A 股、ETF、北交所与港股 K 线及 MACD 背驰辅助视图。
                </p>

                {flagship.highlights && (
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                    {flagship.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-[var(--color-ink)] bg-[var(--color-paper)] border border-[var(--color-rule-light)] px-3 py-2.5 leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-[var(--color-gold)] font-bold"
                        >
                          ✓
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center gap-3.5">
                  <div className="flex items-baseline gap-0.5 mr-2 text-[var(--color-ink)] tabular-nums">
                    <span className="font-mono text-sm text-[var(--color-ink-subtle)]">
                      ¥
                    </span>
                    <span className="font-mono text-3xl font-bold">
                      {flagship.price}
                    </span>
                  </div>
                  <Link
                    href={`/product/${flagship.id}`}
                    className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-ink)] [@media(hover:hover)]:hover:bg-[#2a2926] transition-colors"
                  >
                    <span>查看套餐详情</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  {flagship.link && (
                    <a
                      href={flagship.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-11 px-5 text-sm font-semibold text-[var(--color-gold)] border border-[var(--color-gold)] [@media(hover:hover)]:hover:bg-[var(--color-gold)] [@media(hover:hover)]:hover:text-[var(--color-paper)] transition-colors"
                    >
                      <span>已购用户登录终端</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <Link
                  href={`/product/${flagship.id}`}
                  className="block border border-[var(--color-rule)] bg-white overflow-hidden [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
                >
                  <img
                    src={flagship.image}
                    alt={flagship.name}
                    width={720}
                    height={480}
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 mb-7"
        role="tablist"
        aria-label="产品分类筛选"
      >
        {filterTabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
              className={`h-9 px-4 text-xs font-semibold transition-colors cursor-pointer border ${
                active
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]"
                  : "bg-[var(--color-paper-card)] text-[var(--color-ink-muted)] border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] [@media(hover:hover)]:hover:text-[var(--color-ink)]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 font-mono opacity-75 tabular-nums">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Structured Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
