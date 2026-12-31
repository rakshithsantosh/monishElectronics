"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

export function StickyWhatsAppBar() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const heroSection = document.getElementById("hero-section");
    const finalCta = document.getElementById("final-whatsapp-cta");

    if (!heroSection && !finalCta) {
      return;
    }

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        setHidden(visibleIds.size > 0);
      },
      { threshold: 0.05 }
    );

    if (heroSection) observer.observe(heroSection);
    if (finalCta) observer.observe(finalCta);

    return () => observer.disconnect();
  }, []);

  if (hidden) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Mobile bottom bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D5DCE6] bg-[#FFFFFF]/95 px-3 pt-2.5 backdrop-blur-xs sm:hidden"
        style={{
          paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))",
        }}
      >
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("sticky_mobile")}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-base font-bold text-[#10141C] transition-colors duration-150 hover:bg-[#20BD5A]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={`tel:+${siteConfig.phoneNumber}`}
            className="flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] px-4 py-2.5 text-sm font-bold text-[#10141C] transition-colors duration-150 hover:border-[#1F3BFF]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
        </div>
      </div>

      {/* Desktop floating button */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("sticky_desktop")}
          className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#10141C]/15 bg-[#25D366] px-5 py-3 text-base font-bold text-[#10141C] shadow-lg transition-colors duration-150 hover:bg-[#20BD5A]"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
