//* ------------------------------------------------------ //
//* ----------------------- IMPORT ----------------------- //
//* ------------------------------------------------------ //

//* REACT and NEXT
import type { Metadata } from "next";

//* STATS
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

//* FONTS
import { arbutus, geistMono, geistSans, montserrat, sixtyfour } from "./fonts";

//* STYLES
import "./globals.css";
import styles from "./layout.module.css";
import { appMetadata } from "./content/strings";

//* ------------------------------------------------------ //
//* ----------------------- EXPORT ----------------------- //
//* ------------------------------------------------------ //

// * --------------- METADATA --------------- //
export const metadata: Metadata = {
  title: appMetadata.title,
  description: appMetadata.description,
};

// * --------------- COMPONENT --------------- //
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    montserrat.variable,
    sixtyfour.variable,
    arbutus.variable,
    geistSans.variable,
    geistMono.variable,
  ].join(" ");

  // * ----- RETURN ----- //
  return (
    <html lang="en">
      <body className={`${fontVariables} ${styles.body}`}>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
