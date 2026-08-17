import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { LangProvider } from "@/components/LangProvider";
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
    <html lang="en" className={jost.variable}>
      <body>
        {/* keyboard users can jump past the fixed header straight to content */}
        <a href="#main" className="skip-link">
          skip to content
        </a>
        {/* a client provider can wrap children inside this otherwise-server
            RootLayout without converting RootLayout itself to a client
            component — see components/LangProvider.tsx */}
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
