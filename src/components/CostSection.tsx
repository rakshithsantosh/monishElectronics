import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "./WhatsAppLink";

export function CostSection() {
  const hasPriceRanges =
    siteConfig.priceRanges && siteConfig.priceRanges.length > 0;

  return (
    <section
      aria-labelledby="cost-heading"
      className="border-t border-[#D5DCE6] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="cost-heading"
              className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
            >
              What it costs
            </h2>
            <p className="mt-3 text-xl font-bold text-[#1F3BFF]">
              You approve the price before we start.
            </p>
            <p className="mt-3 text-base text-[#4A5568]">
              {siteConfig.visitFee
                ? `Visit and check-up: ${siteConfig.visitFee}. `
                : null}
              We inspect your TV, explain the fault in plain words, and give you
              the exact repair cost upfront. If you decide not to go ahead, we
              do not touch the TV.
            </p>
            <div className="mt-6">
              <WhatsAppLink
                location="cost"
                label="Book a TV check-up on WhatsApp"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-base font-bold text-[#10141C] transition-colors duration-150 hover:bg-[#20BD5A] sm:w-auto"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            {hasPriceRanges ? (
              <div className="overflow-hidden rounded-xl border border-[#D5DCE6]">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-[#EEF1F5] text-[#10141C]">
                    <tr>
                      <th className="px-4 py-3 font-bold">Common fault</th>
                      <th className="px-4 py-3 font-bold">Typical range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5DCE6] bg-[#FFFFFF]">
                    {siteConfig.priceRanges!.map((item) => (
                      <tr key={item.fault}>
                        <td className="px-4 py-3 font-medium text-[#10141C]">
                          {item.fault}
                          {item.note ? (
                            <span className="block text-xs text-[#4A5568]">
                              {item.note}
                            </span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#10141C]">
                          {item.range}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] p-6">
                <h3 className="font-heading text-lg font-bold text-[#10141C]">
                  How pricing works
                </h3>
                <ul className="mt-3 space-y-2.5 text-base text-[#10141C]">
                  <li className="flex gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#1F3BFF]"
                      aria-hidden="true"
                    />
                    <span>
                      Message us on WhatsApp with your TV&apos;s symptom and
                      area to book a check-up.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#1F3BFF]"
                      aria-hidden="true"
                    />
                    <span>
                      We confirm the exact part and labour cost only after
                      checking the TV.
                    </span>
                  </li>
                  {siteConfig.warranty ? (
                    <li className="flex gap-2.5">
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#1F3BFF]"
                        aria-hidden="true"
                      />
                      <span>
                        Completed repairs include a{" "}
                        {siteConfig.warranty.duration} warranty
                        {siteConfig.warranty.coverage
                          ? ` (${siteConfig.warranty.coverage})`
                          : ""}
                        .
                      </span>
                    </li>
                  ) : null}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
