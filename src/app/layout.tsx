import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { getStore } from "@/lib/data/store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = getStore();
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.daacdataconsult.com.ng";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.organizationName}`,
    },
    description: settings.seoDescription,
    keywords: [
      "DAAC Data Consult",
      "data consultancy in Kano",
      "data analysis services in Nigeria",
      "research consultancy in Nigeria",
      "business intelligence consulting",
      "statistical consulting",
      "monitoring and evaluation Nigeria",
    ],
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: settings.organizationName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      url: baseUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
    },
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = getStore();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.organizationName,
    description: settings.seoDescription,
    url: settings.website,
    email: settings.email,
    telephone: settings.primaryPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 23 Hadeija Road, CBN Quarters",
      addressLocality: "Kano",
      addressRegion: "Kano State",
      addressCountry: "NG",
    },
    founder: {
      "@type": "Person",
      name: settings.managingDirector,
      jobTitle: "Managing Director / CEO",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
