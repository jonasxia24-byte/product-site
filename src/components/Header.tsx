"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/#products", label: "产品与选型" },
  { href: "/research", label: "研究文章" },
  { href: "/#faq", label: "常见问题" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      {/* Editorial Top Strip (desktop) */}
      <div className="hidden md:block border-b border-[var(--color-rule-light)] bg-[var(--color-paper-card)]">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10 py-1.5 flex items-center justify-between text-[11px] text-[var(--color-ink-subtle)]">
          <div className="flex items-center gap-2.5">
            <span lang="en" className="font-mono font-semibold tracking-[0.1em] text-[var(--color-ink)]">
              TRIPAWALPHA RESEARCH
            </span>
            <span aria-hidden="true" className="text-[var(--color-rule)]">/</span>
            <span>独立交易研究与同构笔数字工具</span>
          </div>
          <div className="flex items-center gap-4">
            <span lang="en" className="font-mono tracking-[0.08em]">
              {siteConfig.englishTagline.toUpperCase()}
            </span>
            <span aria-hidden="true" className="text-[var(--color-rule)]">·</span>
            <span>公众号：{siteConfig.chineseName}</span>
          </div>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex items-center justify-between h-16 px-6 md:px-10 max-w-[1160px]">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-lg text-[var(--color-ink)]"
        >
          <BrandMark size={26} />
          <span lang="en" className="tracking-[-0.015em]">
            Tripaw<span className="text-[var(--color-gold)]">Alpha</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-[var(--color-ink-muted)] [@media(hover:hover)]:hover:text-[var(--color-ink)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Utility Actions: Direct Pro Terminal Login + Contact */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={siteConfig.proToolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-9 px-3.5 text-xs font-semibold text-[var(--color-gold)] border border-[var(--color-gold)]/50 bg-[var(--color-paper-card)] [@media(hover:hover)]:hover:bg-[var(--color-gold)] [@media(hover:hover)]:hover:text-[var(--color-paper)] transition-colors"
          >
            <span>Pro 终端</span>
            <span aria-hidden="true">↗</span>
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center h-9 px-4 text-xs font-bold tracking-wide text-[var(--color-paper)] bg-[var(--color-ink)] [@media(hover:hover)]:hover:bg-[#2a2926] transition-colors"
          >
            联系{siteConfig.author}
          </Link>
        </div>

        {/* Mobile Hamburger (40x40 minimum hit target) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-1 text-[var(--color-ink)]"
          aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[var(--color-rule)] bg-[var(--color-paper-card)] overscroll-contain"
        >
          <nav aria-label="移动端导航" className="px-6 py-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium text-[var(--color-ink)] border-b border-[var(--color-rule-light)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <a
                href={siteConfig.proToolUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 text-sm font-semibold text-[var(--color-gold)] border border-[var(--color-gold)] bg-[var(--color-paper)]"
              >
                <span>登录 Pro 同构笔终端</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center h-11 px-5 text-sm font-semibold text-[var(--color-paper)] bg-[var(--color-ink)]"
              >
                联系{siteConfig.author}（微信 {siteConfig.wechat}）
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
