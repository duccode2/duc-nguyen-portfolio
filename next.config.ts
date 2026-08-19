import type { NextConfig } from "next";
import { fileURLToPath } from "url";
import { dirname } from "path";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  agentRules: false,
  // pin tracing to THIS project — a stray ~/package-lock.json otherwise makes
  // Next infer the home dir as the workspace root (breaks dev HMR + deploys)
  outputFileTracingRoot: projectRoot,
  // serve AVIF where supported (smaller than WebP), WebP otherwise; cache
  // optimized variants for 31 days so repeat loads hit the CDN, not the
  // optimizer (the default TTL re-transforms far too often)
  images: {
    formats: ["image/avif", "image/webp"],
    // 31 days. NOTE: the optimizer keys its cache on the image URL, not on
    // the file's contents — so REPLACING a file in public/ without renaming
    // it keeps serving the old optimized variants (in dev these live in
    // .next/dev/cache/images, NOT .next/cache/images). After swapping any
    // photo in place, delete that folder and restart, or the site will keep
    // showing the previous crop.
    minimumCacheTTL: 2678400,
    // every quality value actually passed to next/image in this project:
    // 75 is the default (unset quality prop), 60 is hub-card thumbnails,
    // 50 is the Sketchbook's mobile variant — Next 16 rejects any value
    // not listed here, which was silently degrading those three call sites
    qualities: [50, 60, 75],
    // every placeholder asset in this project is a locally-generated,
    // script-free SVG — next/image blocks SVG sources by default (they can
    // carry inline scripts), so allow them explicitly with a strict CSP
    // rather than reaching for `unoptimized` on every <Image>
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // /work has no index page of its own — its content lives in the home
  // page's #projects section
  async redirects() {
    return [{ source: "/work", destination: "/#projects", permanent: false }];
  },
};

export default nextConfig;
