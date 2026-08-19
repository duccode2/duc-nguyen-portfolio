import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { site, adsPlatforms, adsCaseStudies, type AdsPlatform } from "@/content/content";

export function generateStaticParams() {
  return adsPlatforms.map((p) => ({ platform: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform } = await params;
  const p = adsPlatforms.find((x) => x.slug === platform);
  return { title: p ? `${p.label} — Duc Nguyen` : "Duc Nguyen" };
}

// List of case studies for one platform (FB Ads / TikTok Ads / Shopee Ads
// / GG Ads) — links into /work/ads/[platform]/[case] for the full brief.
export default async function AdsPlatformPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform } = await params;
  const p = adsPlatforms.find((x) => x.slug === platform);
  if (!p) notFound();

  const cases = adsCaseStudies.filter((c) => c.platform === (platform as AdsPlatform));

  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/work/ads" className="back">
        ← {site.labels.ads}
      </Link>

      <div className="proj-head">
        <h1>{p.label}</h1>
      </div>

      {cases.length > 0 ? (
        <div className="play-list">
          {cases.map((c) => (
            <Link key={c.slug} href={`/work/ads/${platform}/${c.slug}`} className="play-card">
              <div className="thumb">
                <Image
                  src={c.images[0].src}
                  alt={`${c.client} — ${c.title}`}
                  fill
                  quality={60}
                  sizes="(max-width: 700px) 92vw, 420px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="cap">
                <span className="t">{c.client}</span>
                <span className="n">{c.title}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="cv-row-simple placeholder">Chưa có case study cho kênh này. Đang cập nhật.</p>
      )}

      <SiteFooter />
    </main>
  );
}
