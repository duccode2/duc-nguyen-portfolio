import Link from "next/link";
import { T } from "@/components/T";
import { site, about } from "@/content/content";

// Michelle-style footer: hairline rule, © line left, two link columns right
// (contact + site). Dark pages restyle automatically via the CSS variables.
// Real content adds two more lines beneath the (bilingual) tagline: a plain
// expertise line and a stylized all-caps copyright line — both identical in
// either language, so they render as plain strings, not <T>.
export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="site-foot-lines">
        <p className="site-foot-c site-foot-expertise">{site.footerExpertise}</p>
        <p className="site-foot-c site-foot-copyright">{site.footerCopyright}</p>
        <p className="site-foot-c site-foot-disclaimer">
          <T value={site.footerDisclaimer} />
        </p>
      </div>
      <nav className="site-foot-cols" aria-label="footer">
        <div>
          {about.socials.map((s) => (
            <a
              key={s.type}
              href={s.href}
              target={s.type === "email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
        <div>
          <Link href="/">Home</Link>
          <a href="/#projects">Work</a>
          <Link href="/play">Play</Link>
          <Link href="/about">About</Link>
          <Link href="/inspiration">Inspiration</Link>
        </div>
      </nav>
    </footer>
  );
}
