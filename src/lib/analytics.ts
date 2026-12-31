"use client";

import { siteConfig } from "@/config/site";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

export function trackWhatsAppClick(location: string, fault?: string): void {
  if (!siteConfig.analyticsId || typeof window === "undefined") {
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", {
      location,
      fault: fault || "none",
    });
  }
}
