import { siteConfig } from "@/config/site";
import {
  Cpu,
  HdmiPort,
  Lightbulb,
  Monitor,
  PlugZap,
  Tv,
  Volume2,
} from "lucide-react";

const REPAIR_ITEMS = [
  {
    name: "Backlight",
    detail: "Sound plays with a dark or dim screen when LED strips fail.",
    Icon: Lightbulb,
  },
  {
    name: "Panel",
    detail: "Display issues such as vertical lines or colour distortion.",
    Icon: Monitor,
  },
  {
    name: "Power supply",
    detail: "TV stays on standby, clicks, or will not power on at all.",
    Icon: PlugZap,
  },
  {
    name: "Main board",
    detail: "Stuck on the logo, restarting on its own, or unresponsive.",
    Icon: Cpu,
  },
  {
    name: "Sound",
    detail: "Distorted audio, crackling speakers, or no sound output.",
    Icon: Volume2,
  },
  {
    name: "HDMI and ports",
    detail: "Loose or dead HDMI, USB, and AV input sockets.",
    Icon: HdmiPort,
  },
  {
    name: "Smart TV software",
    detail: "Boot loops, frozen apps, or Wi-Fi connection trouble.",
    Icon: Tv,
  },
];

export function WhatWeFix() {
  return (
    <section
      aria-labelledby="fix-heading"
      className="border-t border-[#D5DCE6] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="fix-heading"
              className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
            >
              What we fix
            </h2>
            <p className="mt-2 text-base text-[#4A5568]">
              LED and LCD television repairs, from power faults to display
              issues.
            </p>

            <ul className="mt-6 divide-y divide-[#D5DCE6] border-y border-[#D5DCE6]">
              {REPAIR_ITEMS.map(({ name, detail, Icon }) => (
                <li
                  key={name}
                  className="flex items-start gap-3.5 py-3.5 sm:items-center"
                >
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1F3BFF] sm:mt-0"
                    aria-hidden="true"
                  />
                  <p className="text-base text-[#4A5568]">
                    <strong className="font-bold text-[#10141C]">
                      {name}:
                    </strong>{" "}
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] p-6">
              <h3 className="font-heading text-lg font-bold text-[#10141C]">
                Brands we work on
              </h3>
              {siteConfig.brandsRepaired &&
              siteConfig.brandsRepaired.length > 0 ? (
                <p className="mt-3 text-base leading-relaxed text-[#10141C]">
                  {siteConfig.brandsRepaired.join(", ")}.
                </p>
              ) : (
                <p className="mt-3 text-base leading-relaxed text-[#10141C]">
                  We repair LED and LCD TVs across all major brands. Send your
                  TV model number on WhatsApp to confirm part availability.
                </p>
              )}
              <p className="mt-4 border-t border-[#D5DCE6] pt-3 text-xs text-[#4A5568]">
                {siteConfig.brandDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
