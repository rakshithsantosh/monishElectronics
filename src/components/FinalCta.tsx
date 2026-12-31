import { WhatsAppLink } from "./WhatsAppLink";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-[#D5DCE6] bg-[#FFFFFF]"
    >
      <div className="test-card-strip" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2
              id="final-cta-heading"
              className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-4xl"
            >
              Show us what your TV is doing.
            </h2>
            <p className="mt-2 text-base text-[#4A5568]">
              Send a quick message or photo on WhatsApp. You approve the price
              before we start.
            </p>
          </div>

          <WhatsAppLink
            id="final-whatsapp-cta"
            location="final"
            label="Chat on WhatsApp"
            className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#10141C] transition-colors duration-150 hover:bg-[#20BD5A] md:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
