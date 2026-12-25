import type { Metadata } from "next";
import Link from "next/link";
import { activeProducts, products, type Product } from "@/data/products";
import { siteConfig } from "@/data/site";
import WechatAction from "@/components/WechatAction";

export function generateStaticParams() {
  return activeProducts.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id && !p.disabled);
  if (!product) {
    return { title: "产品不存在" };
  }
  const priceDesc = product.originalPrice
    ? `售价 ¥${product.price}（原价 ¥${product.originalPrice}）`
    : `售价 ¥${product.price}`;
  const canonicalUrl = `${siteConfig.url}/product/${product.id}`;

  return {
    title: product.name,
    description: `${product.subtitle} · ${priceDesc}`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.name} · ${siteConfig.name}`,
      description: product.subtitle,
      url: canonicalUrl,
      images: product.image
        ? [{ url: product.image, alt: product.name }]
        : undefined,
    },
  };
}

/**
 * 将长篇产品介绍智能解析为结构化典藏排版：
 * - 【...】 渲染为小节标题
 * - 1. / 2. / 3. 开头渲染为带铜金序号的权益条目
 * - 注意：/ 发货与退改 开头渲染为暖底注意事项框
 */
function renderDescriptionBlocks(description: string) {
  const blocks = description
    .split("\n\n")
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((para, i) => {
    if (/^【.+】$/.test(para)) {
      const title = para.slice(1, -1);
      return (
        <h3
          key={i}
          className="font-editorial text-lg font-bold text-[var(--color-ink)] pt-4 pb-2 border-b border-[var(--color-rule)]"
        >
          {title}
        </h3>
      );
    }

    const numMatch = para.match(/^(\d+)\.\s+([\s\S]+)$/);
    if (numMatch) {
      const num = numMatch[1].padStart(2, "0");
      const content = numMatch[2];
      return (
        <div
          key={i}
          className="flex items-start gap-3.5 p-3.5 bg-[var(--color-paper)] border border-[var(--color-rule-light)]"
        >
          <span className="font-mono text-xs font-bold text-[var(--color-gold)] bg-[var(--color-gold-soft)] border border-[var(--color-gold)]/30 px-2 py-0.5 shrink-0 mt-0.5 tabular-nums">
            {num}
          </span>
          <p className="text-[15px] text-[var(--color-ink)] leading-[1.75]">
            {content}
          </p>
        </div>
      );
    }

    if (para.startsWith("注意：")) {
      return (
        <div
          key={i}
          className="p-4 bg-[var(--color-gold-soft)]/65 border border-[var(--color-gold)]/35 text-sm text-[var(--color-ink)] leading-[1.8]"
        >
          <span className="font-mono text-xs font-bold text-[var(--color-gold)] mr-2">
            [说明]
          </span>
          <span>{para.replace(/^注意：/, "")}</span>
        </div>
      );
    }

    return (
      <p
        key={i}
        className="text-[15px] text-[var(--color-ink)]/88 leading-[1.85] max-w-[68ch]"
      >
        {para}
      </p>
    );
  });
}

function getRelatedProducts(current: Product): Product[] {
  const others = activeProducts.filter((p) => p.id !== current.id);
  const sameCat = others.filter((p) => p.category === current.category);
  const diffCat = others.filter((p) => p.category !== current.category);
  return [...sameCat, ...diffCat].slice(0, 3);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product || product.disabled) {
    return (
      <div className="min-h-[70vh] bg-[var(--color-paper)] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-editorial text-2xl font-bold text-[var(--color-ink)] mb-4">
            产品不存在或已下架
          </h1>
          <Link
            href="/#products"
            className="text-sm font-mono font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            ← 返回产品体系
          </Link>
        </div>
      </div>
    );
  }

  const related = getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.subtitle,
    image: `${siteConfig.url}${product.image}`,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/product/${product.id}`,
    },
  };

  return (
    <div className="min-h-screen bg-[var(--color-paper)] pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Top Hero */}
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-16">
          <Link
            href="/#products"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-ink-muted)] [@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors mb-8"
          >
            <span aria-hidden="true">←</span>
            <span>返回产品与选型目录</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4 font-mono text-xs">
                {product.tag && (
                  <span className="px-2.5 py-0.5 bg-[var(--color-gold)] text-[var(--color-paper)] font-semibold">
                    {product.tag}
                  </span>
                )}
                <span className="px-2 py-0.5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] text-[var(--color-ink-muted)]">
                  {product.stageLabel}
                </span>
                <span className="text-[var(--color-ink-subtle)]">
                  {product.category}
                </span>
              </div>

              <h1 className="font-editorial text-3xl md:text-4xl font-bold text-[var(--color-ink)] leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-base md:text-lg text-[var(--color-ink-muted)] leading-relaxed mb-3">
                {product.subtitle}
              </p>
              <p className="text-xs text-[var(--color-ink-subtle)] mb-6">
                适用对象：{product.audience}
              </p>

              {product.highlights && product.highlights.length > 0 && (
                <ul className="flex flex-wrap gap-2 mb-8">
                  {product.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs font-medium px-3 py-1.5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] text-[var(--color-ink)]"
                    >
                      <span aria-hidden="true" className="text-[var(--color-gold)] mr-1 font-bold">
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-6 border-t border-[var(--color-rule)]">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-baseline gap-2.5 tabular-nums">
                    <span className="font-mono text-3xl md:text-4xl font-bold text-[var(--color-ink)]">
                      ¥{product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="font-mono text-lg text-[var(--color-ink-subtle)] line-through">
                        ¥{product.originalPrice}
                      </span>
                    )}
                  </div>
                  <a
                    href="#purchase"
                    className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-ink)] [@media(hover:hover)]:hover:bg-[#2a2926] transition-colors"
                  >
                    <span>获取 / 购买方式</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  {product.articleUrl && (
                    <a
                      href={product.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-11 px-5 text-sm font-semibold text-[var(--color-ink)] border border-[var(--color-rule)] bg-[var(--color-paper-card)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors"
                    >
                      <span>阅读公众号深度介绍</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                {product.priceNote && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[var(--color-gold-soft)] border border-[var(--color-gold)]/35 text-xs font-semibold text-[var(--color-gold)]">
                    <span>版本说明：</span>
                    <span>{product.priceNote}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-4">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  width={720}
                  height={540}
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
              ) : (
                <div className="aspect-[4/3] flex items-center justify-center text-xs font-mono text-[var(--color-ink-subtle)]">
                  NO PREVIEW
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Description & Sticky Purchase Card */}
      <section className="mx-auto max-w-[1160px] px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <h2 className="font-editorial text-xl md:text-2xl font-bold text-[var(--color-ink)] pb-4 mb-6 border-b-2 border-[var(--color-ink)]">
              方案内容与权益详情
            </h2>
            <div className="bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-6 md:p-9 space-y-4">
              {renderDescriptionBlocks(product.description)}

              {product.articleUrl && (
                <div className="pt-4 mt-4 border-t border-[var(--color-rule-light)]">
                  <a
                    href={product.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold)] hover:underline"
                  >
                    <span>前往微信公众号查看完整图文介绍</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </div>

            {/* Gallery Showcase */}
            {product.gallery && product.gallery.length > 0 && (
              <div className="mt-8">
                <h3 className="font-editorial text-lg md:text-xl font-bold text-[var(--color-ink)] pb-3 mb-5 border-b border-[var(--color-rule)]">
                  实书外观与视觉预览
                </h3>
                <div
                  className={
                    product.gallery.length === 1
                      ? "max-w-[540px]"
                      : "grid grid-cols-1 sm:grid-cols-2 gap-6"
                  }
                >
                  {product.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className="bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-3"
                    >
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        decoding="async"
                        width={540}
                        height={720}
                        className="w-full h-auto object-contain"
                      />
                      <figcaption className="mt-2.5 text-xs text-[var(--color-ink-muted)] leading-relaxed">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* Pro Tool Login Block */}
            {product.link && (
              <div className="mt-8 bg-[var(--color-paper-card)] border border-[var(--color-gold)] p-7 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div
                    lang="en"
                    className="font-mono text-xs font-bold text-[var(--color-gold)] uppercase mb-1"
                  >
                    PRO TOOL ACCESS
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)] mb-1">
                    已购 Pro 套餐？直接登录网页终端
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)]">
                    使用购买时开通的专属账号密码，在电脑浏览器登录同构笔复盘系统。
                  </p>
                </div>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-gold)] [@media(hover:hover)]:hover:bg-[var(--color-gold-bright)] transition-colors"
                >
                  <span>登录使用工具</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>

          {/* Right Sticky Purchase Card */}
          <aside id="purchase" className="lg:col-span-4 scroll-mt-24">
            <div className="sticky top-24 bg-[var(--color-paper-card)] border border-[var(--color-ink)] p-6 md:p-7 text-center">
              <div
                lang="en"
                className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-2"
              >
                HOW TO ORDER
              </div>
              <h2 className="font-editorial text-xl font-bold text-[var(--color-ink)] mb-2">
                微信联系获取
              </h2>
              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mb-5">
                {product.orderNote ||
                  `扫码或复制微信号添加猫哥，备注「${product.name}」，确认后 1 小时内交付并邀请入群答疑。`}
              </p>

              <img
                src={siteConfig.wechatQr}
                alt="猫哥微信二维码"
                loading="lazy"
                decoding="async"
                width={176}
                height={176}
                className="w-40 h-40 mx-auto mb-4 object-contain bg-white p-1.5 border border-[var(--color-rule)]"
              />

              <WechatAction className="w-full mb-3" />

              <p className="text-[11px] text-[var(--color-ink-subtle)]">
                {product.refundNote || "虚拟数字资料与工具，一经交付不退不换"}
              </p>
            </div>
          </aside>
        </div>

        {/* Cross-Navigation: Other Solutions (Eliminates Dead-End UX) */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[var(--color-rule)]">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <div>
                <div
                  lang="en"
                  className="font-mono text-[11px] font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-1"
                >
                  COMPARE &amp; EXPLORE
                </div>
                <h2 className="font-editorial text-xl font-bold text-[var(--color-ink)]">
                  同系其他方案参考
                </h2>
              </div>
              <Link
                href="/#products"
                className="font-mono text-xs font-semibold text-[var(--color-ink-muted)] [@media(hover:hover)]:hover:text-[var(--color-ink)]"
              >
                查看全部方案 →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.id}`}
                  className="group p-5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] [@media(hover:hover)]:hover:border-[var(--color-ink)] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-2">
                      <span className="text-[var(--color-gold)] font-semibold">
                        {item.stageLabel}
                      </span>
                      <span className="font-bold text-[var(--color-ink)] tabular-nums">
                        ¥{item.price}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[var(--color-ink)] [@media(hover:hover)]:group-hover:text-[var(--color-gold)] transition-colors mb-1.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[var(--color-ink-muted)] line-clamp-2 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--color-rule-light)] text-xs font-mono font-semibold text-[var(--color-ink-subtle)] [@media(hover:hover)]:group-hover:text-[var(--color-ink)]">
                    了解详情 →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Sticky Bottom Action Bar (lg:hidden) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-paper-card)] border-t border-[var(--color-ink)] px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(22,22,20,0.08)]">
        <div className="mx-auto max-w-[640px] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-lg font-bold text-[var(--color-ink)] leading-none tabular-nums">
              ¥{product.price}
            </div>
            <div className="text-[11px] text-[var(--color-ink-subtle)] whitespace-nowrap mt-0.5">
              {product.stageLabel}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#purchase"
              className="inline-flex items-center justify-center h-11 px-3.5 text-xs font-semibold text-[var(--color-ink)] border border-[var(--color-rule)] bg-[var(--color-paper)]"
            >
              二维码
            </a>
            <WechatAction
              label="复制微信下单"
              className="!h-11 !px-4 !text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
