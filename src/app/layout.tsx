import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = `${profile.name} — ${profile.title}`;
const description = `${profile.title} at ${profile.company}. Based in ${profile.location}.`;
const ogImage = "/images/og-share.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "profile",
    title,
    description,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-brand-800 font-sans text-brand-50">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-50 focus:px-4 focus:py-2 focus:text-brand-800"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
