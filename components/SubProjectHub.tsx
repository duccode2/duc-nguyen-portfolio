import Link from "next/link";
import Image from "next/image";
import type { SubProject } from "@/content/content";
import { T } from "@/components/T";

// Card grid for a service's sub-projects (Social Content's 5 channels,
// Media Production's 3 formats) — same visual language as the /play index
// cards, just scoped to one parent service instead of a whole category.
export default function SubProjectHub({
  base,
  items,
}: {
  base: string; // e.g. "/work/art" — links become `${base}/${slug}`
  items: SubProject[];
}) {
  return (
    <div className="play-list">
      {items.map((p) => (
        <Link key={p.slug} href={`${base}/${p.slug}`} className="play-card">
          <div className="thumb">
            <Image
              src={p.thumb}
              alt={p.title.en}
              fill
              quality={60}
              sizes="(max-width: 700px) 92vw, 420px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="cap">
            <span className="t">
              <T value={p.title} />
            </span>
            <span className="n">
              <T value={p.role} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
