import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { site, adsPlatforms, adsCaseStudies } from "@/content/content";

export const metadata: Metadata = { title: "Digital Ads / Performance — Duc Nguyen" };

// Hub: 4 platform cards (FB Ads / TikTok Ads / Shopee Ads / GG Ads), each
// linking to its own list of case studies (see /work/ads/[platform]).
export default function AdsPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/play" className="back">
        ← {site.nav.play}
      </Link>

      <div className="proj-head">
        <h1>{site.labels.ads}</h1>
        <p className="meta">Ongoing · Multi Social Ads</p>
      </div>

      <div className="play-list">
        {adsPlatforms.map((p) => {
          const count = adsCaseStudies.filter((c) => c.platform === p.slug).length;
          return (
            <Link key={p.slug} href={`/work/ads/${p.slug}`} className="play-card">
              <div className="thumb">
                <Image
                  src={p.thumb.src}
                  alt={p.label}
                  fill
                  quality={60}
                  sizes="(max-width: 700px) 92vw, 420px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="cap">
                <span className="t">{p.label}</span>
                <span className="n">{count > 0 ? `${count} case ${count > 1 ? "studies" : "study"}` : "Coming soon"}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <SiteFooter />
    </main>
  );
}
