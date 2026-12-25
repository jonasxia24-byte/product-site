"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  rootMargin?: string;
}

/**
 * 滚动进入视口时淡入上移，仅触发一次。
 * 严格只动画化 compositor 属性（opacity + transform），通过 CSS motion-reduce 即时适配减弱动效偏好。
 */
export default function Reveal({
  children,
  rootMargin = "0px 0px -24px 0px",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
          ? "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 motion-reduce:opacity-100 motion-reduce:translate-y-0"
      }
    >
      {children}
    </div>
  );
}
