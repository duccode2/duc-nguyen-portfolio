"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SketchPage } from "@/content/content";
import { useLang } from "@/components/LangProvider";
import { pickLang } from "@/components/T";

// Sketchbook page-turn: each PNG is one full spread. Turning forward folds
// the right half over the center spine (3D rotateY); its back face reveals
// the left half of the next spread, while the next spread's right half sits
// beneath. Turning back mirrors the fold from the left. It loops at either
// end. Flips are interruptible — a tap mid-turn finalizes the current fold
// and immediately starts the next, so every tap registers.
//
// The turning leaf is built from STRIP_COUNT nested strips rather than one
// flat panel, so it bends along its width instead of pivoting like a stiff
// door. The whole leaf swings as ONE rotation (--tt on .sb-curl) and the
// curve comes from each nested strip adding a small constant --td on top
// of its parent's — so the sheet fans around the swing angle by +/-BETA,
// and since JS scales that spread by sin(pi*t) it is genuinely flat at
// both ends of a turn and most curved halfway through.
//
// Everything is driven from ONE rAF loop (see applyTurn / tick below),
// never a CSS transition: dragging needs 1:1 tracking with the pointer
// anyway, and a registered <number> custom property transitioning across
// this many nested elements measured out to firing transitionend at
// elapsedTime~0 in testing (a real browser quirk). The same loop also
// writes each strip's lighting, the cast-shadow lift, and the caption
// crossfade, so a dragged page and an animated one always agree.
type Flip = {
  id: number;
  dir: "next" | "prev";
  from: number;
  to: number;
  dur?: number; // riffle only: seconds for this turn
  bell?: number; // riffle only: 0..1 speed curve (drives the motion blur tier)
  viaDrag?: boolean; // pointer is driving --turn live; don't auto-animate on mount
};

const STRIP_COUNT = 16;
// Peak curl of the arc, in radians. The leaf's strips fan out around the
// main swing angle by ±BETA, and BETA itself is scaled by sin(pi*t) — so
// the sheet is dead FLAT at both ends of a turn and most curved halfway
// through, the way paper actually behaves. (The previous build fanned the
// strips across a fixed 0..180deg spread, which left a landed page still
// visibly folded at rest instead of lying flat.)
const BETA = 0.6;

function Half({
  page,
  side,
  q,
  sync,
}: {
  page: SketchPage;
  side: "left" | "right";
  q?: number;
  sync?: boolean;
}) {
  return (
    <Image
      src={page.src}
      alt=""
      width={page.w}
      height={page.h}
      sizes="(max-width: 920px) 94vw, 860px"
      quality={q}
      // mobile: paint in the same frame as mount/src-swap (the bitmaps are
      // pre-decoded, so this never actually blocks)
      decoding={sync ? "sync" : undefined}
      draggable={false}
      className={`sb-half-img ${side}`}
    />
  );
}

// One slice of the spread, positioned in real rendered pixels so the math
// stays simple: the source image is displayed at 1:1 with the book
// (bookWidth px wide) and shifted left so the strip's own box — which
// already sits at the right x-offset by normal box flow — reveals exactly
// its slice. `half` picks which side of the spread this slice reads from;
// `i` is the strip's position within that half (0 = spine-adjacent).
const BLEED = 1.1;
function StripFace({
  page,
  half,
  dir,
  i,
  bookWidth,
  q,
  sync,
}: {
  page: SketchPage;
  half: "left" | "right";
  dir: "next" | "prev";
  i: number;
  bookWidth: number;
  q?: number;
  sync?: boolean;
}) {
  // Each slice bleeds BLEED px under its neighbour. Two adjacent strips
  // are rotated relative to each other, so their shared edge is a wedge —
  // without the overlap that wedge shows through as a hairline down the
  // whole curve. `prev` chains leftward, so its clip is anchored right and
  // the artwork shifts by the same amount to stay registered.
  const stripPx = bookWidth / (2 * STRIP_COUNT) + BLEED;
  const sourceX0 = half === "right" ? 640 + i * (640 / STRIP_COUNT) : 640 - (i + 1) * (640 / STRIP_COUNT);
  const scale = bookWidth / 1280;
  return (
    <span className="sb-strip-clip" style={{ width: stripPx }}>
      <Image
        src={page.src}
        alt=""
        width={page.w}
        height={page.h}
        quality={q}
        decoding={sync ? "sync" : undefined}
        draggable={false}
        className="sb-strip-img"
        style={{ width: bookWidth, left: (dir === "prev" ? BLEED : 0) - sourceX0 * scale }}
      />
    </span>
  );
}

