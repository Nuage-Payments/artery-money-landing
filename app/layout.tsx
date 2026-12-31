import type { Metadata } from "next";
import localFont from "next/font/local";
import Analytics from "@/components/Analytics";
import "./globals.css";

// The fonts are stored in app/fonts, so a build never downloads them from Google.
// The files hold Latin characters only; anything else uses the visitor's system font.
const manrope = localFont({
  variable: "--font-manrope",
  src: "./fonts/manrope-latin.woff2",
  weight: "400 800",
  style: "normal",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const spaceMono = localFont({
  variable: "--font-space-mono",
  src: [
    { path: "./fonts/space-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/space-mono-latin-700.woff2", weight: "700", style: "normal" },
  ],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artery.money"),
  alternates: { canonical: "./" },
  // Shared links use app/opengraph-image.png, and each page's own title.
  openGraph: { type: "website", siteName: "Artery" },
  twitter: { card: "summary_large_image" },
  title: "Artery — The infrastructure moving money in South Africa",
  description:
    "Three rails. One integration. Global platforms reach South Africa's banked and unbanked customers alike — cash, card, and bank app, settled to the currency you run on.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
