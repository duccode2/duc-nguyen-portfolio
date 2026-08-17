import Image from "next/image";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { T } from "@/components/T";
import {
  site,
  about,
  stats,
  capabilities,
  capabilitiesLabel,
  testimonials,
  testimonialsLabel,
} from "@/content/content";

export const metadata: Metadata = { title: "About — Duc Nguyen" };

// About: the bio (left) with the headshot centered beside it.
export default function AboutPage() {
  return (
    <main id="main" className="page">
      <SiteNav active="about" />

      <section className="about about-page">
        <div className="about-text">
          {about.bio.map((seg, i) =>
            seg.href ? (
              <p key={i} className="bio">
                <a href={seg.href} target="_blank" rel="noreferrer" className="bio-link">
                  <T value={seg.text} />
                </a>
              </p>
            ) : (
              <p key={i} className="bio">
                <T value={seg.text} />
              </p>
            )
          )}
        </div>
        <div className="headshot">
          <Image
            src={about.headshot.src}
            alt={site.name}
            width={about.headshot.w}
            height={about.headshot.h}
            sizes="(max-width: 560px) 96px, 132px"
          />
        </div>
      </section>

      <section className="stats-row">
        {stats.map((s) => (
          <div key={s.number + s.label.en} className="stat">
            <span className="stat-number">{s.number}</span>
            <span className="stat-label">
              <T value={s.label} />
            </span>
          </div>
        ))}
      </section>

      <section className="capabilities">
        <h2 className="section-label">
          <T value={capabilitiesLabel} />
        </h2>
        <div className="capability-groups">
          {capabilities.map((g) => (
            <div key={g.title.en} className="capability-group">
              <h3 className="capability-title">
                <T value={g.title} />
              </h3>
              <ul className="capability-list">
                {g.items.map((item) => (
                  <li key={item.en}>
                    <T value={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <h2 className="section-label">
          <T value={testimonialsLabel} />
        </h2>
        <div className="testimonial-list">
          {testimonials.map((t) => (
            <blockquote key={t.name.en} className="testimonial">
              <p className="testimonial-quote">
                “<T value={t.quote} />”
              </p>
              <footer className="testimonial-attribution">
                <span className="testimonial-name">
                  <T value={t.name} />
                </span>{" "}
                · <T value={t.role} />
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
