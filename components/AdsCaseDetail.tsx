import Image from "next/image";
import type { AdsCaseStudy, MetricRow } from "@/content/content";

// Horizontal, bordered grid — COLS metrics per row (label over value in
// each bordered cell) instead of one metric per row, so a 12-17 row list
// collapses to 4-6 rows and reads like a real spreadsheet, not a long list.
const COLS = 3;
function MetricsTable({ rows }: { rows: MetricRow[] }) {
  const lines: MetricRow[][] = [];
  for (let i = 0; i < rows.length; i += COLS) lines.push(rows.slice(i, i + COLS));
  return (
    <table className="ads-table">
      <tbody>
        {lines.map((line, i) => (
          <tr key={i}>
            {line.map((m, j) => (
              <td key={j}>
                <span className="k">{m.label}</span>
                <span className="v">{m.value}</span>
              </td>
            ))}
            {line.length < COLS &&
              Array.from({ length: COLS - line.length }).map((_, j) => <td key={`pad-${j}`} className="ads-table-pad" />)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Renders one ads/performance case study. Content here is Vietnamese-only
// (the source material Duc supplied wasn't translated) — every other page
// on the site toggles EN/VI, this one intentionally doesn't yet.
export default function AdsCaseDetail({ item }: { item: AdsCaseStudy }) {
  return (
    <>
      <div className="proj-head">
        <p className="event-eyebrow">{item.platformLabel}</p>
        <h1>{item.title}</h1>
        <p className="meta">{item.client}</p>
      </div>

      <div className="proj-fig">
        <Image
          src={item.images[0].src}
          alt={`${item.client} — ${item.title}`}
          width={item.images[0].w}
          height={item.images[0].h}
          sizes="(max-width: 640px) 92vw, 800px"
          priority
        />
      </div>

      {item.images.length > 1 && (
        <div className="ads-gallery">
          {item.images.slice(1).map((img, i) => (
            <div key={img.src} className="ph">
              <Image
                src={img.src}
                alt={`${item.client} — ${item.title} — ${i + 2}`}
                width={img.w}
                height={img.h}
                sizes="(max-width: 900px) 92vw, 500px"
              />
            </div>
          ))}
        </div>
      )}

      <div className="proj-meta-grid">
        <div>
          <p className="k">Platform</p>
          <p className="v">{item.platformLabel}</p>
        </div>
        <div>
          <p className="k">Budget</p>
          <p className="v">{item.budget}</p>
        </div>
        <div>
          <p className="k">Objective</p>
          <p className="v">{item.objective}</p>
        </div>
      </div>

      {item.sections.map((s, i) => (
        <section key={i} className="ads-section">
          <h2 className="section-label">{s.heading}</h2>

          {s.body?.map((p, j) => <p key={j}>{p}</p>)}

          {s.bullets && (
            <ul className="ads-bullets">
              {s.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}

          {s.funnel && (
            <div className="ads-funnel">
              {s.funnel.map((stage, j) => (
                <div key={j} className="ads-funnel-stage">
                  <div className="ads-funnel-value">{stage.value}</div>
                  <div className="ads-funnel-label">{stage.label}</div>
                  {stage.note && <div className="ads-funnel-note">{stage.note}</div>}
                </div>
              ))}
            </div>
          )}

          {s.metrics && s.metrics.length > 0 && <MetricsTable rows={s.metrics} />}

          {s.groups?.map((g, j) => (
            <div key={j} className="ads-group">
              <p className="ads-group-name">{g.name}</p>
              {g.metrics.length > 0 && <MetricsTable rows={g.metrics} />}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
