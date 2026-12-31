import { getServiceModeLabel, siteConfig } from "@/config/site";
import { InteractiveTV } from "./InteractiveTV";

export function Hero() {
  const facts: string[] = [getServiceModeLabel(siteConfig.serviceMode)];
  if (siteConfig.warranty) {
    facts.push(`${siteConfig.warranty.duration} repair warranty`);
  }
  if (siteConfig.yearsInBusiness) {
    facts.push(`${siteConfig.yearsInBusiness}+ years in ${siteConfig.city}`);
  } else {
    facts.push(`K G Nagar, ${siteConfig.city}`);
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pb-14 lg:pt-10"
    >
      <div className="max-w-3xl">
        <h1
          id="hero-heading"
          className="font-heading text-3xl font-extrabold leading-[1.08] text-[#10141C] sm:text-5xl lg:text-[3.25rem]"
        >
          Your TV, back on. LED and LCD repair in {siteConfig.city}.
        </h1>
        <p className="mt-3 text-base text-[#4A5568] sm:text-lg">
          Send a quick photo or message on WhatsApp. You approve the price
          before we start.
        </p>
        <p className="mt-3 text-sm font-medium text-[#10141C]">
          {facts.join(" · ")}
        </p>
      </div>

      <InteractiveTV />
    </section>
  );
}
