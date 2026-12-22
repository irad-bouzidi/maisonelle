import { Cormorant_Garamond, Dancing_Script, Jost } from "next/font/google";

/** Display / headings: elegant serif shared by every section. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Body / UI: clean geometric sans. */
export const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

/** Decorative script accent, used sparingly by Moments headings only. */
export const scriptAccent = Dancing_Script({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-script-accent",
  display: "swap",
  preload: false,
});

export const fontVariables = [cormorant.variable, jost.variable, scriptAccent.variable].join(" ");
