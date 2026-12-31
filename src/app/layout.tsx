import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import "./globals.css";

const anekLatin = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-anek-latin",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#EEF1F5",
};

const descriptionParts = [
  `LED and LCD TV repair in ${siteConfig.city} by ${siteConfig.businessName}.`,
  "Home visits and shop drop-off.",
  siteConfig.warranty ? `${siteConfig.warranty.duration} repair warranty.` : "",
  "Message us on WhatsApp with your TV symptom.",
].filter(Boolean);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `LED & LCD TV Repair in ${siteConfig.city} | ${siteConfig.businessName}`,
  description: descriptionParts.join(" "),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `LED & LCD TV Repair in ${siteConfig.city} | ${siteConfig.businessName}`,
    description: descriptionParts.join(" "),
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.businessName,
  },
};

function buildLocalBusinessJsonLd() {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
    telephone: `+${siteConfig.phoneNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.city,
      addressCountry: "IN",
    },
  };

  if (siteConfig.openingHours) {
    jsonLd.openingHours = siteConfig.openingHours;
  }

  if (siteConfig.areasServed && siteConfig.areasServed.length > 0) {
    jsonLd.areaServed = siteConfig.areasServed;
  }

  if (siteConfig.googleMapsUrl) {
    jsonLd.hasMap = siteConfig.googleMapsUrl;
  }

  return jsonLd;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="en-IN" className={anekLatin.variable}>
      <body className="font-sans antialiased selection:bg-[#FFD23F] selection:text-[#10141C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {siteConfig.analyticsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.analyticsId}');`}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
