import type { Metadata } from "next";
import { Geist_Mono, Lato } from "next/font/google";
import type { ReactNode } from "react";

import { SITE, SOCIAL_LINKS } from "@/content/site";

import "./globals.css";

// Variable CSS properties go on <html>, the same element as the @theme tokens in globals.css
// (font-sans, font-mono) that read them.
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

// Structured data for search engines: the site, and the person it is about. `sameAs` links the
// social profiles so Google can connect them to this site.
const PERSON_ID = `${SITE.url}/#person`;
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profile`,
      url: SITE.url,
      name: SITE.title,
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE.name,
      url: SITE.url,
      jobTitle: SITE.jobTitle,
      sameAs: SOCIAL_LINKS.map(({ href }) => href),
      knowsAbout: SITE.knowsAbout,
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${lato.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="overflow-x-hidden bg-bg leading-8 text-fg antialiased">
        <script
          type="application/ld+json"
          // JSON-LD is data, not code. Escaping "<" keeps any value from closing the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
