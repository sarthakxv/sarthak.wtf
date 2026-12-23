import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { SoundLink } from "@/components/ui/SoundLink";
import { depthSrc, normalSrc, type CuratedItem } from "@/lib/curated";
import { CuratedPreview } from "./CuratedPreview";
import { IndexList } from "./IndexList";
import { SpecSheet } from "./SpecSheet";

export function CuratedView({ item }: { item?: CuratedItem }) {
  return (
    <main className="relative min-h-screen" style={{ background: "var(--bg-base)" }}>
      {item && (
        <CuratedPreview
          key={item.slug}
          name={item.name}
          textures={[item.image, depthSrc(item), normalSrc(item)]}
        />
      )}

      <div className="relative z-10 mx-auto max-w-xl px-6 py-16">
        <SoundLink
          href={item ? "/curated" : "/"}
          scroll={false}
          sound="click"
          on="click"
          className="inline-flex items-center gap-1.5 font-departure text-xs text-[color:var(--ink-soft)] hover:text-[color:var(--ink-fg)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 rounded-sm"
        >
          <ArrowLeftIcon size={14} weight="regular" aria-hidden />
          {item ? "index" : "back"}
        </SoundLink>

        <h1 className="mt-8 font-departure text-lg lowercase tracking-wide text-[color:var(--ink-fg)]">
          curated / supply
        </h1>

        {item ? (
          <div className="mt-[55vh]">
            <SpecSheet item={item} />
          </div>
        ) : (
          <div className="mt-10">
            <IndexList />
          </div>
        )}
      </div>
    </main>
  );
}
