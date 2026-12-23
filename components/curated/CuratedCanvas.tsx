"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { CuratedTextures } from "@/lib/curated";
import { DepthObject } from "./DepthObject";

export function CuratedCanvas({
  textures,
  onReady,
  onUnavailable,
}: {
  textures: CuratedTextures;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    element?.addEventListener("webglcontextlost", onUnavailable);
    return () => element?.removeEventListener("webglcontextlost", onUnavailable);
  }, [onUnavailable]);

  const object = (
    <DepthObject
      textures={textures}
      onReady={onReady}
      onUnavailable={onUnavailable}
      reducedMotion={reducedMotion}
    />
  );

  return (
    <Canvas
      ref={canvas}
      aria-hidden="true"
      className="!absolute inset-0"
      frameloop={reducedMotion ? "demand" : "always"}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 4], fov: 40 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <directionalLight position={[-4, 1, 2]} intensity={0.5} />
      {reducedMotion ? object : (
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
          {object}
        </Float>
      )}
      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.35}
        scale={6}
        blur={2.5}
        far={3}
      />
    </Canvas>
  );
}
