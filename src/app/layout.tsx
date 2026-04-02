import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Lendz Cafe | Your Neighborhood Cafe in Naalya",
  description: "Eat, Share, Repeat! Fresh breakfast, lunch & dinner with free delivery in Naalya, Namugongo, Kira. Visit us for amazing coffee and local dishes.",
  keywords: "cafe, restaurant, breakfast, lunch, dinner, delivery, Naalya, Namugongo, Kampala, coffee",
  openGraph: {
    title: "Lendz Cafe | Your Neighborhood Cafe in Naalya",
    description: "Eat, Share, Repeat! Fresh meals with free delivery in Naalya, Namugongo, Kira.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
