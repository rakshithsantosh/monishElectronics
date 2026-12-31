export function RepairOrReplace() {
  return (
    <section
      aria-labelledby="repair-replace-heading"
      className="border-t border-[#D5DCE6] bg-[#EEF1F5]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-2xl border-l-4 border-[#FFD23F] bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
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

            <div className="space-y-3 text-base text-[#10141C] lg:col-span-7">
              <p>
                <strong>Usually worth repairing:</strong> backlight failure,
                power supply faults, loose HDMI ports, and main board issues.
                These often cost a fraction of a new TV.
              </p>
              <p>
                <strong>Usually better to replace:</strong> a physically cracked
                screen on a smaller or older TV. Panel glass cannot be fixed,
                only replaced, and a new panel can cost close to a new set.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
