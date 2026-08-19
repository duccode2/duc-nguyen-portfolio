import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import SubProjectDetail from "@/components/SubProjectDetail";
import { subProjects } from "@/content/content";

const channels = subProjects.filter((p) => p.parent === "art");

export function generateStaticParams() {
  return channels.map((p) => ({ channel: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ channel: string }>;
}): Promise<Metadata> {
  const { channel } = await params;
  const p = channels.find((x) => x.slug === channel);
  return { title: p ? `${p.title.en} — Duc Nguyen` : "Duc Nguyen" };
}

export default async function SocialChannelPage({
  params,
}: {
  params: Promise<{ channel: string }>;
}) {
  const { channel } = await params;
  const p = channels.find((x) => x.slug === channel);
  if (!p) notFound();

  return (
    <main id="main" className="page">
      <SiteNav active="play" />
      <SubProjectDetail base="/work/art" backLabel="Social Content" item={p} />
      <SiteFooter />
    </main>
  );
}
