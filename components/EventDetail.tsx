import Image from "next/image";
import type { EventCaseStudy } from "@/content/content";
import { T } from "@/components/T";

// One event case study: left column is the Objective / My Role / Scope /
// Key Responsibilities / Result brief, right column is the 3-5 real photos
// for that event (overview, booth/backdrop, attendees, activation, team).
export default function EventDetail({ item }: { item: EventCaseStudy }) {
  return (
    <>
      <div className="proj-head">
        <p className="event-eyebrow">{item.category}</p>
        <h1>
          <T value={item.title} />
        </h1>
      </div>

      <div className="event-layout">
        <div className="event-info">
          <div className="event-field">
            <h3>Objective</h3>
            <p>
              <T value={item.objective} />
            </p>
          </div>

          <div className="event-field">
            <h3>My Role</h3>
            <p>
              <T value={item.role} />
            </p>
          </div>

          <div className="event-field">
            <h3>Scope</h3>
            <p>{item.scope}</p>
          </div>

          <div className="event-field">
            <h3>Key Responsibilities</h3>
            <ul>
              {item.responsibilities.map((r, i) => (
                <li key={i}>
                  <T value={r} />
                </li>
              ))}
            </ul>
          </div>

          <div className="event-field">
            <h3>Result</h3>
            <ul>
              {item.results.map((r, i) => (
                <li key={i}>
                  <T value={r} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="event-gallery">
          {item.gallery.map((img) => (
            <figure key={img.src}>
              <div className="ph">
                <Image src={img.src} alt={img.caption.en} width={img.w} height={img.h} sizes="(max-width: 900px) 92vw, 500px" />
              </div>
              <figcaption>
                <T value={img.caption} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
