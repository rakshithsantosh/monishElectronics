const STEPS = [
  {
    number: "01",
    title: "Send a photo or video on WhatsApp",
    description:
      "Tell us what the TV is doing. A short phone video or photo of the screen helps us prepare.",
  },
  {
    number: "02",
    title: "We check the TV and quote",
    description:
      "We inspect the TV at your home or our K G Nagar shop and give you a clear total price.",
  },
  {
    number: "03",
    title: "You approve and we repair",
    description:
      "Work starts only after you agree to the quote. We test picture, sound and ports before handover.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="border-t border-[#D5DCE6] bg-[#EEF1F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2
          id="how-heading"
          className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
        >
          How it works
        </h2>

        <div className="relative mt-8 grid gap-8 md:grid-cols-3 md:gap-8">
          {/* Desktop horizontal signal line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-6 hidden h-[2px] bg-[#D5DCE6] md:block"
          >
            <div className="h-full w-full bg-[#1F3BFF]" />
          </div>

          {STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#1F3BFF] bg-[#FFFFFF] font-heading text-lg font-extrabold text-[#1F3BFF]">
                {step.number}
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-[#10141C]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-base text-[#4A5568]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
