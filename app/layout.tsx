import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { SiteEffects } from "./components/site-effects";

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const sans = Manrope({
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const description =
  "The Ark of Light for all Nations is the Global headquarters of Gospel Pillars Intl. Churches, located at Plot 11 Kudirat Abiola Way, Alausa Ikeja Lagos.";

export const metadata: Metadata = {
  metadataBase: new URL("https://arkoflightforallnations.com"),
  title: {
    default: "Ark of Light for All Nations",
    template: "%s — Ark of Light For All Nations",
  },
  description,
  openGraph: {
    siteName: "Ark of Light for All Nations",
    type: "website",
    locale: "en_NG",
    description,
    images: [{ url: "/images/building-aerial-golden.webp", width: 2400, height: 1687, alt: "Aerial view of the Ark of Light for All Nations building, Alausa Ikeja, Lagos" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
