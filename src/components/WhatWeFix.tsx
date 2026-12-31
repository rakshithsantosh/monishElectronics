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
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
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
          </div>
        </div>

        <ul className="mt-6 grid gap-x-8 border-t border-[#D5DCE6] sm:grid-cols-2">
          {REPAIR_ITEMS.map(({ name, detail, Icon }) => (
            <li
              key={name}
              className="flex items-start gap-3.5 border-b border-[#D5DCE6] py-4"
            >
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1F3BFF]"
                aria-hidden="true"
              />
              <p className="text-base text-[#4A5568]">
                <strong className="font-bold text-[#10141C]">{name}:</strong>{" "}
                {detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-heading text-base font-bold text-[#10141C]">
              Brands we work on
            </h3>
            {siteConfig.brandsRepaired &&
            siteConfig.brandsRepaired.length > 0 ? (
              <p className="mt-1 text-base text-[#10141C]">
                {siteConfig.brandsRepaired.join(", ")}.
              </p>
            ) : (
              <p className="mt-1 text-base text-[#10141C]">
                We repair LED and LCD TVs across all major brands. Message us
                your TV model number on WhatsApp to confirm part availability.
              </p>
            )}
          </div>
          <p className="mt-3 shrink-0 text-xs text-[#4A5568] sm:mt-0 sm:max-w-xs sm:text-right">
            {siteConfig.brandDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
