import type { Metadata } from "next";
import { Barlow_Condensed, Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-nunito",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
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
    <html lang="en-IE">
      <body className={`${nunito.variable} ${barlow.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
