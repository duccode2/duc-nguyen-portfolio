import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { T } from "@/components/T";
import { site, eventOverviewHeading, eventOverviewSkills, eventCaseStudies } from "@/content/content";

export const metadata: Metadata = { title: "Event Management — Duc Nguyen" };

// Hub: an Overview of the skill set, then one card per event case study
// (see /work/events/[event] for the Objective/Role/Scope/Responsibilities/
// Result + photo-gallery detail).
export default function EventsPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="play" />

      <Link href="/play" className="back">
        ← {site.nav.play}
      </Link>

      <div className="proj-head">
        <h1>{site.labels.events}</h1>
        <p className="meta">Ongoing · Brand Activation + Event Production</p>
      </div>

      <section className="event-overview">
        <h2 className="section-label">
          <T value={eventOverviewHeading} />
        </h2>
        <ul className="skill-list">
          {eventOverviewSkills.map((s, i) => (
            <li key={i}>
              <T value={s} />
            </li>
          ))}
        </ul>
      </section>

      <div className="play-list" style={{ marginTop: "clamp(48px, 8vh, 88px)" }}>
        {eventCaseStudies.map((e) => (
          <Link key={e.slug} href={`/work/events/${e.slug}`} className="play-card">
            <div className="thumb">
              <Image
                src={e.gallery[0].src}
                alt={e.title.en}
                fill
                quality={60}
                sizes="(max-width: 700px) 92vw, 420px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="cap">
              <span className="t">
                <T value={e.title} />
              </span>
              <span className="n">{e.category}</span>
            </div>
          </Link>
        ))}
      </div>

      <SiteFooter />
    </main>
  );
}
