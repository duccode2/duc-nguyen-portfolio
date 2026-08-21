import Image from "next/image";
import Link from "next/link";
import type { SubProject, Bilingual } from "@/content/content";
import { T } from "@/components/T";

const LABELS: Record<"pages" | "results" | "posts", Bilingual> = {
  pages: { en: "Pages I've worked with", vi: "Các trang tôi từng làm việc cùng" },
  results: { en: "Notable results", vi: "Kết quả nổi bật" },
  posts: { en: "Featured posts", vi: "Bài viết nổi bật" },
};
const PAGES_PLACEHOLDER: Bilingual = { en: "Coming soon.", vi: "Đang cập nhật." };

// Detail page for one sub-project (a Social Content channel, a Media
// Production format): Overview, Vai trò, the pages/brands worked with,
// notable results, and featured posts — same five-part shape for every
// entry in content.ts, so this one component covers all of them.
export default function SubProjectDetail({ base, backLabel, item }: { base: string; backLabel: string; item: SubProject }) {
  return (
    <>
      <Link href={base} className="back">
        ← {backLabel}
      </Link>

      <div className="proj-head">
        <h1>
          <T value={item.title} />
        </h1>
        <p className="meta">
          <T value={item.role} />
        </p>
      </div>

      <div className="proj-overview">
        <p>
          <T value={item.overview} />
        </p>
      </div>

      {item.cases ? (
        <div className="case-grid">
          {item.cases.map((c) => {
            const body = (
              <>
                <div className="ph">
                  <Image
                    src={c.cover.src}
                    alt={c.client}
                    width={c.cover.w}
                    height={c.cover.h}
                    sizes="(max-width: 900px) 92vw, 500px"
                  />
                </div>
                <h3 className="case-client">{c.client}</h3>
                <p className="case-role">
                  <T value={c.role} />
                </p>
                <p className="case-brief">
                  <T value={c.brief} />
                </p>
              </>
            );
            return c.href ? (
              <a key={c.client} href={c.href} target="_blank" rel="noreferrer" className="case-card">
                {body}
              </a>
            ) : (
              <article key={c.client} className="case-card">
                {body}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="sub-gallery">
          {item.gallery.map((img, i) => (
            <div key={img.src} className="ph">
              <Image
                src={img.src}
                alt={`${item.title.en} — ${i + 1}`}
                width={img.w}
                height={img.h}
                sizes="(max-width: 900px) 92vw, 500px"
              />
            </div>
          ))}
        </div>
      )}

      <section className="cv">
        <h2 className="section-label">
          <T value={LABELS.pages} />
        </h2>
        <div className="cv-rows">
          {item.pages.length ? (
            item.pages.map((p) => {
              const label = p.followers ? (
                <>
                  {p.name} <span className="cv-row-meta">· {p.followers} followers</span>
                </>
              ) : (
                p.name
              );
              return p.href ? (
                <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="cv-row-simple cv-row-link">
                  {label}
                </a>
              ) : (
                <p key={p.name} className="cv-row-simple">
                  {label}
                </p>
              );
            })
          ) : (
            <p className="cv-row-simple placeholder">
              <T value={PAGES_PLACEHOLDER} />
            </p>
          )}
        </div>

        <h2 className="section-label">
          <T value={LABELS.results} />
        </h2>
        <div className="cv-rows">
          {item.results.map((r, i) => (
            <p key={i} className="cv-row-simple">
              <T value={r} />
            </p>
          ))}
        </div>

        <h2 className="section-label">
          <T value={LABELS.posts} />
        </h2>
        <div className="cv-rows">
          {item.posts.map((post, i) =>
            post.href ? (
              <a key={i} href={post.href} target="_blank" rel="noreferrer" className="cv-row-simple cv-row-link">
                <T value={post.title} />
              </a>
            ) : (
              <p key={i} className="cv-row-simple">
                <T value={post.title} />
              </p>
            )
          )}
        </div>
      </section>
    </>
  );
}
