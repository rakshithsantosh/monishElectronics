import { CheckCircle2, XCircle } from "lucide-react";

export function RepairOrReplace() {
  return (
    <section
      aria-labelledby="repair-replace-heading"
      className="border-t border-[#D5DCE6] bg-[#EEF1F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h2
            id="repair-replace-heading"
            className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
          >
            Repair or replace?
          </h2>
          <p className="mt-2 text-base text-[#4A5568]">
            We will tell you honestly if a repair is not worth paying for.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Green card: Worth repairing */}
          <div className="rounded-2xl border-2 border-[#16A34A]/35 bg-[#F0FDF4] p-6">
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="h-6 w-6 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <h3 className="font-heading text-lg font-extrabold text-[#14532D]">
                Usually worth repairing
              </h3>
            </div>
            <p className="mt-3 text-base text-[#14532D]">
              Backlight failure, power supply faults, loose HDMI ports, and main
              board issues. These often cost a fraction of a new TV.
            </p>
          </div>

          {/* Red card: Better to replace */}
          <div className="rounded-2xl border-2 border-[#DC2626]/35 bg-[#FEF2F2] p-6">
            <div className="flex items-center gap-2.5">
              <XCircle
                className="h-6 w-6 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
              <h3 className="font-heading text-lg font-extrabold text-[#7F1D1D]">
                Usually better to replace
              </h3>
            </div>
            <p className="mt-3 text-base text-[#7F1D1D]">
              A physically cracked screen on a smaller or older TV. Panel glass
              cannot be fixed, only replaced, and a new panel can cost close to
              a new set.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
