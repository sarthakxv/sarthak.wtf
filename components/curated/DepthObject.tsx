"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, LoadingManager, MathUtils, TextureLoader, type Texture } from "three";
import type { CuratedTextures } from "@/lib/curated";

/**
 * Track the pointer at the WINDOW level (normalized to -1..1), independent of
 * the R3F canvas's own pointer. The canvas layer is `pointer-events-none` so
 * list links stay clickable, which means `useThree().pointer` would never
 * update: hence this hook instead.
 */
function useWindowPointer() {
  const ref = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ref.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return ref;
}

export function DepthObject({
  textures,
  onReady,
  onUnavailable,
  reducedMotion = false,
}: {
  textures: CuratedTextures;
  onReady: () => void;
  onUnavailable: () => void;
  reducedMotion?: boolean;
}) {
  const group = useRef<Group>(null);
  const pointer = useWindowPointer();
  const [maps, setMaps] = useState<Texture[] | null>(null);

  useEffect(() => {
    const manager = new LoadingManager();
    const loader = new TextureLoader(manager);
    const loaded = textures.map((texture) => loader.load(texture));
    let active = true;

    manager.onLoad = () => {
      if (active) setMaps(loaded);
    };
    manager.onError = () => {
      if (!active) return;
      active = false;
      onUnavailable();
    };

    return () => {
      active = false;
      for (const texture of loaded) texture.dispose();
    };
  }, [textures, onUnavailable]);

  useEffect(() => {
    if (maps) onReady();
  }, [maps, onReady]);

  useFrame(() => {
    if (!group.current) return;
    if (reducedMotion) {
      group.current.rotation.set(0, 0, 0);
      return;
    }
    // Lerp tilt toward the pointer (window pointer components are in -1..1).
    const targetY = pointer.current.x * 0.35;
    const targetX = pointer.current.y * 0.25;
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, targetY, 0.08);
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, targetX, 0.08);
  });

  if (!maps) return null;
  const [map, displacementMap, normalMap] = maps;
  const image = map.image as HTMLImageElement;
  const aspect = image.width / image.height;

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[2.4 * aspect, 2.4, 256, 256]} />
        <meshStandardMaterial
          map={map}
          displacementMap={displacementMap}
          displacementScale={0.45}
          normalMap={normalMap}
          alphaTest={0.5}
          transparent={false}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}
