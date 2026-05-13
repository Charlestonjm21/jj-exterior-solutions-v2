import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "J&J Exterior Solutions — Pressure Washing in Burlington, NC",
  description:
    "Bring your home back to life. Professional pressure washing for homes and businesses across Burlington and the Piedmont Triad. 15+ years of experience.",
  metadataBase: new URL("https://jandjexteriors.com"),
  openGraph: {
    title: "J&J Exterior Solutions",
    description:
      "Professional pressure washing in Burlington, NC. Houses, driveways, decks, commercial.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-bone text-ink antialiased selection:bg-rust selection:text-bone">
        {children}
      </body>
    </html>
  );
}
