"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BackgroundLayer } from "./BackgroundLayer";
import { NetworkSVG } from "./NetworkSVG";
import { FloatingCard } from "./FloatingCard";
import { CenterLogo } from "./CenterLogo";
import { MobileNetworkLayout } from "./MobileNetworkLayout";
import { floatingCards, centerCard, networkPaths } from "./data";
import { REFERENCE_WIDTH, REFERENCE_HEIGHT } from "./types";

interface HeroSectionProps {
  /** Path to the background photo (place it in /public). */
  backgroundSrc: string;
  /** Your logo mark, rendered inside the center card. Defaults to a placeholder. */
  logo?: ReactNode;
}

const DefaultLogo = () => (
  <svg viewBox="0 0 32 32" className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true">
    <path d="M4 4 L28 28 M28 4 L4 28" stroke="black" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/**
 * Animated hero network section: background photo, SVG connection
 * network, floating glass cards, and a center logo card that the whole
 * network funnels into.
 *
 * Desktop/tablet (sm+) uses the five-branch funnel from the reference.
 * Mobile uses the reference site's own mobile pattern — a single trunk
 * with two cross-connectors — rather than a scaled-down version of the
 * desktop layout (see MobileNetworkLayout.tsx for why).
 */
export function HeroSection({ backgroundSrc, logo }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Background moves slowest, SVG a bit more, cards the most — all subtle.
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const networkY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, 54]);

  const logoMark = logo ?? <DefaultLogo />;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    sectionRef.current.style.setProperty("--mouse-x", `${x}px`);
    sectionRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative isolate w-full overflow-hidden bg-black [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)] group"
    >
      {/* 1) Dark / Barely visible base layer */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 opacity-20 filter grayscale blur-[1px]">
        <BackgroundLayer src={backgroundSrc} alt="" />
      </motion.div>

      {/* 2) Bright / Spotlight layer (masked by cursor) */}
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
        style={{
          y: bgY,
          maskImage: "radial-gradient(200px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(200px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)"
        }}
      >
        <BackgroundLayer src={backgroundSrc} alt="" />
        {/* Adds a warm cinematic tint to the illuminated area */}
        <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay"></div>
      </motion.div>

      <div className="relative mx-auto w-full max-w-5xl px-4 pb-40 pt-20 sm:pb-56 sm:pt-24 z-10">
        
        {/* HERO CONTENT */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-24 relative z-20">
          
          {/* Top Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-950/50 px-4 py-1.5 text-xs font-semibold tracking-widest text-gray-400 backdrop-blur-md uppercase">
            PRAMEYA — PROVABLE TRUTH
          </div>

          {/* Heading */}
          <h1 className="mb-8 max-w-4xl font-sans text-5xl font-light tracking-tight text-white sm:text-7xl leading-[1.1]">
            WE FIXED THE <br />
            <span className="font-serif italic text-blue-400">NEET LEAK PROBLEM.</span>
          </h1>

          {/* Subheading */}
          <p className="mb-10 max-w-2xl text-lg text-gray-400 sm:text-xl font-light leading-relaxed">
            Prameya eliminates paper leaks, result tampering, and opaque examination processes through cryptographic enforcement and publicly verifiable mathematics.<br className="hidden sm:block" />
            <span className="font-medium text-gray-300 mt-2 block">Provable Math.</span>
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-transform hover:scale-[1.03] active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Explore Prameya
            </button>
            <button 
              onClick={() => {
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 rounded-full bg-transparent px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-white/5 border border-gray-800">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-blue-400"><path d="M8 5v14l11-7z"/></svg>
              See How It Works
            </button>
          </div>
        </div>

        {/* Desktop / tablet: 734x405 reference frame, five-branch funnel. */}
        <div className="relative mx-auto hidden aspect-[734/405] w-full sm:block z-20">
          <motion.div style={{ y: networkY }} className="absolute inset-0">
            <NetworkSVG paths={networkPaths} width={REFERENCE_WIDTH} height={REFERENCE_HEIGHT} />
          </motion.div>

          <motion.div style={{ y: cardsY }} className="absolute inset-0">
            {floatingCards.map((card) => (
              <FloatingCard key={card.id} card={card} />
            ))}
            <CenterLogo position={centerCard}>{logoMark}</CenterLogo>
          </motion.div>
        </div>

        {/* Mobile: trunk + branches, its own layout entirely. */}
        <div className="relative z-20">
          <MobileNetworkLayout logo={logoMark} />
        </div>
      </div>
    </section>
  );
}
