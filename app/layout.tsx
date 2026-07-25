import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muddi.example.com"), // ← replace with your deployed domain
  title: "Muddi — Meta Ads for Home Services",
  description:
    "Meta Ads management for concrete coatings, ADU builders, remodelers, and home service companies. 29+ accounts. One focus: cost per lead goes down, lead quality goes up.",
  openGraph: {
    title: "Muddi — Meta Ads for Home Services",
    description:
      "Meta Ads management for concrete coatings, ADU builders, remodelers, and home service companies. 29+ accounts managed.",
    images: ["/og-image.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="bg-bg font-sans text-body antialiased">{children}</body>
    </html>
  );
}
