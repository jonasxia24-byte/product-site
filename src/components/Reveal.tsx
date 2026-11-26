"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  rootMargin?: string;
}

/**
 * 滚动进入视口时淡入上移，仅触发一次。
 * 用原生 IntersectionObserver，零依赖，低阈值确保底部区块不漏显。
 */
export default function Reveal({ children, rootMargin = "0px 0px 0px 0px" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { rootMargin, threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      className={
        shown
          ? "transition-all duration-600 ease-out opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      }
    >
      {children}
    </div>
  );
}
