import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

// Runs before hydration so the saved theme applies with zero flash — a
// React effect would only catch up after first paint, which flashes the
// wrong theme for a frame. Kept tiny and defensive: any failure (private
// mode, disabled storage) silently falls back to the site's dark default.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var t = localStorage.getItem("portfolio-theme");
    if (t !== "light" && t !== "dark") t = "dark";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
`;

// Free geometric sans standing in for the reference site's self-hosted
// Futura (a paid commercial typeface we don't ship). The CSS custom
// property is still named --font-futura so globals.css needs no edits.
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-futura",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duc Nguyen",
  description: "Personal portfolio of Nguyen Dinh Duc — Brand Marketing & Integrated Communications Lead.",
  openGraph: {
    title: "Duc Nguyen",
    description: "Personal portfolio of Nguyen Dinh Duc — Brand Marketing & Integrated Communications Lead.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // data-theme is set by THEME_INIT_SCRIPT before hydration (never by this
    // JSX) specifically so the correct theme paints with zero flash — tell
    // React that mismatch is expected instead of warning about it
    <html lang="en" className={jost.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {/* keyboard users can jump past the fixed header straight to content */}
        <a href="#main" className="skip-link">
          skip to content
        </a>
        {/* client providers wrap children inside this otherwise-server
            RootLayout without converting RootLayout itself to a client
            component — see components/LangProvider.tsx, ThemeProvider.tsx */}
        <ThemeProvider>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
