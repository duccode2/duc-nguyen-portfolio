"use client";

import type { Bilingual } from "@/content/content";
import { useLang, type Lang } from "@/components/LangProvider";

// Raw-string helper for spots that can't render a component (alt text,
// captions consumed as plain strings, aria-labels, etc.) — call it from
// inside a component that's already "use client" and has its own
// useLang() call.
export function pickLang(lang: Lang, value: Bilingual): string {
  return value[lang];
}

// Visible-content leaf: <T value={bilingualValue} /> anywhere in JSX,
// including from server-component pages/parents — this is the only part
// of the tree that needs to be a client component.
export function T({ value }: { value: Bilingual }) {
  const { lang } = useLang();
  return <>{pickLang(lang, value)}</>;
}
