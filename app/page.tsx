import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata, siteDescription } from "@/lib/metadata";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PageShell } from "@/components/layout/PageShell";
import { SignatureName } from "@/components/home/SignatureName";
// import { Polaroids, type Photo } from "@/components/home/Polaroids";
import { WorkCarousel, type WorkItem } from "@/components/home/WorkCarousel";
import { CommitGraph } from "@/components/home/CommitGraph";
import { SoundToggle } from "@/components/home/SoundToggle";
import { Footer } from "@/components/home/Footer";
import { TRexGame } from "@/components/home/TRexGame";
import { SimpleRow as Row } from "@/components/home/SimpleRow";
import { SoundLink } from "@/components/ui/SoundLink";
import { ScrambledText } from "@/components/ui/ScrambledText";
// import photos from "@/content/photos.json";
import work from "@/content/work.json";
import experience from "@/content/experience.json";
import { essays } from "@/content/essays";
import experiments from "@/content/experiments.json";
import socials from "@/content/socials.json";

// const photoItems = photos as Photo[];
const workItems = work as WorkItem[];

export const metadata: Metadata = pageMetadata({
  title: "Sarthak Verma",
  description: siteDescription,
  path: "/",
});

const linkClass =
  "underline decoration-dotted decoration-current/30 underline-offset-4 text-[color:var(--ink-fg)] hover:decoration-current/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 rounded-sm";
const unavailableLinkClass = `${linkClass} pointer-events-none opacity-20`;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-handwritten text-lg text-[color:var(--ink-soft)] mb-3 lowercase">
      {children}
    </h2>
  );
}


