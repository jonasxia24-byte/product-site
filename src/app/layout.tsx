import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import BrandMark from "@/components/BrandMark";
import { activeProducts } from "@/data/products";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/products/零师PRO.jpg", alt: siteConfig.name }],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${siteConfig.name} · ${siteConfig.chineseName}`,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: "zh-CN",
  publisher: {
    "@type": "Person",
    name: siteConfig.author,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <a href="#main-content" className="skip-link">
          跳至正文内容
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        {/* Editorial Footer (Single Source of Truth from products.ts + site.ts) */}
        <footer className="border-t border-[var(--color-rule)] bg-[var(--color-paper-card)]">
          <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              {/* Brand */}
              <div className="md:col-span-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 font-bold text-lg text-[var(--color-ink)] mb-4"
                >
                  <BrandMark size={24} />
                  <span lang="en" className="tracking-[-0.015em]">
                    Tripaw<span className="text-[var(--color-gold)]">Alpha</span>
                  </span>
                </Link>
                <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed max-w-xs mb-3">
                  {siteConfig.tagline}。专注于缠论、零师同构笔与系统化交易框架。
                </p>
                <p
                  lang="en"
                  className="font-mono text-xs text-[var(--color-ink-subtle)]"
                >
                  {siteConfig.englishTagline}
                </p>
              </div>

              {/* Products (dynamic from activeProducts) */}
              <div className="md:col-span-4">
                <h4 className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-4">
                  产品体系
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                  {activeProducts.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/product/${p.id}`}
                        className="text-sm text-[var(--color-ink-muted)] [@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Research Focus */}
              <div className="md:col-span-2">
                <h4 className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-4">
                  研究方向
                </h4>
                <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
                  <li>零师同构笔</li>
                  <li>缠论与市场结构</li>
                  <li>价格行为博弈位</li>
                  <li>交易心理与纪律</li>
                  <li>系统化交易框架</li>
                </ul>
              </div>

              {/* Contact */}
              <div className="md:col-span-2">
                <h4 className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--color-gold)] uppercase mb-4">
                  联系与入口
                </h4>
                <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
                  <li className="font-mono text-[var(--color-ink)]">
                    微信：{siteConfig.wechat}
                  </li>
                  <li>
                    <a
                      href={siteConfig.gongzhonghaoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="[@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors"
                    >
                      公众号：{siteConfig.chineseName}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.proToolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--color-gold)] [@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors"
                    >
                      Pro 画线终端登录 ↗
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className="[@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors"
                    >
                      常见问题与交付说明
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-14 pt-6 border-t border-[var(--color-rule-light)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-ink-subtle)] font-mono">
              <span>
                &copy; {new Date().getFullYear()} {siteConfig.name} ·{" "}
                {siteConfig.chineseName}. All rights reserved.
              </span>
              <span>风险提示：本站内容仅作交易框架研究与工具辅助，不构成任何投资建议</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
