import type { Metadata } from "next";
import Link from "next/link";
import { activeProducts, products } from "@/data/products";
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
  return {
    title: product.name,
    description: `${product.subtitle} · ${priceDesc}`,
    openGraph: {
      title: `${product.name} · ${siteConfig.name}`,
      description: product.subtitle,
      images: product.image ? [{ url: product.image, alt: product.name }] : undefined,
    },
  };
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
            产品不存在
          </h1>
          <Link
            href="/"
            className="text-sm font-mono font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            ← 返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      {/* Top Hero */}
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-16">
          <Link
            href="/#products"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors mb-8"
          >
            ← 返回产品体系
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-4 font-mono text-xs">
                {product.tag && (
                  <span className="px-2.5 py-0.5 bg-[var(--color-gold)] text-[var(--color-paper)] font-semibold">
                    {product.tag}
                  </span>
                )}
                {product.category && (
                  <span className="text-[var(--color-ink-subtle)]">
                    {product.category}
                  </span>
                )}
              </div>

              <h1 className="font-editorial text-3xl md:text-4xl font-bold text-[var(--color-ink)] leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-base md:text-lg text-[var(--color-ink-muted)] leading-relaxed mb-7">
                {product.subtitle}
              </p>

              {product.highlights && product.highlights.length > 0 && (
                <ul className="flex flex-wrap gap-2 mb-8">
                  {product.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs font-medium px-3 py-1.5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] text-[var(--color-ink)]"
                    >
                      ✓ {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-6 border-t border-[var(--color-rule)]">
                <div className="flex flex-wrap items-center gap-5">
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
                    className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-ink)] hover:bg-[#2a2926] transition-colors"
                  >
                    获取 / 购买方式 ↓
                  </a>
                  {product.articleUrl && (
                    <a
                      href={product.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-11 px-5 text-sm font-semibold text-[var(--color-ink)] border border-[var(--color-rule)] bg-[var(--color-paper-card)] hover:border-[var(--color-ink)] transition-colors"
                    >
                      阅读公众号深度介绍 ↗
                    </a>
                  )}
                </div>
                {product.priceNote && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[var(--color-gold-soft)] border border-[var(--color-gold)]/35 text-xs font-semibold text-[var(--color-gold)]">
                    <span>限时说明：</span>
                    <span>{product.priceNote}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-4">
              {product.image && product.image !== "/products/placeholder.svg" ? (
                <img
                  src={product.image}
                  alt={product.name}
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

      {/* Product Description */}
      <section className="mx-auto max-w-[1160px] px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <h2 className="font-editorial text-xl md:text-2xl font-bold text-[var(--color-ink)] pb-4 mb-6 border-b-2 border-[var(--color-ink)]">
              产品详细介绍
            </h2>
            <div className="bg-[var(--color-paper-card)] border border-[var(--color-rule)] p-6 md:p-9 space-y-4">
              {product.description.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] text-[var(--color-ink)]/85 leading-[1.85]"
                >
                  {para}
                </p>
              ))}

              {product.articleUrl && (
                <div className="pt-4 mt-4 border-t border-[var(--color-rule-light)]">
                  <a
                    href={product.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold)] hover:underline"
                  >
                    前往微信公众号查看完整图文介绍 ↗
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
                  <div className="font-mono text-xs font-bold text-[var(--color-gold)] uppercase mb-1">
                    PRO TOOL ACCESS
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-ink)] mb-1">
                    已购 Pro 套餐？直接登录网页工具
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)]">
                    使用购买时获得的账号密码，在电脑浏览器登录同构笔辅助系统。
                  </p>
                </div>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-gold)] hover:bg-[var(--color-gold-bright)] transition-colors"
                >
                  登录使用工具 ↗
                </a>
              </div>
            )}
          </div>

          {/* Right Sticky Purchase Card */}
          <aside id="purchase" className="lg:col-span-4">
            <div className="sticky top-28 bg-[var(--color-paper-card)] border border-[var(--color-ink)] p-6 md:p-7 text-center">
              <div className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-2">
                HOW TO ORDER
              </div>
              <h2 className="font-editorial text-xl font-bold text-[var(--color-ink)] mb-2">
                微信联系获取
              </h2>
              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mb-5">
                {product.orderNote ||
                  `扫码或复制微信号添加猫哥，备注需要「${product.name}」，付款后 1 小时内交付并拉入答疑群。`}
              </p>

              <img
                src={siteConfig.wechatQr}
                alt="猫哥微信二维码"
                className="w-40 h-40 mx-auto mb-4 object-contain bg-white p-1.5 border border-[var(--color-rule)]"
              />

              <WechatAction className="w-full mb-3" />

              <p className="text-[11px] text-[var(--color-ink-subtle)]">
                {product.refundNote || "虚拟数字资料与工具，一经交付不退不换"}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
