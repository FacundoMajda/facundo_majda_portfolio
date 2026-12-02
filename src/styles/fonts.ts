import { Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";

// Variable weights on purpose. next/font 16 builds the Google Fonts URL with
// a comma separated weight list (`wght@400,500,600,700`) and Google answers
// that with "400: Invalid selector", which breaks every build that has to
// fetch the CSS — including the deploy. The variable form (`wght@200..800`)
// is accepted and ships every weight in one file, so the rendered result is
// the same as the static instances.

export const manrope = Manrope({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-manrope",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-space-grotesk",
});

// Mono carries the labels, dates and figures. Geist Mono keeps tabular figures,
// which is what makes the aligned rows read as a frame.
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-geist-mono",
});
