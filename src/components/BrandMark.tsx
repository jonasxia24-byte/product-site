export default function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M5.5 7.5L12.8 11.8H23.2L30.5 7.5L29 19.6L23.2 27.4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <path
        d="M5.5 7.5L7 19.6L12.8 27.4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <path
        d="M13.2 28.4L18 23.2L22.8 28.4"
        stroke="var(--color-gold)"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
