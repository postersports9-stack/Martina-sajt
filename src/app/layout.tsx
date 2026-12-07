import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";

import "./globals.css";
import PhotoLightbox from "@/components/photo-lightbox";
import { site } from "@/lib/config";

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  icons: { icon: "/favicon.svg" },
  // Opt out of translated search results and automatic Chrome translation.
  robots: { notranslate: true },
  other: { google: "notranslate" },
  openGraph: {
    title,
    description: site.description,
    locale: "mk_MK",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2b3761",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  /* Only the two above-the-fold faces are preloaded. Cyrillic first: this is a
     Macedonian page, so the Latin subsets are rarely the critical path. These are
     hand-rolled rather than `next/font/local` because the woff2 files are split by
     `unicode-range`, which next/font has no way to express per source file.

     `preload()` rather than a rendered <link>: React hoists a rendered preload
     element *and* keeps the element, which emits the tag twice. */
  preload("/fonts/manrope-800-cyrillic.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  preload("/fonts/source-sans-3-400-cyrillic.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="mk" translate="no">
      <body id="top" className="notranslate">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:font-display focus:font-bold focus:text-white"
        >
          Кон главната содржина
        </a>

        {children}
        <PhotoLightbox />
      </body>
    </html>
  );
}