function CurlStrip({
  index,
  dir,
  fromPage,
  toPage,
  bookWidth,
  q,
  sync,
  register,
}: {
  index: number;
  dir: "next" | "prev";
  fromPage: SketchPage;
  toPage: SketchPage;
  bookWidth: number;
  q?: number;
  sync?: boolean;
  register: (i: number, el: HTMLDivElement | null) => void;
}) {
  const frontHalf = dir === "next" ? "right" : "left";
  const backHalf = dir === "next" ? "left" : "right";
  // every strip after the root defaults to width:100% of its parent — which
  // is already exactly one strip wide, since that parent went through this
  // same sizing. The ROOT strip's parent is the undivided .sb-curl, so only
  // it needs an explicit 1/STRIP_COUNT width; without this the whole chain
  // was rooted from a full-half-width box and every nested strip landed
  // one flap-width too far right (read as garbled, overlapping page text).
  const style: React.CSSProperties | undefined =
    index === 0 ? { width: `${100 / STRIP_COUNT}%` } : undefined;
  const isEdge = index === STRIP_COUNT - 1;
  return (
    <div
      className={`sb-strip${isEdge ? " sb-strip-edge" : ""}`}
      style={style}
      ref={(el) => register(index, el)}
    >
      {/* .sb-sh is this strip's own shading, .sb-gl the light it catches —
          both driven per frame from --a1/--a2/--lit set on the strip */}
      <span className="sb-strip-face front">
        <StripFace page={fromPage} half={frontHalf} dir={dir} i={index} bookWidth={bookWidth} q={q} sync={sync} />
        <span className="sb-sh" />
        <span className="sb-gl" />
      </span>
      <span className="sb-strip-face back">
        <StripFace page={toPage} half={backHalf} dir={dir} i={index} bookWidth={bookWidth} q={q} sync={sync} />
        <span className="sb-sh" />
        <span className="sb-gl" />
      </span>
      {index + 1 < STRIP_COUNT && (
        <CurlStrip
          index={index + 1}
          dir={dir}
          fromPage={fromPage}
          toPage={toPage}
          bookWidth={bookWidth}
          q={q}
          sync={sync}
          register={register}
        />
      )}
    </div>
  );
}

// Purely presentational — the strip tree for one turn. All timing lives in
// Sketchbook now (the spring loop / the pointer handlers), because dragging
// needs direct, un-eased control of the same angles this also has to
// animate on a plain click, and splitting that across two owners was
// asking for drift.
function Curl({
  dir,
  fromPage,
  toPage,
  bookWidth,
  q,
  sync,
  register,
}: {
  dir: "next" | "prev";
  fromPage: SketchPage;
  toPage: SketchPage;
  bookWidth: number;
  q?: number;
  sync?: boolean;
  register: (i: number, el: HTMLDivElement | null) => void;
}) {
  return (
    <div className={`sb-curl ${dir}`}>
      {bookWidth > 0 && (
        <CurlStrip
          index={0}
          dir={dir}
          fromPage={fromPage}
          toPage={toPage}
          bookWidth={bookWidth}
          q={q}
          sync={sync}
          register={register}
        />
      )}
    </div>
  );
}

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 14 44" width="14" height="44" fill="none" aria-hidden>
    <polyline
      points={dir === "left" ? "11,3 3,22 11,41" : "3,3 11,22 3,41"}
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type HeroPage = SketchPage & { reel?: string };

