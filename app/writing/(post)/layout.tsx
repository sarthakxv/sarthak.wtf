"use client";

import localFont from "next/font/local";
import { useEffect, useState } from "react";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SoundLink } from "@/components/ui/SoundLink";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Footer } from "@/components/home/Footer";

// Reading serif for long-form essays (app/writing/**).
const spectral = localFont({
  src: [
    { path: "../../../public/assets/Spectral-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../../public/assets/Spectral-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../../public/assets/Spectral-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../../public/assets/Spectral-Italic.woff2", weight: "400", style: "italic" },
    { path: "../../../public/assets/Spectral-MediumItalic.woff2", weight: "500", style: "italic" },
    { path: "../../../public/assets/Spectral-SemiBoldItalic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-spectral",
  display: "swap",
  fallback: ["serif"],
  adjustFontFallback: "Times New Roman",
});

type CopyState =
  | { status: "idle" | "copying" | "copied" }
  | { status: "manual"; url: string };

function CopyLink() {
  const [copy, setCopy] = useState<CopyState>({ status: "idle" });

  useEffect(() => {
    if (copy.status !== "copied") return;
    const id = setTimeout(() => setCopy({ status: "idle" }), 2000);
    return () => clearTimeout(id);
  }, [copy]);

  async function copyLink() {
    const url = window.location.href;
    setCopy({ status: "copying" });
    try {
      await navigator.clipboard.writeText(url);
      setCopy({ status: "copied" });
    } catch {
      setCopy({ status: "manual", url });
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={copyLink}
        disabled={copy.status === "copying"}
        className="text-xs text-[color:var(--color-mid)] transition-colors hover:text-[color:var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 rounded-sm"
      >
        {copy.status === "copied" ? "copied" : copy.status === "copying" ? "copying…" : "copy link"}
      </button>
      <span role="status" className="sr-only">
        {copy.status === "copied" && "Link copied."}
        {copy.status === "manual" && "Automatic copy unavailable. Select and copy the link manually."}
      </span>
      {copy.status === "manual" && (
        <label className="flex w-56 max-w-[60vw] flex-col gap-1 text-xs text-[color:var(--color-mid)]">
          Copy link manually
          <input
            type="url"
            value={copy.url}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
            className="w-full rounded-sm border border-[color:var(--color-line)] bg-transparent px-2 py-1 text-[color:var(--color-text)] focus-visible:outline-2 focus-visible:outline-zinc-400"
          />
        </label>
      )}
    </div>
  );
}

export default function WritingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
      data-surface="paper"
      className={`${spectral.variable} relative min-h-screen bg-[color:var(--bg-base)] text-[color:var(--ink-fg)]`}
    >
      {/* Frosted top scrim over the clean reading surface. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-10 h-14 bg-[#faf9f6]/60 backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <ScrollProgress
        className="fixed top-0 z-20 h-0.5 bg-[color:var(--color-accent)]"
        springOptions={{ bounce: 0 }}
      />

      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <div className="flex items-center justify-between pt-8">
          <SoundLink
            href="/"
            sound="click"
            on="click"
            className="inline-flex items-center gap-1.5 text-xs text-[color:var(--color-mid)] hover:text-[color:var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 rounded-sm transition-colors duration-150"
          >
            <ArrowLeft size={14} weight="regular" aria-hidden />
            back
          </SoundLink>
          <CopyLink />
        </div>

        <article
          className="
            fade-in prose max-w-none pt-8
            font-[family-name:var(--font-spectral)] text-[16px] leading-[1.75]
            prose-p:text-[color:var(--ink-mid)]
            prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-[color:var(--ink-fg)]
            prose-h1:text-3xl prose-h1:lowercase prose-h1:mb-2
            prose-h2:mt-12 prose-h2:text-lg prose-h2:scroll-mt-24
            prose-h3:mt-8 prose-h3:text-base
            prose-a:text-[color:var(--ink-fg)] prose-a:font-normal prose-a:underline prose-a:decoration-dotted prose-a:decoration-current/30 prose-a:underline-offset-4 hover:prose-a:decoration-current/60
            prose-strong:text-[color:var(--ink-fg)] prose-strong:font-semibold
            prose-blockquote:border-l-2 prose-blockquote:border-[color:var(--color-line)] prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-[color:var(--ink-soft)]
            prose-li:marker:text-[color:var(--ink-soft)]
            prose-ol:text-[color:var(--ink-mid)] prose-ul:text-[color:var(--ink-mid)]
            prose-hr:border-[color:var(--color-line)]
            prose-code:font-mono prose-code:text-[0.85em] prose-code:text-[color:var(--ink-fg)]
          "
        >
          {children}
        </article>

        <Footer />
      </div>
    </main>
  );
}
