import Link from "next/link";
import { activeProducts, type Product } from "@/data/products";
import { researchArticles } from "@/data/research";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/Reveal";
import QuantumHeroCanvas from "@/components/QuantumHeroCanvas";
import WechatAction from "@/components/WechatAction";

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col bg-[var(--color-paper-card)] border border-[var(--color-rule)] hover:border-[var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(22,22,20,0.06)] transition-all duration-300"
    >
      {/* Clean Thumbnail */}
      <div className="aspect-[16/10] bg-[var(--color-paper)] border-b border-[var(--color-rule-light)] overflow-hidden">
        {product.image && product.image !== "/products/placeholder.svg" ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-3 group-hover:scale-[1.025] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-ink-subtle)] text-xs font-mono">
            NO PREVIEW
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5 font-mono text-[11px]">
          <span className="text-[var(--color-ink-subtle)] tracking-wider uppercase">
            {product.category || "精选"}
          </span>
          {product.tag && (
            <span
              className={`px-2 py-0.5 font-semibold tracking-wide ${
                product.tag === "已售 100+" || product.tag === "典藏实体书"
                  ? "bg-[var(--color-gold)] text-[var(--color-paper)]"
                  : "bg-[var(--color-paper)] border border-[var(--color-rule)] text-[var(--color-ink)]"
              }`}
            >
              {product.tag}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-[var(--color-ink)] group-hover:text-[var(--color-gold)] transition-colors mb-1.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed mb-5 line-clamp-2 flex-1">
          {product.subtitle}
        </p>

        {product.highlights && product.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {product.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="text-[11px] px-2 py-0.5 bg-[var(--color-paper)] border border-[var(--color-rule-light)] text-[var(--color-ink-muted)] whitespace-nowrap"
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
                <span className="text-xs font-mono text-[var(--color-ink-subtle)]">¥</span>
                <span className="font-mono text-xl font-bold">{product.price}</span>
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
          <span className="text-xs font-mono font-semibold text-[var(--color-ink-muted)] group-hover:text-[var(--color-ink)] transition-colors inline-flex items-center gap-1 shrink-0 pb-0.5">
            查看详情
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const flagship = activeProducts.find((p) => p.featured) ?? activeProducts[0];
  const otherProducts = activeProducts.filter((p) => p.id !== flagship?.id);

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      {/* ============================================================
          HERO: Precision Astrolabe 3D Field + Monograph Editorial Type
          ============================================================ */}
      <section className="relative w-full min-h-[78vh] md:min-h-[84vh] flex flex-col justify-between overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        {/* Three.js Precision Astrolabe & Fibonacci Horizon */}
        <QuantumHeroCanvas />

        {/* Smooth pure-paper veil on left so headline stays crystal-clean */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f5f2eb] via-[#f5f2eb]/94 via-45% to-transparent"
        />

        {/* Subtle vertical architectural guide lines aligned to container edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1160px] border-x border-[var(--color-rule-light)]/55"
        />

        {/* Main Hero Foreground */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1160px] px-6 md:px-10 pt-16 pb-10 md:pt-24 md:pb-12 my-auto">
          <div className="max-w-[560px]">
            {/* Refined Monograph Kicker */}
            <div className="animate-fade-up inline-flex items-center gap-3 mb-7">
              <span className="px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase bg-[var(--color-gold-soft)] text-[var(--color-gold)] border border-[var(--color-gold)]/30">
                MONOGRAPH
              </span>
              <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--color-ink-subtle)] whitespace-nowrap">
                缠论 · 零师同构笔 · 系统化交易
              </span>
            </div>

            {/* Monumental Display Headline (no clumsy trailing punctuation) */}
            <h1 className="animate-fade-up animate-delay-1 font-editorial text-[2.75rem] sm:text-[3.6rem] md:text-[4.4rem] font-bold text-[var(--color-ink)] leading-[1.12] tracking-[-0.02em] mb-7">
              <span className="block">用结构理解市场</span>
              <span className="block text-[var(--color-ink)]/78 mt-1">
                而非预测涨跌
              </span>
            </h1>

            {/* Editorial Lead Paragraph with Left Brass Rule */}
            <p className="animate-fade-up animate-delay-2 pl-4 border-l-2 border-[var(--color-gold)]/60 text-base md:text-[17px] text-[var(--color-ink-muted)] leading-[1.85] max-w-[490px] mb-10">
              {siteConfig.name} 是{siteConfig.author}（
              <strong className="font-semibold text-[var(--color-ink)]">
                {siteConfig.chineseName}
              </strong>
              ）的个人研究与数字工具阵地。十年 A 股实盘沉淀，用可复现的市场结构框架替代情绪博弈。
            </p>

            {/* Primary Actions */}
            <div className="animate-fade-up animate-delay-3 pointer-events-auto flex flex-wrap items-center gap-3.5">
              <Link
                href="/#products"
                className="group inline-flex items-center gap-2.5 h-12 px-7 text-sm font-bold tracking-wide text-[var(--color-paper)] bg-[var(--color-ink)] hover:bg-[#2a2926] transition-all shadow-[0_6px_20px_rgba(22,22,20,0.12)]"
              >
                探索产品与工具
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 h-12 px-6 text-sm font-semibold text-[var(--color-ink)] bg-[var(--color-paper-card)] border border-[var(--color-rule)] hover:border-[var(--color-ink)] transition-colors"
              >
                原创研究档案
                <span className="font-mono text-xs text-[var(--color-ink-subtle)]">
                  ({researchArticles.length})
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Ledger Strip ( perfectly aligned inside 1160px container, never clipped! ) */}
        <div className="pointer-events-none relative z-10 w-full border-t border-[var(--color-rule-light)] bg-[var(--color-paper)]/70 backdrop-blur-[2px]">
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Editorial Tear-Sheet Metrics */}
            <div className="grid grid-cols-3 gap-6 md:gap-12 max-w-xl">
              <div>
                <div className="flex items-baseline gap-1 text-[var(--color-ink)]">
                  <span className="font-editorial text-2xl md:text-[28px] font-bold leading-none tabular-nums">
                    10
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-gold)]">
                    年+
                  </span>
                </div>
                <div className="text-xs text-[var(--color-ink-subtle)] mt-1">
                  A 股实盘与缠论沉淀
                </div>
              </div>

              <div className="pl-5 md:pl-8 border-l border-[var(--color-rule)]">
                <div className="flex items-baseline gap-0.5 text-[var(--color-ink)]">
                  <span className="font-editorial text-2xl md:text-[28px] font-bold leading-none tabular-nums">
                    100
                  </span>
                  <span className="text-xs font-bold text-[var(--color-gold)]">
                    +
                  </span>
                </div>
                <div className="text-xs text-[var(--color-ink-subtle)] mt-1">
                  零师体系深度研习者
                </div>
              </div>

              <div className="pl-4 md:pl-8 border-l border-[var(--color-rule)]">
                <div className="flex items-baseline gap-1 text-[var(--color-ink)] whitespace-nowrap">
                  <span className="font-editorial text-xl sm:text-2xl md:text-[28px] font-bold leading-none tracking-tight">
                    A+H
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-gold)]">
                    终端
                  </span>
                </div>
                <div className="text-xs text-[var(--color-ink-subtle)] mt-1">
                  自研网页同构笔工具
                </div>
              </div>
            </div>

            {/* Aligned Interactive Cue (never overflows viewport) */}
            <div className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] text-[var(--color-ink-subtle)] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
              <span>移动指针或轻点画布 · 交互浑天拓扑场</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          § 01 · PHILOSOPHY: 01 - 04 Editorial Index
          ============================================================ */}
      <section className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper-card)]">
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-12 border-b-2 border-[var(--color-ink)]">
              <div>
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2">
                  § 01 · TRADING PHILOSOPHY
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                  交易哲学与底层原则
                </h2>
              </div>
              <p className="text-sm text-[var(--color-ink-muted)]">
                小亏大赚、敬畏市场、实事求是，把交易还原为概率与结构。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: "01",
                  en: "STRUCTURE",
                  label: "市场奖励结构，而非预测",
                  body: "短线猜涨跌无法持续盈利。真正的优势来自理解市场结构，建立可复用的分析框架。",
                },
                {
                  num: "02",
                  en: "REPEATABLE",
                  label: "好的交易是可复现的",
                  body: "一次运气不能证明任何事。一套能反复执行的流程，才是交易者的长期护城河。",
                },
                {
                  num: "03",
                  en: "FRAMEWORK",
                  label: "框架比指标更重要",
                  body: "指标是工具，框架是思维方式。没有框架，再多指标也只是屏幕上的噪声。",
                },
                {
                  num: "04",
                  en: "DECISION",
                  label: "交易是一套决策系统",
                  body: "买什么、何时买、买多少、何时卖，每一步都应该是规则驱动，而非情绪反应。",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="pt-5 border-t border-[var(--color-rule)]"
                >
                  <div className="font-mono text-xs font-bold text-[var(--color-gold)] mb-3">
                    {item.num} / {item.en}
                  </div>
                  <h3 className="text-base font-bold text-[var(--color-ink)] mb-2.5">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          § 02 · PRODUCTS: Double-Matted Flagship + Structured Catalog
          ============================================================ */}
      <section id="products" className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-12 border-b-2 border-[var(--color-ink)]">
              <div>
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2">
                  § 02 · PRODUCTS &amp; TOOLS
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                  精选产品与研究工具
                </h2>
              </div>
              <p className="text-sm text-[var(--color-ink-muted)]">
                从零师体系资料、实战图谱到自研网页画线终端，覆盖入门到每日复盘。
              </p>
            </div>

            {/* Flagship Spotlight with Editorial Double-Mat Frame */}
            {flagship && (
              <div className="mb-12 p-1.5 border border-[var(--color-gold)]/55 bg-[var(--color-paper-card)] shadow-[0_12px_36px_rgba(22,22,20,0.05)]">
                <div className="border border-[var(--color-rule-light)] p-6 md:p-9">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-7">
                      <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.1em] text-[var(--color-gold)] uppercase mb-3">
                        <span className="px-2 py-0.5 bg-[var(--color-gold)] text-[var(--color-paper)]">
                          FLAGSHIP
                        </span>
                        <span>旗舰重点推荐 · {flagship.tag}</span>
                      </div>

                      <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-3">
                        {flagship.name}
                      </h3>
                      <p className="text-[15px] text-[var(--color-ink-muted)] leading-relaxed mb-6">
                        建立「理论学习 + 每日复盘」的完整闭环。包含 2.3GB 零师完整资料库与专属网页版同构笔复盘终端，支持 A 股与港股 K 线及 MACD 背驰视图。
                      </p>

                      {flagship.highlights && (
                        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                          {flagship.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2 text-xs font-medium text-[var(--color-ink)] bg-[var(--color-paper)] border border-[var(--color-rule-light)] px-3 py-2.5 leading-snug"
                            >
                              <span className="shrink-0 text-[var(--color-gold)] font-bold">✓</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-baseline gap-0.5 mr-2 text-[var(--color-ink)] tabular-nums">
                          <span className="font-mono text-sm text-[var(--color-ink-subtle)]">¥</span>
                          <span className="font-mono text-3xl font-bold">{flagship.price}</span>
                        </div>
                        <Link
                          href={`/product/${flagship.id}`}
                          className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-ink)] hover:bg-[#2a2926] transition-colors"
                        >
                          查看套餐详情 →
                        </Link>
                        {flagship.link && (
                          <a
                            href={flagship.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 h-11 px-5 text-sm font-semibold text-[var(--color-gold)] border border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-paper)] transition-colors"
                          >
                            已购用户登录终端 ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <Link
                        href={`/product/${flagship.id}`}
                        className="block border border-[var(--color-rule)] bg-white overflow-hidden hover:border-[var(--color-ink)] transition-colors"
                      >
                        <img
                          src={flagship.image}
                          alt={flagship.name}
                          className="w-full h-auto block"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Remaining 6 Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          § 03 · RESEARCH DISPATCH: Top 4 Curated Articles
          ============================================================ */}
      <section id="research" className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper-card)]">
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[var(--color-ink)]">
              <div>
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2">
                  § 03 · RESEARCH DISPATCH
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                  原创研究文章
                </h2>
              </div>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-gold)] transition-colors"
              >
                浏览全部 {researchArticles.length} 篇研究 →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-[var(--color-rule-light)]">
              {researchArticles.slice(0, 4).map((article, idx) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-6 md:border-b border-[var(--color-rule)] hover:border-[var(--color-ink)] transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2.5 font-mono text-xs">
                    <span className="text-[var(--color-gold)] font-bold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-2 py-0.5 bg-[var(--color-paper)] border border-[var(--color-rule-light)] text-[var(--color-ink-muted)]">
                      {article.category}
                    </span>
                    {article.date && (
                      <span className="text-[var(--color-ink-subtle)]">
                        {article.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)] group-hover:text-[var(--color-gold)] transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>
                  {article.summary && (
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      {article.summary}
                    </p>
                  )}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          § 04 · TRUST & FAQ
          ============================================================ */}
      <section id="faq" className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
              <div className="lg:col-span-5">
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2">
                  § 04 · WHY TRIPAWALPHA
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-8">
                  为什么信任猫哥
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      title: "十年一线实战沉淀",
                      desc: "所有内容来自猫哥的第一手交易研究与复盘，不搬运、不拼凑、不画大饼。",
                    },
                    {
                      title: "资料与工具持续迭代",
                      desc: "网页版画线终端持续升级维护（已覆盖 A 股与港股 K 线及 MACD），不是一锤子买卖。",
                    },
                    {
                      title: "本人售后与社群答疑",
                      desc: "购买后进入对应答疑群或猫哥茶话会交流群，实盘与学习问题由猫哥本人解答。",
                    },
                  ].map((item, i) => (
                    <div
                      key={item.title}
                      className="pl-5 border-l-2 border-[var(--color-gold)]"
                    >
                      <div className="font-mono text-[11px] font-bold text-[var(--color-gold)] mb-1">
                        0{i + 1}
                      </div>
                      <h3 className="text-base font-bold text-[var(--color-ink)] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2">
                  FAQ
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-8">
                  常见问题
                </h2>
                <div className="divide-y divide-[var(--color-rule)] border-t border-b border-[var(--color-rule)]">
                  {[
                    {
                      q: "如何购买产品或咨询？",
                      a: `添加猫哥微信 ${siteConfig.wechat}，说明需要哪款产品即可。微信直接沟通，方便后续交付、答疑和进群服务。虚拟产品一经交付不退不换。`,
                    },
                    {
                      q: "产品资料如何交付？",
                      a: "所有资料默认通过网盘发送（部分资料通过邮箱），付款后 1 小时内发出。部分产品附带实体书籍，以产品详情页标注为准。",
                    },
                    {
                      q: "画线终端和指标支持哪些平台？",
                      a: "网页版同构笔终端（Pro 套餐）支持电脑浏览器直接访问（不建议手机端）。所有通达信指标均推荐使用通达信电脑版。",
                    },
                    {
                      q: "如何联系售后与加入社群？",
                      a: `添加微信 ${siteConfig.wechat} 并备注已购产品名称。所有购买用户都会邀请加入对应的答疑群或猫哥茶话会交流群。`,
                    },
                  ].map((item) => (
                    <div key={item.q} className="py-5">
                      <h3 className="text-[15px] font-bold text-[var(--color-ink)] mb-2">
                        {item.q}
                      </h3>
                      <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          § 05 · CONTACT (#contact): Always Visible Dual QR + WeChat Copy
          ============================================================ */}
      <section id="contact" className="w-full bg-[var(--color-paper-card)]">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-3">
                § 05 · CONNECT
              </div>
              <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[var(--color-ink)] leading-tight mb-4">
                开始构建你的交易框架
              </h2>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed mb-8 max-w-md">
                结构胜于预测，框架优于指标。扫码或点击下方按钮复制微信号，直接与猫哥沟通产品详情或交易体系问题。
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <WechatAction />
                <a
                  href={siteConfig.gongzhonghaoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center h-12 px-6 text-sm font-semibold text-[var(--color-ink)] border border-[var(--color-rule)] hover:border-[var(--color-ink)] transition-colors"
                >
                  阅读公众号代表作 ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-5">
              <div className="bg-[var(--color-paper)] border border-[var(--color-rule)] p-5 text-center">
                <img
                  src={siteConfig.wechatQr}
                  alt="猫哥微信二维码"
                  className="w-36 h-36 mx-auto mb-3 object-contain bg-white p-1.5 border border-[var(--color-rule-light)]"
                />
                <div className="text-sm font-bold text-[var(--color-ink)]">
                  添加猫哥微信
                </div>
                <div className="font-mono text-xs text-[var(--color-ink-muted)] mt-1">
                  {siteConfig.wechat}
                </div>
              </div>

              <div className="bg-[var(--color-paper)] border border-[var(--color-rule)] p-5 text-center">
                <img
                  src={siteConfig.gongzhonghaoQr}
                  alt="三脚猫投资圈公众号二维码"
                  className="w-36 h-36 mx-auto mb-3 object-contain bg-white p-1.5 border border-[var(--color-rule-light)]"
                />
                <div className="text-sm font-bold text-[var(--color-ink)]">
                  关注公众号
                </div>
                <div className="text-xs text-[var(--color-ink-muted)] mt-1">
                  {siteConfig.chineseName}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
