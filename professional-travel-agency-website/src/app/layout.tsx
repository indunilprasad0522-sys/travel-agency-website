import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import IntroAnimation from "@/components/IntroAnimation";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lankavoyage.com'),
  title: {
    default: "LankaVoyage | #1 Travel Agency in Sri Lanka - Premium Tours & Holidays",
    template: "%s | LankaVoyage Sri Lanka"
  },
  description: "Book your dream Sri Lankan holiday with LankaVoyage. We offer premium tour packages, luxury hotels, expert guides, and authentic cultural experiences. Plan your adventure today!",
  keywords: [
    "Sri Lanka Travel", "Sri Lanka Tours", "Lanka Voyage", "Sigiriya", "Ella Nine Arch", 
    "Galle Fort Tours", "Kandy Tooth Temple", "Mirissa Whale Watching", "Sri Lanka Booking", 
    "Best Travel Agency Sri Lanka", "Sri Lanka Vacation Packages", "Luxury Travel Sri Lanka"
  ],
  authors: [{ name: "LankaVoyage Team" }],
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
      'si-LK': '/si',
      'ru-RU': '/ru',
      'zh-CN': '/zh',
      'de-DE': '/de',
      'fr-FR': '/fr',
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lankavoyage.com",
    siteName: "LankaVoyage Sri Lanka",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LankaVoyage - Premium Sri Lankan Adventures"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "LankaVoyage | Premium Sri Lankan Travel Agency",
    description: "Discover the best of Sri Lanka with our curated tour packages and expert local guides.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'G-1234567890', // Placeholder
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://lankavoyage.com" />
      </head>
      <body className={`${jakarta.variable} font-sans bg-slate-50 text-slate-900 antialiased`}>
        <LanguageProvider>
          <IntroAnimation />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "LankaVoyage Sri Lanka",
            "alternateName": "Lanka Voyage",
            "url": "https://lankavoyage.com",
            "logo": "https://lankavoyage.com/images/og-image.jpg",
            "image": "https://lankavoyage.com/images/og-image.jpg",
            "description": "Premium travel agency in Sri Lanka. We offer luxury tour packages, authentic cultural experiences, and expert guides for Sigiriya, Ella, Kandy, and more.",
            "telephone": "+94771234567",
            "email": "info@lankavoyage.com",
            "priceRange": "$$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "123 Galle Road",
              "addressLocality": "Colombo 03",
              "addressRegion": "Western Province",
              "postalCode": "00300",
              "addressCountry": "LK"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 6.9271,
              "longitude": 79.8612
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
              ],
              "opens": "08:00",
              "closes": "21:00"
            },
            "sameAs": [
              "https://www.facebook.com/lankavoyage",
              "https://www.instagram.com/lankavoyage",
              "https://twitter.com/lankavoyage"
            ]
          }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "LankaVoyage",
            "url": "https://lankavoyage.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://lankavoyage.com/destinations?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }) }}
        />
      </body>
    </html>
  );
}
