"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { MessageCircle, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

export type FaultId =
  | "sound-no-picture"
  | "lines"
  | "wont-turn-on"
  | "flicker"
  | "cracked"
  | "other";

interface FaultOption {
  id: FaultId;
  label: string;
  buttonLabel: string;
  explanation: string;
}

const FAULT_OPTIONS: FaultOption[] = [
  {
    id: "sound-no-picture",
    label: "Sound but no picture",
    buttonLabel: "Chat about sound, no picture",
    explanation: "Often a backlight fault. The panel itself may be fine.",
  },
  {
    id: "lines",
    label: "Lines on screen",
    buttonLabel: "Chat about lines on screen",
    explanation: "Can be a panel, connection or display board fault.",
  },
  {
    id: "wont-turn-on",
    label: "Won't turn on",
    buttonLabel: "Chat about TV not turning on",
    explanation: "Often a power supply or main board fault.",
  },
  {
    id: "flicker",
    label: "Flickering or dim",
    buttonLabel: "Chat about flickering or dim screen",
    explanation: "Often the backlight or power supply.",
  },
  {
    id: "cracked",
    label: "Cracked screen",
    buttonLabel: "Chat about cracked screen",
    explanation:
      "A cracked panel can't be repaired, only replaced. We'll tell you if it's worth it.",
  },
  {
    id: "other",
    label: "Something else",
    buttonLabel: "Chat about your TV issue",
    explanation:
      "Tell us what you're seeing on WhatsApp and we'll arrange a check-up.",
  },
];

type ScreenPhase = "healthy" | "fault" | "repairing";

