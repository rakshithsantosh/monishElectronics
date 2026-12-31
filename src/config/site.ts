export type ServiceMode = "home" | "shop" | "both";

export interface PriceRangeItem {
  fault: string;
  range: string;
  note?: string;
}

export interface ReviewItem {
  author: string;
  area?: string;
  rating: number;
  text: string;
  date?: string;
}

export interface PhotoItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface SiteConfig {
  businessName: string;
  /** Digits only with country code, e.g. "919008506504" */
  whatsappNumber: string;
  /** Digits only with country code for tel: links */
  phoneNumber: string;
  /** Formatted phone number for display */
  phoneDisplay: string;
  city: string;
  address: string;
  googleMapsUrl?: string;
  openingHours?: string;
  yearsInBusiness?: number;
  serviceMode: ServiceMode;
  warranty?: {
    duration: string;
    coverage?: string;
  };
  visitFee?: string;
  priceRanges?: PriceRangeItem[];
  /** Confirmed brands repaired, listed as plain text in What We Fix */
  brandsRepaired?: string[];
  /** Quick-tap brand options for the customer's own TV in the hero */
  tvBrandOptions: string[];
  /** Quick-tap screen size options in inches */
  tvSizeOptions: string[];
  areasServed?: string[];
  repairTurnaround?: string;
  paymentMethods?: string[];
  reviews?: ReviewItem[];
  photos?: PhotoItem[];
  googleReviewsUrl?: string;
  brandDisclaimer: string;
  /** Optional GA4 measurement ID (e.g. "G-XXXXXXXXXX") */
  analyticsId?: string;
  /** Canonical production URL without trailing slash */
  siteUrl: string;
}

export const siteConfig: SiteConfig = {
  businessName: "Monish Electronics",
  whatsappNumber: "919008506504",
  phoneNumber: "919008506504",
  phoneDisplay: "+91 90085 06504",
  city: "Bangalore",
  address: "#51, R K Utt Layout, K G Nagar Main Road, Bangalore 560019",
  // Optional / pending details: leave undefined until confirmed so nothing is invented
  googleMapsUrl: undefined,
  openingHours: undefined,
  yearsInBusiness: undefined,
  serviceMode: "both",
  warranty: {
    duration: "1 year",
    coverage: undefined,
  },
  visitFee: undefined,
  priceRanges: undefined,
  brandsRepaired: undefined,
  tvBrandOptions: [
    "Samsung",
    "LG",
    "Sony",
    "Mi",
    "TCL",
    "OnePlus",
    "Vu",
    "Panasonic",
    "Other",
  ],
  tvSizeOptions: ["32 inch", "43 inch", "50 inch", "55 inch", "65 inch+"],
  areasServed: undefined,
  repairTurnaround: undefined,
  paymentMethods: undefined,
  reviews: [],
  photos: [],
  googleReviewsUrl: undefined,
  brandDisclaimer:
    "Independent repair service. Brand names belong to their owners.",
  analyticsId: process.env.NEXT_PUBLIC_GA_ID || undefined,
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://monishelectronics.in",
};

function validateSiteConfig(config: SiteConfig): void {
  const wa = config.whatsappNumber.trim();
  const city = config.city.trim();

  const isPlaceholderWa =
    !wa ||
    !/^\d{10,15}$/.test(wa) ||
    /^(91)?(x+|0+|1234567890)$/i.test(wa) ||
    wa.includes("[") ||
    wa.includes("]");

  if (isPlaceholderWa) {
    throw new Error(
      `[site.ts] Invalid or placeholder whatsappNumber ("${config.whatsappNumber}"). Set a valid country-code + digits-only WhatsApp number before building.`
    );
  }

  const isPlaceholderCity =
    !city ||
    city.includes("[") ||
    city.includes("]") ||
    /^(city|your city|placeholder)$/i.test(city);

  if (isPlaceholderCity) {
    throw new Error(
      `[site.ts] Invalid or placeholder city ("${config.city}"). Set a valid city name before building.`
    );
  }
}

if (process.env.NODE_ENV === "production") {
  validateSiteConfig(siteConfig);
}

export function getServiceModeLabel(mode: ServiceMode): string {
  switch (mode) {
    case "home":
      return "Home visits";
    case "shop":
      return "Shop drop-off";
    case "both":
      return "Home visits & shop drop-off";
  }
}
