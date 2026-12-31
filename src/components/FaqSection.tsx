import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FaqItem {
  question: string;
  answer: string;
}

function buildFaqItems(): FaqItem[] {
  const items: FaqItem[] = [];

  // 1. Home visits
  if (siteConfig.serviceMode === "both") {
    items.push({
      question: "Do you do home visits or should I bring the TV to the shop?",
      answer: `Both options are available in ${siteConfig.city}. We can visit your home, or you can drop the TV off at our shop (${siteConfig.address}).`,
    });
  } else if (siteConfig.serviceMode === "home") {
    items.push({
      question: "Do you visit my home to check the TV?",
      answer: `Yes, we offer home visits across ${siteConfig.city}.`,
    });
  } else {
    items.push({
      question: "Where do I bring my TV for repair?",
      answer: `You can drop your TV off at our shop: ${siteConfig.address}.`,
    });
  }

  // 2. Repair time (only if supplied)
  if (siteConfig.repairTurnaround) {
    items.push({
      question: "How long does a TV repair take?",
      answer: siteConfig.repairTurnaround,
    });
  }

  // 3. Warranty (only if supplied)
  if (siteConfig.warranty) {
    const coverageNote = siteConfig.warranty.coverage
      ? ` It covers ${siteConfig.warranty.coverage}.`
      : "";
    items.push({
      question: "Do repairs come with a warranty?",
      answer: `Yes, repairs include a ${siteConfig.warranty.duration} warranty.${coverageNote}`,
    });
  }

  // 4. Cracked screens
  items.push({
    question: "Can you fix a cracked TV screen?",
    answer:
      "A cracked panel cannot be repaired, only replaced. Send us a photo and your TV model on WhatsApp and we will tell you honestly whether replacement is worth the cost.",
  });

  // 5. Brands (only if confirmed list is supplied)
  if (siteConfig.brandsRepaired && siteConfig.brandsRepaired.length > 0) {
    items.push({
      question: "Which TV brands do you repair?",
      answer: `We repair ${siteConfig.brandsRepaired.join(", ")}. ${siteConfig.brandDisclaimer}`,
    });
  }

  // 6. Payment (only if supplied)
  if (siteConfig.paymentMethods && siteConfig.paymentMethods.length > 0) {
    items.push({
      question: "How can I pay after the repair?",
      answer: `We accept ${siteConfig.paymentMethods.join(", ")}. You only pay after approving the quote and checking the repaired TV.`,
    });
  }

  return items;
}

export function FaqSection() {
  const items = buildFaqItems();

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-[#D5DCE6] bg-[#EEF1F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
          >
            Common questions
          </h2>

          <div className="mt-6 space-y-3">
            {items.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-[#D5DCE6] bg-[#FFFFFF]"
              >
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 font-bold text-[#10141C] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#4A5568] transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-[#D5DCE6] px-5 py-4 text-base text-[#4A5568]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