export default function Sketchbook({ pages }: { pages: HeroPage[] }) {
  const { lang } = useLang();
  // page titles are Bilingual; every consumer below needs a raw string
  // (alt text, plain-text captions), so resolve through pickLang here
  // rather than rendering a <T> leaf per usage.
  const titleOf = (p: SketchPage) => pickLang(lang, p.title);
  const [current, setCurrent] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const flipRef = useRef<Flip | null>(null);
  flipRef.current = flip;
  const idRef = useRef(0);
  const len = pages.length;

  // opening sequence: riffle fast through the whole book, land on the
  // middle spread (the original landed on a specific hand-picked page;
  // the middle is a content-agnostic stand-in for "a" home spread)
  const home = Math.floor((len - 1) / 2);
  const [intro, setIntro] = useState(false);
  const introRef = useRef(false);

  // ---- separate mobile path (desktop renders exactly as before) ----
  // On phones: half-quality image variants (much smaller files), a
  // persistent copy of the current spread UNDER the flip layers (a remount
  // paint-gap can then never flash bare background), and a two-phase commit
  // so the end of a turn never clips. `ready` gates the preloads until the
  // device is known, so only ONE set of variants is ever fetched.
  const [mobile, setMobile] = useState(false);
  const mobileRef = useRef(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const m = matchMedia("(max-width: 640px), (pointer: coarse)").matches;
    mobileRef.current = m;
    setMobile(m);
    setReady(true);
  }, []);
  const q = mobile ? 50 : undefined; // next/image default (75) on desktop

  // hero video (desktop only, see the idle render below) respects the same
  // reduced-motion preference Reel.tsx does: no autoplay, no auto-advance,
  // just the static poster frame
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(m.matches);
    apply();
    m.addEventListener("change", apply);
    return () => m.removeEventListener("change", apply);
  }, []);

  // live pixel width of the book — the strip slicing math (StripFace) and
  // the drag-distance math below both need real px, not percentages.
  const bookRef = useRef<HTMLDivElement>(null);
  const [bookWidth, setBookWidth] = useState(0);
  const bookWidthRef = useRef(0);
  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      bookWidthRef.current = entry.contentRect.width;
      setBookWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---------------------------------------------------------------- //
  //  animation core                                                    //
  // ---------------------------------------------------------------- //
  // Every visual property of a turn is written straight to the DOM from
  // one rAF loop — never React state, never a CSS transition. `t` (0..1)
  // is the single source of truth; applyTurn() derives the swing angle,
  // the curl spread, the per-strip lighting and the cast-shadow lift from
  // it, so a dragged page and an animated one are always lit identically.
  const stripEls = useRef<(HTMLDivElement | null)[]>([]);
  const registerStrip = (i: number, el: HTMLDivElement | null) => {
    stripEls.current[i] = el;
  };
  const capOutRef = useRef<HTMLParagraphElement>(null);
  const capMainRef = useRef<HTMLParagraphElement>(null);

  const applyTurn = (t: number) => {
    const book = bookRef.current;
    if (!book) return;
    const th = Math.PI * t; // how far the leaf has swung, 0..pi
    const beta = BETA * Math.sin(Math.PI * t); // flat at both ends
    const tt = th + beta;
    const td = (2 * beta) / STRIP_COUNT;
    const D = 180 / Math.PI;
    book.style.setProperty("--tt", (tt * D).toFixed(2));
    book.style.setProperty("--td", (td * D).toFixed(3));
    // one "a leaf is in the air" scalar: peaks mid-turn, zero at rest.
    // Softens the book's resting shadow and fades in the gutter shadow
    // the lifting page throws onto the spread underneath it.
    book.style.setProperty("--shade", Math.sin(Math.PI * t).toFixed(3));
    const strips = stripEls.current;
    for (let i = 0; i < strips.length; i++) {
      const el = strips[i];
      if (!el) continue;
      // how squarely this strip faces the viewer at each of its edges —
      // 1 = flat on, 0 = edge on. Drives both the shading it takes and
      // the specular it catches, so the sheet reads as curved paper
      // rather than a flat image being rotated.
      const l1 = Math.abs(Math.cos(tt - i * td));
      const l2 = Math.abs(Math.cos(tt - (i + 1) * td));
      el.style.setProperty("--lit", l1.toFixed(3));
      el.style.setProperty("--a1", ((1 - l1) * 0.55).toFixed(3));
      el.style.setProperty("--a2", ((1 - l2) * 0.55).toFixed(3));
    }
    // titles hand over mid-turn: the old one is gone before the new one
    // arrives, so they never sit on top of each other during a slow drag
    const co = capOutRef.current;
    const ci = capMainRef.current;
    if (co) co.style.opacity = (1 - Math.max(0, Math.min(1, (t - 0.1) / 0.28))).toFixed(3);
    if (ci) ci.style.opacity = Math.max(0, Math.min(1, (t - 0.56) / 0.3)).toFixed(3);
  };

  // ---- parallax tilt: the book leans a few degrees toward the cursor.
  // Deliberately restrained (the page content has to stay readable) and
  // eased toward its target rather than snapped, so moving the mouse
  // across the book feels like turning a real object on a desk. ----
  const TILT_X = 3.4;
  const TILT_Y = 5.5;
  const LIFT_PX = 10; // how far the book rises off the "desk" on hover
  const tilt = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, lift: 0, liftTarget: 0 });
  const tiltMoving = useRef(false);
  const stepTilt = () => {
    const v = tilt.current;
    const book = bookRef.current;
    if (!book) return;
    const e = 0.12;
    let moved = false;
    const dx = v.tx - v.rx;
    const dy = v.ty - v.ry;
    if (Math.abs(dx) > 0.01) {
      v.rx += dx * e;
      moved = true;
    } else v.rx = v.tx;
    if (Math.abs(dy) > 0.01) {
      v.ry += dy * e;
      moved = true;
    } else v.ry = v.ty;
    const dl = v.liftTarget - v.lift;
    if (Math.abs(dl) > 0.02) {
      v.lift += dl * e;
      moved = true;
    } else v.lift = v.liftTarget;
    book.style.setProperty("--rx", v.rx.toFixed(2));
    book.style.setProperty("--ry", v.ry.toFixed(2));
    book.style.setProperty("--lift", v.lift.toFixed(2));
    tiltMoving.current = moved;
  };

  // ---- the loop: a spring for user-driven turns, a fixed-tempo tween
  // for the opening riffle (which wants a beat, not a settling time) ----
  type Anim =
    | { kind: "spring"; target: number; v: number; k: number; c: number; done: () => void }
    | { kind: "tween"; from: number; target: number; dur: number; e: number; done: () => void };
  const turnVal = useRef(0);
  const animRef = useRef<Anim | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastT = useRef(0);

  const tick = (now: number) => {
    rafRef.current = null;
    const dt = Math.min(0.032, (now - lastT.current) / 1000 || 0.016);
    lastT.current = now;
    const a = animRef.current;
    if (a) {
      if (a.kind === "tween") {
        a.e += dt;
        const k = Math.min(1, a.e / a.dur);
        turnVal.current = a.from + (a.target - a.from) * k;
        applyTurn(turnVal.current);
        if (k >= 1) {
          animRef.current = null;
          a.done();
        }
      } else {
        // critically-ish damped spring — settles without overshoot but
        // still carries momentum, which is what makes an interrupted
        // turn pick up smoothly instead of restarting from a dead stop
        const x = turnVal.current - a.target;
        a.v += (-a.k * x - a.c * a.v) * dt;
        turnVal.current += a.v * dt;
        if (Math.abs(turnVal.current - a.target) < 0.002 && Math.abs(a.v) < 0.02) {
          turnVal.current = a.target;
          applyTurn(turnVal.current);
          animRef.current = null;
          a.done();
        } else {
          applyTurn(turnVal.current);
        }
      }
    }
    stepTilt();
    if ((animRef.current || tiltMoving.current) && rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };
  const kick = () => {
    if (rafRef.current === null) {
      lastT.current = performance.now();
      rafRef.current = requestAnimationFrame(tick);
    }
  };
  // k/c tuned to land in ~0.75s with a whisper of follow-through rather
  // than a dead stop — stiffer than this reads mechanical/rushed, softer
  // starts to feel like the page is drifting rather than being turned
  const springTo = (target: number, done: () => void, k = 65, c = 14.5) => {
    animRef.current = { kind: "spring", target, v: animRef.current?.kind === "spring" ? animRef.current.v : 0, k, c, done };
    kick();
  };
  const tweenTo = (target: number, dur: number, done: () => void) => {
    animRef.current = { kind: "tween", from: turnVal.current, target, dur, e: 0, done };
    kick();
  };

  // riffle sequence: one full loop around the book plus the run-in to the
  // home spread, easing in, whirring through the middle, easing out to land
  const seqRef = useRef<{ from: number; to: number; dur: number; bell: number }[]>([]);
  const seqIdx = useRef(0);
  const buildSeq = () => {
    const total = len + home; // 0 → … → 0 (full loop) → … → home
    return Array.from({ length: total }, (_, s) => {
      const t = total <= 1 ? 1 : s / (total - 1);
      const bell = Math.sin(Math.PI * t); // 0 at the ends, 1 in the middle
      return { from: s % len, to: (s + 1) % len, dur: 0.2 - 0.15 * bell, bell };
    });
  };

  // the DOM preload stack (below) mounts every spread once `ready` fixes the
  // quality tier. Decode them all, then run the opening riffle — capped so a
  // slow asset never strands the intro.
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    let t: ReturnType<typeof setTimeout>;
    const go = () => {
      if (cancelled) return;
      // the riffle plays once per session — returning to the home page
      // (back from a project, nav from /about) must not replay it
      if (
        sessionStorage.getItem("sb-intro-done") === "1" ||
        mobileRef.current ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setCurrent(home);
        return;
      }
      sessionStorage.setItem("sb-intro-done", "1");
      introRef.current = true;
      setIntro(true);
      seqRef.current = buildSeq();
      seqIdx.current = 0;
      idRef.current += 1;
      setFlip({ id: idRef.current, dir: "next", ...seqRef.current[0] });
    };
    const decodeAll = () =>
      Promise.allSettled(
        [...document.querySelectorAll<HTMLImageElement>(".sb-preload img, .sb-stack img")].map(
          (im) => im.decode?.().catch(() => {})
        )
      );
    // let the freshly-mounted preloads issue their requests first
    const kick = setTimeout(() => {
      Promise.race([decodeAll(), new Promise((r) => (t = setTimeout(r, 1500)))]).then(() =>
        setTimeout(go, 200)
      );
    }, 50);
    return () => {
      cancelled = true;
      clearTimeout(t);
      clearTimeout(kick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const onCurlDone = () => {
    const f = flipRef.current;
    if (!f) return;
    setCurrent(f.to);
    // during the opening riffle, chain straight into the next fast flip
    // until the sequence lands on the home spread
    if (introRef.current && seqIdx.current + 1 < seqRef.current.length) {
      seqIdx.current += 1;
      idRef.current += 1;
      setFlip({ id: idRef.current, dir: "next", ...seqRef.current[seqIdx.current] });
      return;
    }
    if (introRef.current) {
      introRef.current = false;
      setIntro(false);
    }
    // Two-phase commit. Tearing down the flip layers and mounting the
    // settled <img> in the same frame leaves the book briefly showing the
    // PREVIOUS frame's pixels wherever the new image hasn't painted yet —
    // which read as a rectangle of the old page stuck along the bottom of
    // the spread. A fully-turned leaf is pixel-identical to the settled
    // spread, so holding it a beat lets the swap happen underneath, then
    // the layers come off over identical pixels. Mobile always needed
    // this; desktop needs it too now that the spring lands a turn in
    // ~100ms instead of the old 850ms tween.
    const fid = f.id;
    setTimeout(() => setFlip((cur) => (cur && cur.id === fid ? null : cur)), 90);
  };

  const startFlip = (dir: "next" | "prev", base: number) => {
    const to = dir === "next" ? (base + 1) % len : (base - 1 + len) % len;
    idRef.current += 1;
    setFlip({ id: idRef.current, dir, from: base, to });
  };

  const step = (dir: "next" | "prev") => {
    // a real tap takes over from the opening riffle
    if (introRef.current) {
      introRef.current = false;
      setIntro(false);
    }
    if (flip && !flip.viaDrag && !mobileRef.current) {
      // a fold is already running — carry it the rest of the way at speed
      // instead of hard-cutting it mid-rotation (that instant snap read as
      // a stutter under a fast tap chain), so rapid taps come out as one
      // continuous multi-page riffle
      const target = flip.to;
      if (!animRef.current && turnVal.current > 0.999) {
        // already landed and only sitting out the commit hold — going
        // through the quick-finish tween here would just stall the next
        // turn by its duration, so start it now
        setCurrent(target);
        startFlip(dir, target);
        return;
      }
      tweenTo(1, 0.13, () => {
        setCurrent(target);
        startFlip(dir, target);
      });
      return;
    }
    // mobile (CSS-flap path) or no fold running: same snap-and-restart the
    // flap animation already handles gracefully via its own commit dance
    if (flip) setCurrent(flip.to);
    startFlip(dir, flip ? flip.to : current);
  };
  const next = () => step("next");
  const prev = () => step("prev");

  // ---- hero video: a spread whose project has a /work/reels/<slug>.mp4
  // (see reelFor in the home layout) plays that instead of sitting still.
  // It plays through HERO_VIDEO_LOOPS times, then hands off to the same
  // step("next") the arrow button uses, so the book auto-advances like an
  // unattended slideshow. Desktop-idle only — mid-flip and mobile keep the
  // static frame; reduced-motion gets the poster and no auto-advance.
  const HERO_VIDEO_LOOPS = 2;
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroVideoLoops = useRef(0);
  useEffect(() => {
    heroVideoLoops.current = 0;
  }, [current]);
  const onHeroVideoEnded = () => {
    heroVideoLoops.current += 1;
    if (heroVideoLoops.current < HERO_VIDEO_LOOPS) {
      const v = heroVideoRef.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
      return;
    }
    // played through twice — advance, but only if nothing else already
    // has (a real tap, a drag start, the intro riffle still running)
    if (!flipRef.current && !introRef.current) next();
  };

  // auto-animate every NEW turn 0→1, except ones a drag is actively
  // driving (those get their angles set 1:1 from pointermove instead, and
  // only the release hands off to the spring — see endDrag below)
  useEffect(() => {
    if (mobileRef.current) return; // mobile keeps its own CSS-animation flap, untouched
    if (!flip) {
      // nothing in the air: park the lift scalar so the resting shadow
      // comes back to full strength, and release the caption's inline
      // opacity back to the stylesheet
      bookRef.current?.style.setProperty("--shade", "0");
      if (capMainRef.current) capMainRef.current.style.opacity = "";
      return;
    }
    // A brand-new leaf always starts flat. Without this the angles left
    // over from the previous turn (--tt sits at 180) are still on the book
    // when the new curl mounts, so it paints for one frame already fully
    // turned — which read as the page under the cursor vanishing the
    // instant you pressed on it. Drag-started flips need it just as much
    // as animated ones: nothing moves them until the first pointermove.
    turnVal.current = 0;
    applyTurn(0);
    if (flip.viaDrag) return; // the pointer drives it from here
    if (flip.dur) tweenTo(1, flip.dur, onCurlDone); // riffle: fixed tempo
    else springTo(1, onCurlDone); // a real turn: let physics land it
    return () => {
      animRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flip?.id]);

  // arrow keys page the book from anywhere (skip while typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? "next" : "prev");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // ---- drag-to-turn (desktop / any pointer type except a plain click) ----
  // Grabbing the right half starts a "next" turn, the left half a "prev"
  // turn — same split the tap zones already use. The turn tracks the
  // pointer 1:1 while down (no easing: a dragged page should feel glued to
  // the cursor); releasing hands the page's own velocity to the spring,
  // which carries it forward (commit) or home (cancel) depending on how
  // far it got dragged plus how fast it was moving at release.
  const drag = useRef<{
    dir: "next" | "prev";
    startX: number;
    last: number;
    lastT: number;
    v: number;
  } | null>(null);
  const draggedRef = useRef(false); // suppresses the zone button's onClick after a real drag

  const onBookPointerDown = (e: React.PointerEvent) => {
    if (mobileRef.current || e.button !== 0) return;
    if (introRef.current) {
      introRef.current = false;
      setIntro(false);
    }
    // grabbing the book while a turn is still animating: drop that anim
    // first so it can't keep writing angles every frame in a tug-of-war
    // against the drag's own 1:1 pointer tracking below
    animRef.current = null;
    const rect = bookRef.current!.getBoundingClientRect();
    const dir: "next" | "prev" = e.clientX - rect.left > rect.width / 2 ? "next" : "prev";
    const base = flip ? flip.to : current;
    if (flip) setCurrent(flip.to);
    drag.current = { dir, startX: e.clientX, last: 0, lastT: performance.now(), v: 0 };
    draggedRef.current = false;
    turnVal.current = 0;
    idRef.current += 1;
    const to = dir === "next" ? (base + 1) % len : (base - 1 + len) % len;
    setFlip({ id: idRef.current, dir, from: base, to, viaDrag: true });
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const onBookPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const signed = d.dir === "next" ? -dx : dx; // dragging toward the spine advances the turn
    const half = (bookWidthRef.current || bookRef.current?.getBoundingClientRect().width || 1) / 2;
    const t = Math.min(1, Math.max(0, signed / half));
    if (Math.abs(dx) > 4) draggedRef.current = true;
    const now = performance.now();
    const dt = now - d.lastT;
    if (dt > 0) d.v = (t - d.last) / dt; // turn-fraction per ms, for the release fling check
    d.last = t;
    d.lastT = now;
    turnVal.current = t;
    applyTurn(t); // 1:1 with the pointer — a dragged page stays glued to it
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
    const commit = d.last > 0.42 || d.v > 0.0011;
    // hand the page's own momentum to the spring so a flick keeps flying
    // and a slow release just eases home
    springTo(
      commit ? 1 : 0,
      () => {
        if (commit) onCurlDone();
        else setFlip(null); // snap back to `current` — nothing to advance
      },
      commit ? 190 : 210,
      commit ? 24 : 27
    );
    if (animRef.current?.kind === "spring") animRef.current.v = d.v * 1000 * 0.35;
  };

  const label = titleOf(pages[flip ? flip.to : current]);

  // motion-blur tier for the current riffle turn (maps to an SVG h-blur)
  const bell = intro && flip ? flip.bell ?? 0 : 0;
  const blurTier = bell > 0.6 ? " b2" : bell > 0.25 ? " b1" : "";

  // hover info card: name / year / role / category for the page under the
  // pointer — desktop only, idle only (a card popping up mid-turn would
  // just be visual noise), and it follows the cursor rather than sitting
  // in a fixed corner. Position is written straight to the DOM on every
  // pointermove (not React state) so tracking the cursor never re-renders.
  const [hovering, setHovering] = useState(false);
  const showInfo = hovering && !mobile && !flip && !intro;
  const infoPage = pages[current];
  const infoRef = useRef<HTMLDivElement>(null);
  const onBookMouseMove = (e: React.MouseEvent) => {
    const book = bookRef.current;
    if (!book) return;
    const rect = book.getBoundingClientRect();

    // lean the book toward the cursor (-1..1 across each axis)
    if (!mobileRef.current) {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tilt.current.ty = nx * TILT_Y * 2;
      tilt.current.tx = -ny * TILT_X * 2;
      kick();
    }

    const el = infoRef.current;
    if (!el) return;
    let x = e.clientX - rect.left + 20;
    let y = e.clientY - rect.top + 20;
    const cardW = el.offsetWidth || 190;
    const cardH = el.offsetHeight || 110;
    if (x + cardW > rect.width) x = e.clientX - rect.left - cardW - 20;
    if (y + cardH > rect.height) y = e.clientY - rect.top - cardH - 20;
    el.style.transform = `translate(${Math.max(0, x)}px, ${Math.max(0, y)}px)`;
  };

  const onBookMouseLeave = () => {
    setHovering(false);
    tilt.current.tx = 0;
    tilt.current.ty = 0;
    tilt.current.liftTarget = 0;
    kick(); // ease back to square rather than snapping flat
  };

  return (
    <div
      className={`sb-wrap${intro ? ` intro${blurTier}` : ""}`}
      style={
        intro && flip
          ? ({ "--riffle-dur": `${flip.dur ?? 0.16}s` } as React.CSSProperties)
          : undefined
      }
    >
      {/* horizontal-only gaussians = directional motion blur for the riffle */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="sb-mblur-1">
          <feGaussianBlur stdDeviation="5 0" />
        </filter>
        <filter id="sb-mblur-2">
          <feGaussianBlur stdDeviation="14 0" />
        </filter>
      </svg>
      <div className="sb-stage">
        <button className="sb-arrow left" onClick={prev} aria-label="previous page">
          <Chevron dir="left" />
        </button>

        <div
          ref={bookRef}
          className="sb-book"
          style={{ aspectRatio: `${pages[0].w} / ${pages[0].h}`, touchAction: mobile ? "auto" : "none" }}
          onMouseEnter={() => {
            setHovering(true);
            if (!mobileRef.current) {
              tilt.current.liftTarget = -LIFT_PX;
              kick();
            }
          }}
          onMouseLeave={onBookMouseLeave}
          onMouseMove={onBookMouseMove}
          onPointerDown={onBookPointerDown}
          onPointerMove={onBookPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {/* The book sits on a surface, so its shadow is a soft pool
              underneath it rather than a box-shadow with an edge of its
              own — three blobs at different sizes/blurs (wide-and-faint,
              tighter, near-contact) read as one soft grounded shadow. All
              three ease off together while a leaf is in the air. Outside
              .sb-book-inner deliberately: our page art is a full-bleed
              photo with no margin of its own (unlike the reference's
              illustrated book, which has transparent border around it for
              a shadow to peek through), so the pool has to sit behind and
              slightly past the rounded, clipped content to ever be seen. */}
          <div className="sb-cast ambient" aria-hidden />
          <div className="sb-cast contact" aria-hidden />
          <div className="sb-cast hair" aria-hidden />

        <div className="sb-book-inner">
          {/* mobile: ALL spreads stay mounted, decoded and stacked under the
              flip layers; the current one is shown with a visibility toggle.
              No src swap ever happens, so no frame can paint a stale bitmap
              (Safari lags async on srcset swaps even with decoding=sync).
              Desktop renders exactly as it always did: one spread, idle only. */}
          {mobile ? (
            <div className="sb-full sb-stack">
              {pages.map((p, i) => (
                <Image
                  key={p.src}
                  src={p.src}
                  alt={i === current ? titleOf(p) : ""}
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 920px) 94vw, 860px"
                  quality={q}
                  decoding="sync"
                  draggable={false}
                  priority
                  style={{ visibility: i === current ? "visible" : "hidden" }}
                />
              ))}
            </div>
          ) : (
            !flip &&
            (pages[current].reel && !reducedMotion ? (
              <div className="sb-full">
                <video
                  key={pages[current].slug}
                  ref={heroVideoRef}
                  src={pages[current].reel}
                  poster={pages[current].src}
                  autoPlay
                  muted
                  playsInline
                  onEnded={onHeroVideoEnded}
                  aria-label={titleOf(pages[current])}
                />
              </div>
            ) : (
              <div className="sb-full">
                <Image
                  src={pages[current].src}
                  alt={titleOf(pages[current])}
                  width={pages[current].w}
                  height={pages[current].h}
                  sizes="(max-width: 920px) 94vw, 860px"
                  draggable={false}
                  priority={current < 2}
                />
              </div>
            ))
          )}
          {flip &&
            (mobile ? (
              // mobile keeps the simple flat-panel fold (cheap DOM, no strip
              // slicing) — the curl is a desktop-hover-driven flourish
              <div style={{ display: "contents" }} key={flip.id}>
                <div className={`sb-half left ${flip.dir === "next" ? "sb-out" : "sb-in"}`}>
                  <Half page={pages[flip.dir === "next" ? flip.from : flip.to]} side="left" q={q} sync={mobile} />
                </div>
                <div className={`sb-half right ${flip.dir === "next" ? "sb-in" : "sb-out"}`}>
                  <Half page={pages[flip.dir === "next" ? flip.to : flip.from]} side="right" q={q} sync={mobile} />
                </div>
                <div
                  className={`sb-flap ${flip.dir}`}
                  onAnimationEnd={(e) => {
                    if (e.target !== e.currentTarget) return;
                    onCurlDone();
                  }}
                >
                  <div className="sb-face front">
                    <Half page={pages[flip.from]} side={flip.dir === "next" ? "right" : "left"} q={q} sync={mobile} />
                  </div>
                  <div className="sb-face back">
                    <Half page={pages[flip.to]} side={flip.dir === "next" ? "left" : "right"} q={q} sync={mobile} />
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "contents" }} key={flip.id}>
                <div className={`sb-half left ${flip.dir === "next" ? "sb-out" : "sb-in"}`}>
                  <Half page={pages[flip.dir === "next" ? flip.from : flip.to]} side="left" q={q} sync={mobile} />
                </div>
                <div className={`sb-half right ${flip.dir === "next" ? "sb-in" : "sb-out"}`}>
                  <Half page={pages[flip.dir === "next" ? flip.to : flip.from]} side="right" q={q} sync={mobile} />
                </div>
                {/* the shadow the lifting leaf throws down into the gutter */}
                <div className="sb-gutter left" aria-hidden />
                <div className="sb-gutter right" aria-hidden />
                <Curl
                  dir={flip.dir}
                  fromPage={pages[flip.from]}
                  toPage={pages[flip.to]}
                  bookWidth={bookWidth}
                  q={q}
                  sync={mobile}
                  register={registerStrip}
                />
              </div>
            ))}

          {/* preload EVERY spread up front (priority) with the same sizes as
              the flip halves — mounted once `ready` fixes the quality tier,
              so exactly ONE set of variants is fetched and cached. On mobile
              the visible base stack above already does this job. */}
          {ready && !mobile && (
            <div className="sb-preload" aria-hidden>
              {pages.map((p) => (
                <Image
                  key={p.src}
                  src={p.src}
                  alt=""
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 920px) 94vw, 860px"
                  quality={q}
                  priority
                />
              ))}
            </div>
          )}

          {/* tap zones are pointer-only affordances: keyboard users have the
              arrow buttons and arrow-key paging, so these stay out of the tab
              order (a focus ring around half the book helps no one). A real
              drag suppresses the click that would otherwise fire on release. */}
          <button
            className="sb-zone sb-prev"
            onClick={() => !draggedRef.current && prev()}
            tabIndex={-1}
            aria-hidden="true"
          />
          <button
            className="sb-zone sb-next"
            onClick={() => !draggedRef.current && next()}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>

          {showInfo && (
            <div ref={infoRef} className="sb-info" aria-hidden>
              <span className="sb-info-kicker">{pickLang(lang, infoPage.info.role)}</span>
              <span className="sb-info-title">{titleOf(infoPage)}</span>
              <span className="sb-info-meta">
                {infoPage.info.year} &middot; {pickLang(lang, infoPage.info.tag)}
              </span>
            </div>
          )}
        </div>

        <button className="sb-arrow right" onClick={next} aria-label="next page">
          <Chevron dir="right" />
        </button>
      </div>
      {/* Crossfade tied to the leaf's actual position (see applyTurn): the
          old title is fully gone before the new one starts arriving, so a
          slow drag never shows two titles stacked. `key={label}` keeps the
          incoming <p> mounted once the turn ends, so it doesn't re-fade. */}
      <div className="sb-captions">
        {flip && (
          <p
            ref={capOutRef}
            className={`sb-caption ${mobile ? "cap-out" : "live"}`}
            key={`out-${flip.id}`}
          >
            {titleOf(pages[flip.from])}
          </p>
        )}
        <p ref={capMainRef} className={`sb-caption${flip && !mobile ? " live" : ""}`} key={label}>
          {label}
        </p>
      </div>
    </div>
  );
}
