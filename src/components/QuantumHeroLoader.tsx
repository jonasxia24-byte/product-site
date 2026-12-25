"use client";

import dynamic from "next/dynamic";

const QuantumHeroCanvas = dynamic(
  () => import("@/components/QuantumHeroCanvas"),
  { ssr: false }
);

export default function QuantumHeroLoader() {
  return <QuantumHeroCanvas />;
}
