"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function LeavesScene({ intense = false }: { intense?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <video
      key={reduced ? "poster" : "video"}
      poster="/leaves-poster.jpg"
      src={reduced ? undefined : "/leaves.mp4"}
      autoPlay={!reduced}
      loop
      muted
      playsInline
      aria-hidden
      className="fixed inset-0 w-full h-full object-cover object-top pointer-events-none z-[999] [mix-blend-mode:multiply]"
      style={{
        opacity: intense ? 0.6 : 0.45,
        filter: intense ? "hue-rotate(-10deg) saturate(1.2)" : undefined,
      }}
    />
  );
}
