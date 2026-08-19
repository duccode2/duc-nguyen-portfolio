import Link from "next/link";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import SubProjectHub from "@/components/SubProjectHub";
import { site, subProjects } from "@/content/content";

export const metadata: Metadata = { title: "Social Content — Duc Nguyen" };

const channels = subProjects.filter((p) => p.parent === "art");

// Hub: Social Content breaks down into 5 channel-specific sub-projects,
// each with its own Overview / Vai trò / pages worked with / results /
// featured posts (see /work/art/[channel]).
export default function ArtPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/play" className="back">
        ← {site.nav.play}
      </Link>

      <div className="proj-head">
        <h1>{site.labels.art}</h1>
        <p className="meta">Ongoing · Multi Social Media</p>
      </div>

      <SubProjectHub base="/work/art" items={channels} />

      <SiteFooter />
    </main>
  );
}
