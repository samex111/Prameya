"use client";

import React, { useEffect, useState } from "react";

type DemoState =
  | "QUESTION_SUBMISSION"
  | "AES_256_VAULTED"
  | "KEY_SHARDED"
  | "GUARDIANS_RELEASING"
  | "EXAM_UNLOCKED"
  | string;

interface GuardianNetworkProps {
  demoState: DemoState;
  setDemoState: React.Dispatch<React.SetStateAction<string>>;
}

export const GuardianNetwork = ({
  demoState,
  setDemoState,
}: GuardianNetworkProps) => {
  const [guardians, setGuardians] = useState(0);

  const startReleasing = () => {
    setGuardians(0);
    setDemoState("GUARDIANS_RELEASING");
  };

  useEffect(() => {
    if (demoState !== "GUARDIANS_RELEASING") {
      return;
    }

    const interval = setInterval(() => {
      setGuardians((prev) => {
        if (prev >= 15) {
          clearInterval(interval);
          setDemoState("EXAM_UNLOCKED");
          return 15;
        }

        return prev + 1;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [demoState, setDemoState]);

  const locked =
    demoState === "QUESTION_SUBMISSION" ||
    demoState === "AES_256_VAULTED" ||
    demoState === "KEY_SHARDED";

  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="mb-6 text-4xl sm:text-6xl font-light tracking-tight">
          Shamir Secret Sharing
        </h2>

        <p className="mb-20 text-gray-400 text-lg font-light max-w-2xl mx-auto">
          Decryption keys are divided into a 15-out-of-20 threshold
          distributed across independent Guardian nodes.
        </p>

        <div className="relative mx-auto mb-16 flex h-[400px] w-[400px] items-center justify-center overflow-hidden rounded-full border border-white/5 shadow-[0_0_80px_rgba(59,130,246,0.1)] group">
          <img
            src="/shamir-secret.jpg"
            alt="Shamir Secret Sharing"
            className="absolute inset-0 h-full w-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-1000 grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          <div className="relative z-10 text-center">
            <div className="text-8xl font-light font-serif text-white drop-shadow-lg tracking-tighter">
              {guardians}
              <span className="text-5xl text-gray-500">/20</span>
            </div>

            <div className="mt-4 text-xs font-mono uppercase tracking-widest text-blue-500/80">
              Guardian Consensus
            </div>
          </div>
        </div>

        {locked && (
          <button
            onClick={startReleasing}
            className="rounded-full bg-white text-black px-10 py-5 text-sm font-medium tracking-wide transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Simulate Exam Unlock
          </button>
        )}

        {demoState === "GUARDIANS_RELEASING" && (
          <div className="animate-pulse font-mono uppercase text-blue-400 text-sm tracking-widest">
            Reconstructing Threshold...
          </div>
        )}

        {demoState === "EXAM_UNLOCKED" && (
          <div className="inline-block rounded border border-blue-500/30 bg-blue-900/10 p-6 backdrop-blur-sm">
            <div className="font-mono font-medium text-blue-400 mb-2">
              THRESHOLD REACHED
            </div>

            <div className="text-sm text-gray-400 font-light">
              KEY RELEASE AUTHORIZED — EXAM UNLOCKED
            </div>
          </div>
        )}
      </div>
    </section>
  );
};