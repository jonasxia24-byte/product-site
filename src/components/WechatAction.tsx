"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

interface WechatActionProps {
  label?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export default function WechatAction({
  label = `复制微信号：${siteConfig.wechat}`,
  variant = "primary",
  className = "",
}: WechatActionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function markCopied() {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2800);
  }

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(siteConfig.wechat);
        markCopied();
        return;
      }
    } catch {
      // Fall through to safe fixed-position textarea fallback
    }

    // iOS / WeChat WebView safe copy: readOnly + fixed offscreen prevents keyboard popup & scroll jump
    const textarea = document.createElement("textarea");
    textarea.value = siteConfig.wechat;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, siteConfig.wechat.length);
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(textarea);
    }
    markCopied();
  }

  const base =
    "inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 text-sm font-semibold tracking-wide transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] cursor-pointer select-none";
  const styles =
    variant === "primary"
      ? copied
        ? "bg-[var(--color-blue)] text-white border border-[var(--color-blue)]"
        : "bg-[var(--color-ink)] text-[var(--color-paper)] border border-[var(--color-ink)] [@media(hover:hover)]:hover:bg-[#2a2926]"
      : copied
        ? "border border-[var(--color-blue)] text-[var(--color-blue)] bg-[var(--color-blue-soft)]"
        : "border border-[var(--color-ink)] text-[var(--color-ink)] bg-[var(--color-paper-card)] [@media(hover:hover)]:hover:bg-[var(--color-ink)] [@media(hover:hover)]:hover:text-[var(--color-paper)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`${base} ${styles} ${className}`}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
          </svg>
          <span>已复制 {siteConfig.wechat} · 去微信添加</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
