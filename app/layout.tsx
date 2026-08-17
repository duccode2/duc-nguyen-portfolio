import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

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
  title: "Ngoc Dang",
  description: "personal portfolio",
  openGraph: { title: "Ngoc Dang", description: "personal portfolio" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jost.variable}>
      <body>
        {/* keyboard users can jump past the fixed header straight to content */}
        <a href="#main" className="skip-link">
          skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
