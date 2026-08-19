"use client";

import { useEffect, useRef } from "react";

// A looping screen recording that honors prefers-reduced-motion: when the
// user asks for less motion, the video pauses on its poster frame instead
// of autoplaying (the global CSS rule can't reach <video autoplay>).
//
// Loops a fixed number of times, then settles on its final frame instead
// of playing forever — enough to register the motion without turning the
// project grid into a wall of looping GIFs for a visitor who lingers on
// the page. Only a real reload starts the count over.
const MAX_LOOPS = 8;

export default function Reel({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const loops = useRef(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    loops.current = 0;
    const m = matchMedia("(prefers-reduced-motion: reduce)");

    // no `loop` attribute on the element itself — that would suppress the
    // `ended` event entirely (the spec has looping seek-and-continue
    // happen INSTEAD of firing it), and counting plays needs that event
    const onEnded = () => {
      loops.current += 1;
      if (loops.current >= MAX_LOOPS) return; // rest on the final frame
      v.currentTime = 0;
      v.play().catch(() => {});
    };

    const apply = () => {
      if (m.matches) {
        v.pause();
        v.removeAttribute("autoplay");
        v.currentTime = 0;
      } else {
        loops.current = 0;
        v.play().catch(() => {});
      }
    };

    v.addEventListener("ended", onEnded);
    apply();
    m.addEventListener("change", apply);
    return () => {
      v.removeEventListener("ended", onEnded);
      m.removeEventListener("change", apply);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} autoPlay muted playsInline aria-hidden />;
}
