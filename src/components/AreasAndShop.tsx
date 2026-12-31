import { Clock, ExternalLink, MapPin } from "lucide-react";
import { getServiceModeLabel, siteConfig } from "@/config/site";

export function AreasAndShop() {
  const hasAreas = siteConfig.areasServed && siteConfig.areasServed.length > 0;

  return (
    <section
      aria-labelledby="areas-heading"
      className="border-t border-[#D5DCE6] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2
              id="areas-heading"
              className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
            >
              Areas and shop
            </h2>
            <p className="mt-3 text-base text-[#4A5568]">
              Service options:{" "}
              <strong className="text-[#10141C]">
                {getServiceModeLabel(siteConfig.serviceMode)}
              </strong>{" "}
              in {siteConfig.city}.
            </p>

            {hasAreas ? (
              <div className="mt-4">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#4A5568]">
                  Areas covered
                </h3>
                <p className="mt-1.5 text-base text-[#10141C]">
                  {siteConfig.areasServed!.join(", ")}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-base text-[#4A5568]">
                Message us with your area in {siteConfig.city} on WhatsApp to
                confirm a home visit slot, or bring your TV to our K G Nagar
                shop.
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#1F3BFF]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#10141C]">
                    {siteConfig.businessName}
                  </h3>
                  <address className="mt-1 not-italic text-base text-[#10141C]">
                    {siteConfig.address}
                  </address>
                </div>
              </div>

              {siteConfig.openingHours ? (
                <div className="mt-4 flex items-center gap-3 text-base text-[#10141C]">
                  <Clock
                    className="h-5 w-5 shrink-0 text-[#1F3BFF]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.openingHours}</span>
                </div>
              ) : null}

              {siteConfig.googleMapsUrl ? (
                <div className="mt-5">
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F3BFF] bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#1F3BFF] transition-colors duration-150 hover:bg-[#1F3BFF] hover:text-[#FFFFFF]"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
