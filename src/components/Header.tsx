"use client";

import Link from "next/link";
import { useState } from "react";
import BrandMark from "@/components/BrandMark";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/research", label: "研究文章" },
  { href: "/#products", label: "产品体系" },
  { href: "/#faq", label: "常见问题" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-paper)]/95 border-b border-[var(--color-rule)]">
      {/* Editorial Top Strip (desktop) */}
      <div className="hidden md:block border-b border-[var(--color-rule-light)]">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-2 flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-[var(--color-ink-subtle)]">
          <span>TRIPAWALPHA RESEARCH · 独立交易研究与数字工具</span>
          <span>
            {siteConfig.englishTagline.toUpperCase()} · 公众号：{siteConfig.chineseName}
          </span>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex items-center justify-between h-16 px-6 md:px-10 max-w-[1160px]">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-lg text-[var(--color-ink)] tracking-tight"
        >
          <BrandMark size={26} />
          <span>
            Tripaw<span className="text-[var(--color-gold)]">Alpha</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA -> #contact */}
        <Link
          href="/#contact"
          className="hidden md:inline-flex items-center h-9 px-5 text-xs font-bold tracking-wide text-[var(--color-ink)] border border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors"
        >
          联系{siteConfig.author}
        </Link>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[var(--color-ink)]"
          aria-label="菜单"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-[var(--color-rule)] bg-[var(--color-paper-card)]">
          <nav className="px-6 py-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium text-[var(--color-ink)] hover:text-[var(--color-gold)] transition-colors border-b border-[var(--color-rule-light)] last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center h-11 px-5 text-sm font-semibold text-[var(--color-paper)] bg-[var(--color-ink)]"
            >
              联系{siteConfig.author}（微信 {siteConfig.wechat}）
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
