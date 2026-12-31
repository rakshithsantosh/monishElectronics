import { Phone, Tv } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="border-b border-[#D5DCE6] bg-[#FFFFFF]">
      <div className="test-card-strip" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-4">
          <a
            href="#top"
            className="font-heading inline-flex items-center gap-2.5 truncate text-xl font-extrabold tracking-tight text-[#10141C] sm:text-2xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10141C] text-[#FFD23F]">
              <Tv className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="truncate">{siteConfig.businessName}</span>
          </a>
          {siteConfig.openingHours ? (
            <span className="text-sm text-[#4A5568]">
              {siteConfig.openingHours}
            </span>
          ) : null}
        </div>

        <a
          href={`tel:+${siteConfig.phoneNumber}`}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-[#D5DCE6] bg-[#EEF1F5] px-3.5 py-2 text-sm font-semibold text-[#10141C] transition-colors duration-150 hover:border-[#1F3BFF] hover:text-[#1F3BFF]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </header>
  );
}
