"use client";

import dynamic from "next/dynamic";
import { Component } from "react";
import type { CuratedTextures } from "@/lib/curated";

const CuratedCanvas = dynamic(
  () => import("./CuratedCanvas").then((module) => module.CuratedCanvas),
  { ssr: false },
);

type PreviewProps = {
  name: string;
  textures: CuratedTextures;
};

type PreviewState = { status: "loading" | "ready" | "failed" };

export class CuratedPreview extends Component<PreviewProps, PreviewState> {
  state: PreviewState = { status: "loading" };

  static getDerivedStateFromError(): PreviewState {
    return { status: "failed" };
  }

  showCanvas = () => this.setState(({ status }) => status === "loading" ? { status: "ready" } : null);
  showFallback = () => this.setState({ status: "failed" });

  render() {
    const { name, textures } = this.props;
    const { status } = this.state;

    return (
      <div className="pointer-events-none fixed inset-0 z-0 grid place-items-center">
        {/* The local PNG is also the canvas texture. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={textures[0]}
          alt={name}
          className={`h-[82svh] w-[82svh] max-w-full object-contain ${status === "ready" ? "opacity-0" : ""}`}
        />
        {status !== "failed" && (
          <CuratedCanvas
            textures={textures}
            onReady={this.showCanvas}
            onUnavailable={this.showFallback}
          />
        )}
      </div>
    );
  }
}
