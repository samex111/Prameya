"use client";
import React, { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

// Hero
import { HeroSection } from "@/components/hero";
import Image from "next/image";

// Problem & Architecture
import { CentralizedTrust } from "@/components/problem/CentralizedTrust";
import { TrustToProof } from "@/components/architecture/TrustToProof";

// Pillar 1: Pre-Exam
import { QuestionVault } from "@/components/pre-exam/QuestionVault";
import { GuardianNetwork } from "@/components/pre-exam/GuardianNetwork";

// Pillar 2: Exam
import { ExamInterface } from "@/components/exam/ExamInterface";
import { EventStream } from "@/components/ledger/EventStream";
import { ExamWindow } from "@/components/exam/ExamWindow";

// Pillar 3: Post-Exam / Results
import { ResultDashboard } from "@/components/results/ResultDashboard";
import { RankVerification } from "@/components/results/RankVerification";
import { AuditEmerald } from "@/components/results/AuditEmerald";
import { ThreePillars } from "@/components/architecture/ThreePillars";
import { ScoreAudit } from "@/components/results/ScoreAudit";
import { ThroughputComparison } from "@/components/infrastructure/ThroughputComparison";
import { TechStack } from "@/components/infrastructure/TechStack";
import { GeoFenceNetwork } from "@/components/infrastructure/GeoFenceNetwork";
import { IndiaScale } from "@/components/scale/IndiaScale";
import { ExecutionRoadmap } from "@/components/roadmap/ExecutionRoadmap";


export type PrameyaState =
  | "QUESTION_SUBMISSION"
  | "AES_256_VAULTED"
  | "KEY_SHARDED"
  | "GUARDIAN_THRESHOLD_PENDING"
  | "15_OF_20_REACHED"
  | "EXAM_UNLOCKED"
  | "EXAM_ACTIVE"
  | "ANSWER_SIGNED_ED25519"
  | "EVENT_COMMITTED"
  | "EXAM_CLOSED"
  | "PUBLIC_LEDGER_AVAILABLE"
  | "SIGNATURES_VERIFIED"
  | "SCORE_RECONSTRUCTED"
  | "RANK_RECONSTRUCTED"
  | "AUDIT_EMERALD";

export default function LandingPage() {
  const [demoState, setDemoState] = useState<string>("QUESTION_SUBMISSION");

  return (
    <main className="bg-black text-white min-h-screen selection:bg-blue-500/30">
      <Navbar />
      
      <HeroSection
        backgroundSrc="/bg-image.png"
        logo={
          <div className="flex flex-col items-center justify-center gap-1 sm:gap-2">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <img src="/prameya-logo.jpg" alt="Prameya Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-mono text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-[#060810] text-center leading-tight px-1">
              Public<br/>Verification
            </span>
          </div>
        }
      />

      <ThreePillars />     {/* The Problem */}
      <CentralizedTrust />
      <TrustToProof />

      {/* Pillar 1: Pre-Exam Vaulting & Sharding */}
      <QuestionVault demoState={demoState} />
      <GuardianNetwork demoState={demoState} setDemoState={setDemoState} />

      {/* Pillar 2: During-Exam Cryptographic Signing */}
      {["EXAM_UNLOCKED", "EXAM_ACTIVE", "ANSWER_SIGNED_ED25519", "EVENT_COMMITTED"].includes(demoState) && (
        <ExamInterface demoState={demoState} setDemoState={setDemoState} />
      )}
      
      {["EVENT_COMMITTED", "EXAM_CLOSED", "PUBLIC_LEDGER_AVAILABLE"].includes(demoState) && (
        <EventStream demoState={demoState} />
      )}

      <ExamWindow />    {/* Pillar 3: Post-Exam Public Verification */}
      {["EXAM_CLOSED", "PUBLIC_LEDGER_AVAILABLE", "SIGNATURES_VERIFIED", "SCORE_RECONSTRUCTED", "RANK_RECONSTRUCTED", "AUDIT_EMERALD"].includes(demoState) && (
        <>
          <ResultDashboard demoState={demoState} setDemoState={setDemoState} />
          <RankVerification demoState={demoState} setDemoState={setDemoState} />
        </>
      )}

      {demoState === "AUDIT_EMERALD" && <AuditEmerald />}

      
      {demoState === "AUDIT_EMERALD" && <ScoreAudit />}
      
      <ThroughputComparison />
      <TechStack />
      <GeoFenceNetwork />
      <IndiaScale />
      <ExecutionRoadmap />

      {/* Final CTA / Slogan */}

      <section className="py-32 text-center">
        <h2 className="text-4xl sm:text-6xl font-light mb-6">Exam fraud is a mathematical problem.</h2>
        <h2 className="text-4xl sm:text-6xl font-bold text-blue-400">Prameya is the mathematical cure.</h2>
      </section>

      <Footer />
    </main>
  );
}
