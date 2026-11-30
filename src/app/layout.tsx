import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import SmoothScroll from "@/components/SmoothScroll";
import CursorFx from "@/components/CursorFx";
import "./globals.css";

// Self-hosted (next/font/local) rather than fetched from Google at build time: next/font/google
// needs to reach fonts.googleapis.com/fonts.gstatic.com during `next build`, which some hosts'
// build servers block outbound — that reliably failed the build there with "Cannot read
// properties of null" from the Google font loader, even though the exact same build succeeds
// wherever that network access is available. The files here are the same Playfair Display /
// Montserrat weights, just vendored into the repo so the build never depends on that request.
const display = localFont({
  src: [
    { path: "../assets/fonts/playfair-400.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/playfair-500.ttf", weight: "500", style: "normal" },
    { path: "../assets/fonts/playfair-600.ttf", weight: "600", style: "normal" },
    { path: "../assets/fonts/playfair-700.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/playfair-400-italic.ttf", weight: "400", style: "italic" },
    { path: "../assets/fonts/playfair-500-italic.ttf", weight: "500", style: "italic" },
    { path: "../assets/fonts/playfair-600-italic.ttf", weight: "600", style: "italic" },
    { path: "../assets/fonts/playfair-700-italic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "../assets/fonts/montserrat-400.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/montserrat-500.ttf", weight: "500", style: "normal" },
    { path: "../assets/fonts/montserrat-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "Nature-led resorts in Kerala's hills, forests and rivers. Stay at Blanket Days in Thekkady, Blanket Riverside and Blanket Hotel & Spa in Munnar. Book direct for the best rate.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Blanket Hotels & Resorts | Luxury Nature Resorts in Munnar & Thekkady, Kerala",
    template: "%s | Blanket Hotels & Resorts",
  },
  description,
  keywords: [
    "resorts in Munnar",
    "resorts in Thekkady",
    "luxury resort Kerala",
    "riverside resort Munnar",
    "nature resort Thekkady",
    "Blanket Hotels",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Blanket Hotels & Resorts — Stay inside the landscape",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blanket Hotels & Resorts — Stay inside the landscape",
    description,
  },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#14231B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <CursorFx />
        {children}
      </body>
    </html>
  );
}
