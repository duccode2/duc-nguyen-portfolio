"use client";

import { Fragment } from "react";
import Image from "next/image";
import CardFan from "@/components/CardFan";
import TweetEmbed from "@/components/TweetEmbed";
import { useLang } from "@/components/LangProvider";
import { pickLang } from "@/components/T";
import { cardSetDemo, type Project } from "@/content/content";

// The case study itself — rendered inside the project card. Writing lives
// in content/content.ts (body + study arrays, all Bilingual now). This
// component is a client leaf ("use client") rather than staying a server
// component: besides the visible headings/paragraphs, it also needs raw
// localized strings for <Image alt> and list keys, which only a component
// with its own useLang() can produce without extra wrapper components.
export default function ProjectArticle({ p }: { p: Project }) {
  const { lang } = useLang();
  const t = (v: { en: string; vi: string }) => pickLang(lang, v);

  const [hero, ...rest] = p.images;
  const title = t(p.title);
  // "Overview" / "Year" / "Type" / "Links" are UI chrome labels hardcoded in
  // this component (not part of content.ts), so they stay plain English —
  // only the writing that comes from content.ts (study headings/body) is
  // translated here.
  const sections: { heading: string; body: string[]; list?: string[] }[] = [
    { heading: "Overview", body: p.body.map(t), list: p.list },
    ...(p.study ?? []).map((s) => ({ heading: t(s.heading), body: s.body.map(t) })),
  ];
  const leftover = rest.slice(sections.length);

  return (
    <article className="proj">
      <div className="proj-head">
        <h1>{title}</h1>
      </div>

      {/* meta columns: year / type / links */}
      <div className="proj-meta-grid">
        <div>
          <p className="k">Year</p>
          <p className="v">{p.year}</p>
        </div>
        <div>
          <p className="k">Type</p>
          <p className="v">{t(p.tag)}</p>
        </div>
        {p.links && (
          <div>
            <p className="k">Links</p>
            <p className="v proj-links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </p>
          </div>
        )}
      </div>

      {p.slug === "project-two" && <CardFan back={cardSetDemo.back} faces={cardSetDemo.faces} />}

      {p.tweet ? (
        <TweetEmbed url={p.tweet} />
      ) : (
        hero && (
          <div className="proj-fig">
            <Image src={hero.src} alt={title} width={hero.w} height={hero.h} sizes="(max-width: 640px) 92vw, 800px" />
          </div>
        )
      )}

      {sections.map((s, i) => (
        <Fragment key={i}>
          <section className="split">
            <h2 className="study-h">{s.heading}</h2>
            <div className="split-body">
              {s.body.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          {rest[i] && (
            <div className={rest[i].h > rest[i].w * 1.15 ? "proj-fig proj-fig--tall" : "proj-fig"}>
              <Image
                src={rest[i].src}
                alt={title}
                width={rest[i].w}
                height={rest[i].h}
                sizes="(max-width: 640px) 92vw, 800px"
              />
            </div>
          )}
        </Fragment>
      ))}

      {leftover.length > 0 && (
        <div className="proj-images">
          {leftover.map((img) => (
            <div key={img.src} className="ph">
              <Image src={img.src} alt={title} width={img.w} height={img.h} sizes="(max-width: 640px) 92vw, 640px" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
