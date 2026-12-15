"use client";

import React from "react";
import {
  Music2,
  Volume2,
  Headphones,
  Calendar,
  Users,
  Sliders,
  Shield,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  text: string;
}

const features: Feature[] = [
  { icon: Music2, text: "Personalizirani glazbeni koncept" },
  { icon: Volume2, text: "Profesionalni razglas" },
  { icon: Headphones, text: "Kompletna audio oprema prilagođena prostoru događaja" },
  { icon: Calendar, text: "Vođenje programa i jasna struktura večeri" },
  { icon: Users, text: "Koordinacija s fotografom i ostalim izvođačima" },
  { icon: Sliders, text: "Fleksibilnost i prilagodba atmosferi" },
  { icon: Shield, text: "Regulirana autorska prava (ZAMP)" },
];

/** One copy of the pills. `pr-*` equals `gap-*`, so two copies laid side by side repeat exactly. */
function FeatureGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-3 pr-3 md:gap-4 md:pr-4 ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <li
            key={feature.text}
            className="flex shrink-0 items-center gap-2.5 rounded-full border bg-white/[0.03] px-4 py-2.5 md:px-5 md:py-3"
          >
            <Icon className="h-4 w-4 shrink-0 text-blue-400 md:h-5 md:w-5" aria-hidden />
            <span className="whitespace-nowrap text-sm font-medium text-gray-300 md:text-base">
              {feature.text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Infinite marquee of what a booking includes. Edges fade out, it pauses on hover, and with
 * "reduce motion" it stops and wraps into rows instead of scrolling.
 */
export function FeaturesCarousel() {
  return (
    <section className="relative w-full overflow-hidden bg-section-solid py-10 md:py-13">
      {/* Edges fade out (mask); no fade when the strip stands still for "reduce motion". */}
      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-visible motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center motion-reduce:[&>ul]:flex-wrap motion-reduce:[&>ul]:justify-center motion-reduce:[&>ul]:pr-0">
          <FeatureGroup />
          <FeatureGroup hidden />
        </div>
      </div>
    </section>
  );
}
