"use client";

import { useLang } from "@/components/LangProvider";

// Small EN / VI text toggle dropped into SiteNav's nav row, after the
// existing nav links. Reuses the nav's own link styling conventions
// (color var(--ink-soft) / var(--ink), same transition) — see the
// `.lang-toggle` rules in app/globals.css, right after `.top nav a`.
export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <span className="lang-toggle" role="group" aria-label="language">
      <button
        type="button"
        className={lang === "en" ? "active" : undefined}
        aria-current={lang === "en" || undefined}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <span className="lang-toggle-sep" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={lang === "vi" ? "active" : undefined}
        aria-current={lang === "vi" || undefined}
        onClick={() => setLang("vi")}
      >
        VI
      </button>
    </span>
  );
}
