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
      id="hero-section"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-4 pb-10 pt-5 sm:px-6 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-10"
    >
      <div className="max-w-3xl">
        <h1 id="hero-heading" className="font-heading text-[#10141C]">
          <span className="block text-3xl font-extrabold leading-[1.06] sm:text-5xl lg:text-[3.5rem]">
            Your TV, back on.
          </span>
          <span className="mt-1 block text-lg font-bold text-[#4A5568] sm:mt-2 sm:text-2xl">
            LED and LCD TV repair in {siteConfig.city}.
          </span>
        </h1>
        <p className="mt-2.5 text-base text-[#4A5568] sm:text-lg">
          Tell us what your TV is doing on WhatsApp. We check the TV in person
          and you approve the price before we start.
        </p>
        <p className="mt-2 text-xs font-medium text-[#10141C] sm:text-sm">
          {facts.join(" · ")}
        </p>
      </div>

      <InteractiveTV />
    </section>
  );
}
