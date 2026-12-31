import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-[#D5DCE6] bg-[#10141C] pb-24 text-[#EEF1F5] sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <p className="font-heading text-xl font-extrabold text-[#FFFFFF]">
              {siteConfig.businessName}
            </p>
            <address className="mt-2 not-italic text-sm text-[#D5DCE6]">
              {siteConfig.address}
            </address>
            {siteConfig.openingHours ? (
              <p className="mt-1 text-sm text-[#D5DCE6]">
                Hours: {siteConfig.openingHours}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col items-start md:items-end">
            <a
              href={`tel:+${siteConfig.phoneNumber}`}
              className="inline-flex min-h-[44px] items-center text-base font-bold text-[#FFFFFF] underline-offset-4 hover:underline"
            >
              {siteConfig.phoneDisplay}
            </a>
            <p className="mt-2 text-xs text-[#A0AEC0]">
              {siteConfig.brandDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