export function InteractiveTV() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const [selectedFault, setSelectedFault] = useState<FaultOption | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [phase, setPhase] = useState<ScreenPhase>("healthy");
  const [activeVisualFault, setActiveVisualFault] = useState<FaultId | null>(
    null
  );
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (recoverTimerRef.current) {
      clearTimeout(recoverTimerRef.current);
      recoverTimerRef.current = null;
    }
  };

  const triggerFaultSequence = (faultId: FaultId) => {
    clearTimers();
    setActiveVisualFault(faultId);

    if (shouldReduceMotion) {
      setPhase("healthy");
      return;
    }

    setPhase("fault");
    timerRef.current = setTimeout(() => {
      setPhase("repairing");
      recoverTimerRef.current = setTimeout(() => {
        setPhase("healthy");
      }, 650);
    }, 1500);
  };

  // Intro: healthy TV briefly loses picture once and recovers, then waits
  useEffect(() => {
    if (hasPlayedIntro || shouldReduceMotion || !isInView) {
      return;
    }

    const startDelay = setTimeout(() => {
      setHasPlayedIntro(true);
      setActiveVisualFault("flicker");
      setPhase("fault");
      timerRef.current = setTimeout(() => {
        setPhase("repairing");
        recoverTimerRef.current = setTimeout(() => {
          setPhase("healthy");
          setActiveVisualFault(null);
        }, 650);
      }, 950);
    }, 600);

    return () => {
      clearTimeout(startDelay);
    };
  }, [hasPlayedIntro, shouldReduceMotion, isInView]);

  // Pause timers when scrolled off-screen
  useEffect(() => {
    if (!isInView) {
      clearTimers();
    }
  }, [isInView]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectFault = (option: FaultOption) => {
    setSelectedFault(option);
    setHasPlayedIntro(true);
    triggerFaultSequence(option.id);
  };

  const handleReplay = () => {
    const faultToShow = selectedFault?.id ?? "sound-no-picture";
    setHasPlayedIntro(true);
    triggerFaultSequence(faultToShow);
  };

  const whatsappUrl = buildWhatsAppUrl({
    fault: selectedFault?.label,
    brand: selectedBrand || undefined,
    size: selectedSize || undefined,
  });

  const ctaLabel = selectedFault
    ? selectedFault.buttonLabel
    : "Chat on WhatsApp";

  const showFaultOverlay =
    isInView && phase === "fault" && activeVisualFault !== null;
  const isRepairing = isInView && phase === "repairing";
  const standbyRed = showFaultOverlay && activeVisualFault === "wont-turn-on";

  return (
    <div
      ref={containerRef}
      className="mt-5 grid w-full gap-5 lg:mt-8 lg:grid-cols-12 lg:items-start lg:gap-10"
    >
      {/* Left column: Compact sticky TV on mobile (~40% smaller), full size on desktop */}
      <div className="sticky top-2 z-30 min-w-0 w-full rounded-xl bg-[#EEF1F5]/95 py-1.5 backdrop-blur-xs lg:static lg:col-span-7 lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
        <div className="mx-auto max-w-[235px] sm:max-w-[320px] lg:max-w-2xl">
          {/* TV Outer Bezel */}
          <div className="relative rounded-[12px] border-[2px] border-[#1A202C] bg-[#10141C] p-1.5 shadow-[0_14px_30px_-14px_rgba(16,20,28,0.35)] sm:rounded-[14px] sm:border-[3px] sm:p-2.5 lg:p-3.5">
            {/* Screen Viewport (16:9) */}
            <div className="relative aspect-video w-full overflow-hidden rounded-[5px] bg-[#0B0E14] sm:rounded-[6px]">
              {/* Healthy Restored Picture (Original Abstract CSS/SVG Scene) */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  opacity:
                    showFaultOverlay &&
                    (activeVisualFault === "wont-turn-on" ||
                      activeVisualFault === "other")
                      ? 0
                      : showFaultOverlay &&
                          activeVisualFault === "sound-no-picture"
                        ? 0.08
                        : showFaultOverlay && activeVisualFault === "flicker"
                          ? [1, 0.35, 0.85, 0.28, 0.95]
                          : 1,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : showFaultOverlay && activeVisualFault === "flicker"
                      ? { duration: 1.5, ease: "easeInOut" }
                      : { duration: 0.3 }
                }
              >
                <svg
                  viewBox="0 0 800 450"
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1F3BFF" />
                      <stop offset="55%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#FFD23F" />
                    </linearGradient>
                    <linearGradient id="hillGrad1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10141C" />
                      <stop offset="100%" stopColor="#1E293B" />
                    </linearGradient>
                    <linearGradient id="hillGrad2" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#25D366" />
                      <stop offset="100%" stopColor="#0EA5E9" />
                    </linearGradient>
                  </defs>
                  <rect width="800" height="450" fill="url(#skyGrad)" />
                  {/* Geometric sun & animated halo */}
                  <circle cx="590" cy="135" r="72" fill="#FFD23F" />
                  <motion.circle
                    cx="590"
                    cy="135"
                    r="105"
                    fill="#FFD23F"
                    animate={
                      shouldReduceMotion || !isInView || showFaultOverlay
                        ? { opacity: 0.22, scale: 1 }
                        : { opacity: [0.18, 0.32, 0.18], scale: [1, 1.06, 1] }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  {/* Abstract horizon waves */}
                  <path
                    d="M0 295 Q 200 220 410 285 T 800 265 L 800 450 L 0 450 Z"
                    fill="url(#hillGrad2)"
                    opacity="0.92"
                  />
                  <path
                    d="M0 345 Q 250 285 490 345 T 800 325 L 800 450 L 0 450 Z"
                    fill="url(#hillGrad1)"
                  />
                  {/* Crisp colour reference blocks */}
                  <rect
                    x="44"
                    y="38"
                    width="54"
                    height="10"
                    rx="5"
                    fill="#FFFFFF"
                    opacity="0.85"
                  />
                  <rect
                    x="108"
                    y="38"
                    width="24"
                    height="10"
                    rx="5"
                    fill="#FFD23F"
                  />
                  <rect
                    x="44"
                    y="388"
                    width="130"
                    height="14"
                    rx="7"
                    fill="#FFFFFF"
                    opacity="0.25"
                  />
                </svg>
              </motion.div>

              {/* Fault 1: Sound but no picture (moving sound bars over nearly black screen) */}
              {showFaultOverlay && activeVisualFault === "sound-no-picture" ? (
                <div
                  className="absolute inset-0 flex items-end justify-center bg-[#07090D]/80 pb-3 sm:pb-6"
                  aria-hidden="true"
                >
                  <div className="flex items-end gap-1 sm:gap-1.5">
                    {[18, 34, 24, 42, 28, 38, 20].map((h, i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 rounded-t bg-[#25D366] sm:w-2"
                        initial={{ height: 6 }}
                        animate={{ height: [6, h, 10, h * 0.7] }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay: i * 0.08,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Fault 2: Lines on screen (coloured vertical lines) */}
              {showFaultOverlay && activeVisualFault === "lines" ? (
                <div
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                >
                  <div className="absolute inset-y-0 left-[22%] w-[3px] bg-[#25D366] opacity-90" />
                  <div className="absolute inset-y-0 left-[23.2%] w-[2px] bg-[#FF3B30] opacity-85" />
                  <div className="absolute inset-y-0 left-[24.5%] w-[4px] bg-[#FFD23F] opacity-95" />
                  <div className="absolute inset-y-0 left-[61%] w-[2px] bg-[#00F0FF] opacity-90" />
                  <div className="absolute inset-y-0 left-[62%] w-[3px] bg-[#FF00FF] opacity-85" />
                  <div className="absolute inset-y-0 left-[63.2%] w-[2px] bg-[#FFFFFF] opacity-90" />
                  <div className="absolute inset-y-0 left-[84%] w-[3px] bg-[#1F3BFF] opacity-90" />
                </div>
              ) : null}

              {/* Fault 5: Cracked screen */}
              {showFaultOverlay && activeVisualFault === "cracked" ? (
                <svg
                  viewBox="0 0 800 450"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="520,175 630,90 790,140 760,310 560,340 460,240"
                    fill="#0B0E14"
                    opacity="0.72"
                  />
                  <g
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.92"
                  >
                    <line x1="560" y1="195" x2="420" y2="70" />
                    <line x1="560" y1="195" x2="670" y2="30" />
                    <line x1="560" y1="195" x2="780" y2="155" />
                    <line x1="560" y1="195" x2="740" y2="380" />
                    <line x1="560" y1="195" x2="500" y2="430" />
                    <line x1="560" y1="195" x2="360" y2="275" />
                    <line x1="485" y1="130" x2="540" y2="95" />
                    <line x1="640" y1="175" x2="680" y2="230" />
                    <line x1="530" y1="295" x2="465" y2="320" />
                  </g>
                  <circle cx="560" cy="195" r="7" fill="#FFFFFF" />
                </svg>
              ) : null}

              {/* Fault 6: Something else (Soft "No Signal" screen) */}
              {showFaultOverlay && activeVisualFault === "other" ? (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A2233] text-center"
                  aria-hidden="true"
                >
                  <div className="rounded-md border border-[#FFFFFF]/25 bg-[#10141C]/80 px-3 py-1.5 sm:px-5 sm:py-2.5">
                    <p className="font-mono text-xs font-semibold tracking-widest text-[#FFFFFF] sm:text-sm">
                      NO SIGNAL
                    </p>
                  </div>
                </div>
              ) : null}

              {/* Repairing sweep beam */}
              {isRepairing && !shouldReduceMotion ? (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#25D366]/70 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "550%" }}
                  transition={{ duration: 0.65, ease: "easeInOut" }}
                />
              ) : null}

              {/* Subtle glass reflection */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.06]"
                aria-hidden="true"
              />
            </div>

            {/* Bottom Bezel Trim + Standby LED */}
            <div className="mt-1.5 flex items-center justify-between px-1.5 sm:mt-2 sm:px-2">
              <span className="h-1 w-8 rounded-full bg-[#2D3748] sm:w-10" />
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 sm:h-2 sm:w-2 ${
                  standbyRed
                    ? "bg-[#EF4444] shadow-[0_0_6px_#EF4444]"
                    : isRepairing
                      ? "bg-[#FFD23F] shadow-[0_0_6px_#FFD23F]"
                      : "bg-[#25D366]"
                }`}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* TV Stand */}
          <div className="mx-auto flex flex-col items-center" aria-hidden="true">
            <div className="h-3 w-10 bg-[#2D3748] sm:h-4 sm:w-14 lg:h-5 lg:w-16" />
            <div className="h-2 w-28 rounded-full bg-[#1A202C] sm:w-36 lg:h-2.5 lg:w-44" />
          </div>

          {/* Controls below TV */}
          <div className="mt-1 flex items-center justify-between gap-2 px-1 sm:mt-2">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#1F3BFF] transition-colors duration-150 hover:bg-[#FFFFFF] sm:gap-2 sm:px-3 sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>See the fault again</span>
            </button>

            <p className="text-xs font-medium text-[#4A5568]">
              {showFaultOverlay && activeVisualFault
                ? "Showing symptom..."
                : isRepairing
                  ? "Restoring display..."
                  : "Picture restored"}
            </p>
          </div>
        </div>
      </div>

      {/* Right column: Symptom Selector + Brand/Size + WhatsApp CTA */}
      <div className="min-w-0 w-full rounded-2xl border border-[#D5DCE6] bg-[#FFFFFF] p-4 sm:p-5 lg:col-span-5">
        <fieldset>
          <legend className="font-heading text-xl font-bold text-[#10141C]">
            What&apos;s your TV doing?
          </legend>

          <div
            role="radiogroup"
            aria-label="What's your TV doing?"
            className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
          >
            {FAULT_OPTIONS.map((option) => {
              const isSelected = selectedFault?.id === option.id;
              return (
                <label
                  key={option.id}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isSelected
                      ? "border-[#1F3BFF] bg-[#1F3BFF]/[0.06] text-[#10141C]"
                      : "border-[#D5DCE6] bg-[#FFFFFF] text-[#10141C] hover:border-[#10141C]/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="tv-fault"
                    value={option.id}
                    checked={isSelected}
                    onChange={() => handleSelectFault(option)}
                    className="h-4 w-4 accent-[#1F3BFF]"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Polite live region for screen readers */}
        <div
          aria-live="polite"
          className="mt-3 min-h-[54px] rounded-xl bg-[#EEF1F5] px-3.5 py-2.5 text-sm text-[#10141C]"
        >
          {selectedFault ? (
            <>
              <p className="font-medium">{selectedFault.explanation}</p>
              <p className="mt-1 text-xs text-[#4A5568]">
                We confirm the cause after checking your TV.
              </p>
            </>
          ) : (
            <p className="text-[#4A5568]">
              Tap a symptom above to see it on the screen and pre-fill your
              WhatsApp message. We confirm the cause after checking your TV.
            </p>
          )}
        </div>

        {/* Optional Brand & Size quick taps */}
        <div className="mt-3 space-y-2.5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
              Brand (optional)
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {siteConfig.tvBrandOptions.map((brand) => {
                const active = selectedBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedBrand(active ? "" : brand)}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "border-[#10141C] bg-[#10141C] text-[#FFFFFF]"
                        : "border-[#D5DCE6] bg-[#FFFFFF] text-[#10141C] hover:border-[#10141C]/50"
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5568]">
              Screen size (optional)
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {siteConfig.tvSizeOptions.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSize(active ? "" : size)}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "border-[#10141C] bg-[#10141C] text-[#FFFFFF]"
                        : "border-[#D5DCE6] bg-[#FFFFFF] text-[#10141C] hover:border-[#10141C]/50"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Primary Hero WhatsApp CTA */}
        <div id="hero-whatsapp-cta" className="mt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("hero", selectedFault?.label)}
            className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-center text-base font-bold text-[#10141C] transition-colors duration-150 hover:bg-[#20BD5A] active:scale-[0.99]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ctaLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