export default function Home() {
  return (
    <PageShell>
      <SoundToggle />
      <main className="relative min-h-screen text-[color:var(--ink-fg)]">
        <h1 className="sr-only">Sarthak Verma</h1>
        <div className="max-w-xl mx-auto px-6 py-16">
          {/* 1. Wordmark: signature drawn on like live handwriting */}
          <div className="fade-in flex flex-wrap items-center gap-x-4 gap-y-2 text-[color:var(--ink-fg)]" style={{ animationDelay: "0ms" }}>
            <SignatureName />
          </div>

          {/* 2. Subheading: role line under the name */}
          <p
            className="fade-in mt-3 text-sm text-[color:var(--ink-soft)]"
            style={{ animationDelay: "30ms" }}
          >
            Currently building{" "}
            <SoundLink
              href="https://calls.money"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              calls.money
            </SoundLink>
            {" & "}
            <SoundLink
              href="https://gigaprowl.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              gigaprowl
            </SoundLink>
            {" · "}
            <SoundLink
              href="https://drive.google.com/file/d/1i1EyfEH8r4ocQcDc3wP1s0H5a-8cWzYG/view"
              target="_blank"
              rel="noopener noreferrer"
              sound="click"
              on="click"
              className={`inline-flex items-center gap-0.5 ${linkClass}`}
            >
              Resume
              <ArrowUpRightIcon size={11} weight="regular" aria-hidden className="translate-y-[1px]" />
            </SoundLink>
          </p>

          {/* 3. Intro */}
          <p
            className="fade-in mt-6 text-pretty text-sm leading-relaxed text-[color:var(--ink-mid)]"
            style={{ animationDelay: "50ms" }}
          >
            I&rsquo;m a senior engineer and founder with ~5 years taking DeFi
            and AI products 0→1. I&rsquo;ve built RWA products, perp DEXes, and
            an agentic DeFi aggregator. I build across the stack and like
            owning both engineering and product decisions. I also co-hosted{" "}
            <SoundLink
              href="https://vynehouse.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Vyne House
            </SoundLink>
            , a 3-week builder residency in Goa within Edge City.
          </p>
          <p
            className="fade-in mt-4 text-pretty text-sm leading-relaxed text-[color:var(--ink-mid)]"
            style={{ animationDelay: "50ms" }}
          >
            Away from code, I degen and play poker.
          </p>
          <p
            className="fade-in mt-4 text-pretty text-sm leading-relaxed text-[color:var(--ink-mid)]"
            style={{ animationDelay: "50ms" }}
          >
            Reach out on{" "}
            <SoundLink
              href="https://t.me/sarthakxv"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Telegram
            </SoundLink>{" "}
            or{" "}
            <SoundLink
              href="https://x.com/0xSarthak"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              X
            </SoundLink>
            .
          </p>

          {/* 4. Featured card: work carousel + commit graph */}
          <div className="fade-in mt-12 flex flex-col gap-6" style={{ animationDelay: "100ms" }}>
            <WorkCarousel items={workItems} />
            <CommitGraph />
          </div>

          {/* 5. Teams */}
          <section className="fade-in mt-12" style={{ animationDelay: "150ms" }}>
            <SectionLabel>teams</SectionLabel>
            <ul className="focus-list flex flex-col">
              {experience.map((item) => (
                <Row
                  key={item.role + (item.company ?? "")}
                  left={
                    <>
                      {item.role}
                      {item.company && (
                        <>
                          {" · "}
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={linkClass}
                            >
                              {item.company}
                            </a>
                          ) : (
                            <span className="underline decoration-dotted decoration-current/30 underline-offset-4">
                              {item.company}
                            </span>
                          )}
                        </>
                      )}
                    </>
                  }
                  right={<ScrambledText className="font-departure text-xs">{item.date}</ScrambledText>}
                />
              ))}
            </ul>
          </section>

          {/* 6. Experiments */}
          <section className="fade-in mt-12" style={{ animationDelay: "200ms" }}>
            <SectionLabel>experiments</SectionLabel>
            <ul className="focus-list flex flex-col">
              {experiments.map((item) => (
                <Row
                  key={item.title}
                  left={<span className="text-[color:var(--ink-fg)]">{item.title}</span>}
                  right={
                    <span className="inline-flex gap-3">
                      {"github" in item && item.github ? (
                        <a href={item.github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${item.title} on GitHub`}>
                          github
                        </a>
                      ) : item.href !== "/stash" && (
                        <span role="link" aria-disabled="true" className={unavailableLinkClass}>github</span>
                      )}
                      {"href" in item && item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          view
                        </a>
                      ) : (
                        <span role="link" aria-disabled="true" className={unavailableLinkClass}>view</span>
                      )}
                    </span>
                  }
                />
              ))}
              <Row
                left={<span className="text-[color:var(--ink-fg)]">curated supply</span>}
                right={<SoundLink href="/curated" target="_blank" rel="noopener noreferrer" sound="click" on="click" className={linkClass}>view</SoundLink>}
              />
            </ul>
          </section>

          {/* 7. Writing: label links to the full essays index */}
          <section className="fade-in mt-12" style={{ animationDelay: "250ms" }}>
            <h2 className="font-handwritten text-lg text-[color:var(--ink-soft)] mb-3 lowercase">
              <SoundLink
                href="/writing"
                sound="click"
                on="click"
                className="inline-flex items-center gap-1 hover:text-[color:var(--ink-mid)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 rounded-sm"
              >
                writing
                <ArrowUpRightIcon size={13} weight="regular" aria-hidden className="translate-y-[1px]" />
              </SoundLink>
            </h2>
            <ul className="focus-list flex flex-col">
              {essays.map((essay) => (
                <Row
                  key={essay.slug}
                  left={
                    <a href={essay.href} className={linkClass}>
                      {essay.title}
                    </a>
                  }
                  right={<ScrambledText className="font-departure text-xs">{essay.year}</ScrambledText>}
                />
              ))}
            </ul>
          </section>

          {/* 8. Pictures: temporarily hidden, will add pictures later */}
          {/* <section className="fade-in mt-12" style={{ animationDelay: "300ms" }}>
            <SectionLabel>pictures</SectionLabel>
            <Polaroids photos={photoItems} />
          </section> */}

          {/* 9. Elsewhere */}
          <section className="fade-in mt-12" style={{ animationDelay: "350ms" }}>
            <SectionLabel>elsewhere</SectionLabel>
            <p className="text-sm text-[color:var(--ink-mid)] leading-relaxed">
              find me on{" "}
              {socials.profiles.map((profile, i) => (
                <span key={profile.label}>
                  <SoundLink
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {profile.label}
                  </SoundLink>
                  {i < socials.profiles.length - 1 ? ", " : ""}
                </span>
              ))}
              , or reach me at{" "}
              <SoundLink href={`mailto:${socials.email}`} className={linkClass}>
                {socials.email}
              </SoundLink>
              .
            </p>
          </section>

          <Footer />
          <TRexGame />
        </div>
      </main>
    </PageShell>
  );
}
