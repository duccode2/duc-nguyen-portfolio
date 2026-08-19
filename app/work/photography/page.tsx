import Link from "next/link";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import SubProjectHub from "@/components/SubProjectHub";
import { site, subProjects } from "@/content/content";

export const metadata: Metadata = { title: "Media Production — Duc Nguyen" };

const formats = subProjects.filter((p) => p.parent === "photography");

// Hub: Media Production breaks down into 3 format-specific sub-projects,
// each with its own Overview / Vai trò / pages worked with / results /
// featured posts (see /work/photography/[channel]).
export default function PhotographyPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/play" className="back">
        ← {site.nav.play}
      </Link>

      <div className="proj-head">
        <h1>{site.labels.photography}</h1>
        <p className="meta">Ongoing · Livestream Services + Media Production</p>
      </div>

      <SubProjectHub base="/work/photography" items={formats} />

      <SiteFooter />
    </main>
  );
}
