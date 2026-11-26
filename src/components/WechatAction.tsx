"use client";

import { useState } from "react";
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

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.wechat);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for older browsers / restricted contexts
      const input = document.createElement("input");
      input.value = siteConfig.wechat;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  }

  const base =
    "inline-flex items-center justify-center gap-2 h-12 px-7 text-sm font-semibold tracking-wide transition-colors cursor-pointer select-none";
  const styles =
    variant === "primary"
      ? copied
        ? "bg-[var(--color-blue)] text-[var(--color-paper)]"
        : "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[#2a2926]"
      : copied
        ? "border border-[var(--color-blue)] text-[var(--color-blue)] bg-[var(--color-paper-card)]"
        : "border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${base} ${styles} ${className}`}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
          </svg>
          已复制 {siteConfig.wechat}，去微信粘贴添加
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}
