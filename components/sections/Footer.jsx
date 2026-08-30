"use client";

import React, { useRef } from "react";
import ParticleBackground from "@/components/ui/PartialBg";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

const NAV_1 = [
  "Vision",
  "Research",
  "Features",
  "About",
];

const NAV_2 = [
  "Privacy",
  "Terms",
  "Contact",
];

const ease = [0.22, 1, 0.36, 1];

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function Footer() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    [120, -60]
  );

  return (
    <footer
      ref={sectionRef}
      className="
    relative
    w-full
    overflow-hidden
    
 
  " style={{
        background: `
    linear-gradient(
      180deg,
      #f8fafc 0%,
      #eef2ff 45%,
      #e2e8f0 100%
    )
  `
      }}
    >



      <section
        className="
          relative
          overflow-hidden
          pt-24
          pb-14
        "
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.22), transparent 30%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.12), transparent 30%),
            linear-gradient(
              180deg,
              #60a5fa 0%,
              #3b82f6 30%,
              #2563eb 100%
            )
          `,
        }}
      >
        {/* Floating particles */}

        <ParticleBackground />

        {/* glow overlay */}

        <div
          className="
            absolute
            inset-0
            opacity-60
          "
          style={{
            background: `
              radial-gradient(circle at 50% 0%, rgba(255,255,255,0.25), transparent 50%)
            `,
          }}
        />

        {/* content */}

        <div
          className="
            relative
            z-10
            max-w-[1400px]
            mx-auto
            px-6
            md:px-12
          "
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
            <p className="text-white/90 text-lg font-light tracking-wide">
              Prameya <span className="text-white/50">| Provable Truth</span>
            </p>
            <p className="text-white/60 text-sm tracking-wide">
              © 2026 Prameya Systems
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}