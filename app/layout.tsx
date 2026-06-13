import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile, contact } from "@/lib/data";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  description: profile.tagline,
  email: `mailto:${contact.email}`,
  url: siteUrl,
  sameAs: [contact.linkedin],
  knowsAbout: [
    "Software Architecture",
    "Backend Development",
    "Cloud Computing",
    "Data Engineering",
    "AI Engineering",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Gunadarma University",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: profile.location,
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Fachrudin Nur Alfiansyah — Software Architecture & Data/AI Engineering",
  description:
    "Information Systems graduate & backend engineer who blends solid software architecture with a growing focus on Data & AI engineering — building fast, reliable, cloud-native applications.",
  keywords: [
    "Fachrudin Nur Alfiansyah",
    "Software Architecture",
    "Data Engineering",
    "AI Engineering",
    "Backend Developer",
    "Portfolio",
  ],
  openGraph: {
    title:
      "Fachrudin Nur Alfiansyah — Software Architecture & Data/AI Engineering",
    description:
      "Information Systems graduate & backend engineer who blends solid software architecture with a growing focus on Data & AI engineering — building fast, reliable, cloud-native applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Fachrudin Nur Alfiansyah — Software Architecture & Data/AI Engineering",
    description:
      "Information Systems graduate & backend engineer who blends solid software architecture with a growing focus on Data & AI engineering — building fast, reliable, cloud-native applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
