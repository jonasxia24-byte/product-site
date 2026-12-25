import Link from "next/link";
import { activeProducts } from "@/data/products";
import { researchArticles } from "@/data/research";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/Reveal";
import QuantumHeroLoader from "@/components/QuantumHeroLoader";
import ProductCatalog from "@/components/ProductCatalog";
import WechatAction from "@/components/WechatAction";

export default function Home() {
  const flagship = activeProducts.find((p) => p.featured) ?? activeProducts[0];
  const featuredArticles = researchArticles
    .filter((a) => a.featured)
    .slice(0, 4);
  const topArticles =
    featuredArticles.length === 4
      ? featuredArticles
      : researchArticles.slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      {/* ============================================================
          HERO: Precision Astrolabe 3D Field + Monograph Editorial Type
          ============================================================ */}
      <section className="relative w-full min-h-[76vh] md:min-h-[82vh] flex flex-col justify-between overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        {/* Lazy-loaded Three.js Precision Astrolabe (0% GPU offscreen, non-blocking initial HTML) */}
        <QuantumHeroLoader />

        {/* Smooth pure-paper veil on left so headline stays crystal-clean */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f5f2eb] via-[#f5f2eb]/94 via-45% to-transparent"
        />

        {/* Subtle 1px vertical architectural guide lines aligned to container edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1160px] border-x border-[var(--color-rule-light)]/55"
        />

        {/* Main Hero Foreground */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1160px] px-6 md:px-10 pt-14 pb-10 md:pt-22 md:pb-12 my-auto">
          <div className="max-w-[560px]">
            {/* Refined Monograph Kicker */}
            <div className="animate-fade-up inline-flex items-center gap-3 mb-7">
              <span
                lang="en"
                className="px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase bg-[var(--color-gold-soft)] text-[var(--color-gold)] border border-[var(--color-gold)]/30"
              >
                MONOGRAPH
              </span>
              <span className="font-mono text-xs font-medium text-[var(--color-ink-subtle)] whitespace-nowrap">
                缠论 · 零师同构笔 · 系统化交易
              </span>
            </div>

            {/* Monumental Display Headline (clean CJK kerning, zero glyph cramping) */}
            <h1 className="animate-fade-up animate-delay-1 font-editorial text-[2.65rem] sm:text-[3.5rem] md:text-[4.25rem] font-bold text-[var(--color-ink)] leading-[1.15] mb-6">
              <span className="block">用结构理解市场</span>
              <span className="block text-[var(--color-ink)]/78 mt-1">
                而非预测涨跌
              </span>
            </h1>

            {/* Short Brass Architectural Hairline + Editorial Lead */}
            <div
              aria-hidden="true"
              className="animate-fade-up animate-delay-2 w-10 h-px bg-[var(--color-gold)] mb-5"
            />
            <p className="animate-fade-up animate-delay-2 text-base md:text-[17px] text-[var(--color-ink-muted)] leading-[1.85] max-w-[490px] mb-9">
              <span lang="en" className="font-semibold text-[var(--color-ink)]">
                {siteConfig.name}
              </span>{" "}
              是{siteConfig.author}（
              <strong className="font-semibold text-[var(--color-ink)]">
                {siteConfig.chineseName}
              </strong>
              ）的研究与数字工具平台。十年实盘沉淀，以可复现的结构框架替代情绪博弈。
            </p>

            {/* Primary Actions */}
            <div className="animate-fade-up animate-delay-3 pointer-events-auto flex flex-wrap items-center gap-3.5">
              <Link
                href="/#products"
                className="group inline-flex items-center gap-2.5 h-12 px-7 text-sm font-bold tracking-wide text-[var(--color-paper)] bg-[var(--color-ink)] [@media(hover:hover)]:hover:bg-[#2a2926] transition-[background-color,transform] active:scale-[0.98] shadow-[0_6px_20px_rgba(22,22,20,0.12)]"
              >
                <span>按阶段选型与产品</span>
                <span
                  aria-hidden="true"
                  className="[@media(hover:hover)]:group-hover:translate-x-1 transition-transform"
                >
                  →
                </span>
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 h-12 px-6 text-sm font-semibold text-[var(--color-ink)] bg-[var(--color-paper-card)] border border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
              >
                <span>原创研究档案</span>
                <span className="font-mono text-xs text-[var(--color-ink-subtle)] tabular-nums">
                  ({researchArticles.length})
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Ledger Strip (stepped warm card surface, zero backdrop-blur jank) */}
        <div className="pointer-events-none relative z-10 w-full border-t border-[var(--color-rule)] bg-[var(--color-paper-card)]/95">
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="grid grid-cols-3 gap-5 md:gap-12 max-w-xl">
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
                  A 股实盘结构沉淀
                </div>
              </div>

              <div className="pl-4 md:pl-8 border-l border-[var(--color-rule)]">
                <div className="flex items-baseline gap-0.5 text-[var(--color-ink)]">
                  <span className="font-editorial text-2xl md:text-[28px] font-bold leading-none tabular-nums">
                    472
                  </span>
                  <span className="text-xs font-bold text-[var(--color-gold)]">
                    万字
                  </span>
                </div>
                <div className="text-xs text-[var(--color-ink-subtle)] mt-1">
                  零师原典两轮精洗
                </div>
              </div>

              <div className="pl-4 md:pl-8 border-l border-[var(--color-rule)]">
                <div className="flex items-baseline gap-1 text-[var(--color-ink)] whitespace-nowrap">
                  <span
                    lang="en"
                    className="font-editorial text-xl sm:text-2xl md:text-[28px] font-bold leading-none"
                  >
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

            <div className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] text-[var(--color-ink-subtle)] shrink-0">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]"
              />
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
                <div
                  lang="en"
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2"
                >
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
                  <div
                    lang="en"
                    className="font-mono text-xs font-bold text-[var(--color-gold)] mb-3"
                  >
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
          § 02 · PRODUCTS: Selection Matrix + Flagship + Filtered Catalog
          ============================================================ */}
      <section
        id="products"
        className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper)]"
      >
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[var(--color-ink)]">
              <div>
                <div
                  lang="en"
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2"
                >
                  § 02 · PRODUCTS &amp; TOOLS
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                  精选产品与研究工具
                </h2>
              </div>
              <p className="text-sm text-[var(--color-ink-muted)]">
                从零师原典资料、A4 典藏纸书到自研网页画线终端，覆盖入门到每日复盘。
              </p>
            </div>

            <ProductCatalog products={activeProducts} flagship={flagship} />
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          § 03 · RESEARCH DISPATCH: Top 4 Curated Articles
          ============================================================ */}
      <section
        id="research"
        className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper-card)]"
      >
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[var(--color-ink)]">
              <div>
                <div
                  lang="en"
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2"
                >
                  § 03 · RESEARCH DISPATCH
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                  原创研究文章
                </h2>
              </div>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--color-ink)] [@media(hover:hover)]:hover:text-[var(--color-gold)] transition-colors"
              >
                <span>浏览全部 {researchArticles.length} 篇研究与检索</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-[var(--color-rule-light)]">
              {topArticles.map((article, idx) => (
                <a
                  key={article.id}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-6 md:border-b border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2.5 font-mono text-xs">
                    <span className="text-[var(--color-gold)] font-bold tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-2 py-0.5 bg-[var(--color-paper)] border border-[var(--color-rule-light)] text-[var(--color-ink-muted)]">
                      {article.category}
                    </span>
                    {article.date && (
                      <span className="text-[var(--color-ink-subtle)] tabular-nums">
                        {article.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)] [@media(hover:hover)]:group-hover:text-[var(--color-gold)] transition-colors leading-snug mb-2">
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
      <section
        id="faq"
        className="w-full border-b border-[var(--color-rule)] bg-[var(--color-paper)]"
      >
        <Reveal>
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
              <div className="lg:col-span-5">
                <div
                  lang="en"
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2"
                >
                  § 04 · WHY TRIPAWALPHA
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-8">
                  为什么信任猫哥
                </h2>
                <div className="divide-y divide-[var(--color-rule)] border-t border-b border-[var(--color-rule)]">
                  {[
                    {
                      title: "十年一线实战与原典深耕",
                      desc: "所有资料与文章均来自猫哥第一手交易复盘与 472 万字零师原典两轮精洗，不搬运、不拼凑、不画大饼。",
                    },
                    {
                      title: "资料与复盘工具持续迭代",
                      desc: "自研网页版同构笔终端持续升级维护（已覆盖 A 股、ETF、北交所与港股 K 线及 MACD），不是一锤子买卖。",
                    },
                    {
                      title: "本人交付售后与社群答疑",
                      desc: "购买后进入对应答疑群或猫哥茶话会交流群，不喊单、不荐股，专注结构拆解与实盘疑问解答。",
                    },
                  ].map((item, i) => (
                    <div key={item.title} className="py-5">
                      <div className="flex items-baseline gap-2.5 mb-1.5">
                        <span className="font-mono text-xs font-bold text-[var(--color-gold)]">
                          0{i + 1}
                        </span>
                        <h3 className="text-base font-bold text-[var(--color-ink)]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  lang="en"
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-2"
                >
                  FAQ &amp; DELIVERY
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[var(--color-ink)] mb-8">
                  常见问题
                </h2>
                <div className="divide-y divide-[var(--color-rule)] border-t border-b border-[var(--color-rule)]">
                  {[
                    {
                      q: "如何购买产品或预约咨询？",
                      a: `扫码或点击复制猫哥微信号 ${siteConfig.wechat} 添加好友，备注产品名称即可。采用微信一对一确认，方便后续资料发送、开通工具账号与拉群答疑。`,
                    },
                    {
                      q: "不同资料产品之间有什么升级或包含关系？",
                      a: "已购《零师缠论研习资料库》完整版（¥199）的老用户，可随时补差价 ¥100 升级至《零师 Pro 套餐》（¥299）；《零师缠论核心秘要》实体书（¥598）已包含《零师独家整理包》与《零缠同构笔操盘图谱》电子版。",
                    },
                    {
                      q: "资料与实体书分别如何交付？",
                      a: "电子资料与 Pro 终端账号在确认后 1 小时内通过网盘/微信发放；《零师缠论核心秘要》实体书现货顺丰包邮直发（随书赠送的两份电子包下单即先行发送）。虚拟资料与非公开印刷品一经交付非质量问题不退不换。",
                    },
                    {
                      q: "画线终端和通达信指标支持哪些设备？",
                      a: "网页版同构笔复盘终端（Pro 套餐）支持任意电脑浏览器直接登录使用，无需安装软件（不建议小屏手机看盘）；《波动猎手四代分时指标》仅支持通达信电脑版客户端。",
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
              <div
                lang="en"
                className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase mb-3"
              >
                § 05 · CONNECT
              </div>
              <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[var(--color-ink)] leading-tight mb-4">
                开始构建你的交易框架
              </h2>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed mb-8 max-w-md">
                结构胜于预测，框架优于指标。扫码或点击下方按钮复制微信号，直接与猫哥沟通产品选型或交易体系问题。
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <WechatAction />
                <a
                  href={siteConfig.gongzhonghaoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center h-11 px-6 text-sm font-semibold text-[var(--color-ink)] border border-[var(--color-rule)] bg-[var(--color-paper)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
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
                  loading="lazy"
                  decoding="async"
                  width={160}
                  height={160}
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
                  loading="lazy"
                  decoding="async"
                  width={160}
                  height={160}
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
