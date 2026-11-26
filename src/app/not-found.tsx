import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[var(--color-paper)] flex flex-col items-center justify-center px-6 text-center">
      <div className="font-mono text-xs font-bold tracking-[0.16em] text-[var(--color-gold)] uppercase mb-3">
        404 · NOT FOUND
      </div>
      <h1 className="font-editorial text-3xl md:text-4xl font-bold text-[var(--color-ink)] mb-3">
        页面不存在
      </h1>
      <p className="text-sm text-[var(--color-ink-muted)] mb-8 max-w-md">
        你访问的页面可能已被移除或链接有误。
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 h-11 px-6 text-sm font-bold text-[var(--color-paper)] bg-[var(--color-ink)] hover:bg-[#2a2926] transition-colors"
      >
        ← 返回首页
      </Link>
    </div>
  );
}
