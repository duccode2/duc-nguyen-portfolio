import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import EventDetail from "@/components/EventDetail";
import { site, eventCaseStudies } from "@/content/content";

export function generateStaticParams() {
  return eventCaseStudies.map((e) => ({ event: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ event: string }>;
}): Promise<Metadata> {
  const { event } = await params;
  const e = eventCaseStudies.find((x) => x.slug === event);
  return { title: e ? `${e.title.en} — Duc Nguyen` : "Duc Nguyen" };
}

export default async function EventCasePage({
  params,
}: {
  params: Promise<{ event: string }>;
}) {
  const { event } = await params;
  const e = eventCaseStudies.find((x) => x.slug === event);
  if (!e) notFound();

  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/work/events" className="back">
        ← {site.labels.events}
      </Link>

      <EventDetail item={e} />

      <SiteFooter />
    </main>
  );
}
