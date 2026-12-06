import {
  Geist,
  Montserrat,
  Geist_Mono,
  Arbutus_Slab,
  Sixtyfour,
} from "next/font/google";

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const arbutus = Arbutus_Slab({
  variable: "--font-arbutus-slab",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const sixtyfour = Sixtyfour({
  variable: "--font-sixtyfour",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});
