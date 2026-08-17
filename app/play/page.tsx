import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Reel from "@/components/Reel";
import { T } from "@/components/T";
import { playSections } from "@/content/content";

export const metadata: Metadata = { title: "Play — Duc Nguyen" };

// Play, in categories: visual explorations and engineering. Static apps
// live under /public/play and open directly; external sites open in a new
// tab. (The reference site had a third "Internet Artifacts" section of
// links to the real author's own live products — dropped here, see
// content/content.ts for the note.)
export default function PlayPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      {playSections.map((s) => (
        <section key={s.label.en} className="play-section">
          <h2 className="section-label">
            <T value={s.label} />
          </h2>
          <div className="play-list">
            {s.cards.map((c) => {
              const external = c.href.startsWith("http");
              return (
                <Link
                  key={c.href}
                  href={c.href}
                  className="play-card"
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <div className="thumb">
                    {c.reel ? (
                      <Reel src={c.reel} poster={c.thumb} />
                    ) : (
                      <Image
                        // alt stays English: this page is a Server Component
                        // (no useLang() available) and the localized text is
                        // already rendered visibly right below via <T>
                        src={c.thumb}
                        alt={c.title.en}
                        fill
                        quality={60}
                        sizes="(max-width: 700px) 92vw, 420px"
                        style={{ objectFit: "cover" }}
                      />
                    )}
                  </div>
                  <div className="cap">
                    <span className="t">
                      <T value={c.title} />
                    </span>
                    <span className="n">
                      <T value={c.note} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <SiteFooter />
    </main>
  );
}
