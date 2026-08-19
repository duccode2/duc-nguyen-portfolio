import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import AdsCaseDetail from "@/components/AdsCaseDetail";
import { adsPlatforms, adsCaseStudies, type AdsPlatform } from "@/content/content";

export function generateStaticParams() {
  return adsCaseStudies.map((c) => ({ platform: c.platform, case: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string; case: string }>;
}): Promise<Metadata> {
  const { case: slug } = await params;
  const c = adsCaseStudies.find((x) => x.slug === slug);
  return { title: c ? `${c.client} — ${c.title} — Duc Nguyen` : "Duc Nguyen" };
}

export default async function AdsCasePage({
  params,
}: {
  params: Promise<{ platform: string; case: string }>;
}) {
  const { platform, case: slug } = await params;
  const p = adsPlatforms.find((x) => x.slug === platform);
  const c = adsCaseStudies.find((x) => x.slug === slug && x.platform === (platform as AdsPlatform));
  if (!p || !c) notFound();

  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href={`/work/ads/${platform}`} className="back">
        ← {p.label}
      </Link>

      <AdsCaseDetail item={c} />

      <SiteFooter />
    </main>
  );
}
