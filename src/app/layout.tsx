import type { Metadata } from "next";
import { Barlow_Condensed, Figtree, Fraunces } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  ViewportHeight,
  ViewportHeightScript,
} from "@/components/layout/ViewportHeight";
import { site } from "@/content/site";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description:
    "A lifestyle inspired by Greystones. People, places and wellbeing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IE"
      className={`${figtree.variable} ${barlow.variable} ${fraunces.variable}`}
    >
      <body>
        <ViewportHeightScript />
        <ViewportHeight />
        <SiteHeader
          brand={site.name}
          lotusSrc={site.lotus}
          wordmarkSrc={site.wordmark}
          items={site.nav}
        />
        {children}
        <SiteFooter
          brand={site.name}
          tagline={site.tagline}
          locale={site.locale}
          email={site.email}
          phone={site.phone}
          items={site.nav}
        />
      </body>
    </html>
  );
}
