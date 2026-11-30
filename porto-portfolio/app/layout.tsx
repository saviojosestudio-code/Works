import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import "@/components/threeui/threeui.css";
import { RibbonFieldBackground } from "@/components/threeui/RibbonFieldBackground";
import { SanityLive } from "@/lib/sanity/live";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button";

import localFont from "next/font/local";

/*
 * Montserrat is loaded as a web-safe fallback only.
 * Primary typeface is Helvetica Neue (system font) defined in globals.css.
 * On systems without Helvetica Neue, Montserrat kicks in automatically.
 */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const moonWalk = localFont({
  src: "./fonts/MoonWalk.ttf",
  variable: "--font-moon-walk",
  display: "swap",
});


//#region Metadata & Structured Data
export const metadata: Metadata = {
  metadataBase: new URL("https://raphrev.com"),
  title: "RAPHREV®",
  description:
    "Dubai-based editorial photographer and visual storyteller specializing in premier motorsport, hypercars, and high-contrast architecture across the Middle East, Europe, and Asia.",
  keywords: [
    "RAPHREV",
    "RaphRev",
    "Ajay",
    "Editorial Photographer",
    "Motorsport Photography",
    "Formula 1",
    "Dubai",
    "Visual Artist",
    "Hypercars",
  ],
  authors: [{ name: "Ajay Johnson (RAPHREV)" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "RAPHREV // AJAY — Editorial Motorsport Photographer & Visual Artist",
    description:
      "This is more than just capturing what happens. It's about capturing what it feels like.",
    url: "https://raphrev.com",
    siteName: "RAPHREV",
    type: "website",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "RAPHREV",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "RAPHREV",
      url: "https://raphrev.com",
      logo: {
        "@type": "ImageObject",
        url: "https://raphrev.com/android-chrome-512x512.png",
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      name: "RAPHREV",
      url: "https://raphrev.com",
    },
  ],
};
//#endregion

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${moonWalk.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen text-off-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div
          className="fixed inset-0 z-0 pointer-events-none min-h-[100lvh]"
          style={{
            transform: "translate3d(0, 0, 0)",
            backfaceVisibility: "hidden",
            contain: "strict",
          }}
        >
          <RibbonFieldBackground 
            speed={1.00}
            pointerAmount={1.00}
            smoothing={0.035}
            hue={0}
            saturation={1.00}
            brightness={1.00}
            opacity={1.00}
          />
        </div>
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
          <SanityLive />
        </div>
        <ScrollToTopButton />
      </body>
    </html>
  );
}
