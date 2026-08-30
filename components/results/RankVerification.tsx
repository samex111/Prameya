import React, { useState } from 'react';

export const RankVerification = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  const [verifying, setVerifying] = useState(false);

  const startVerification = () => {
    setVerifying(true);
    setDemoState("SIGNATURES_VERIFIED");
    setTimeout(() => setDemoState("SCORE_RECONSTRUCTED"), 1000);
    setTimeout(() => setDemoState("RANK_RECONSTRUCTED"), 2000);
    setTimeout(() => setDemoState("AUDIT_EMERALD"), 3000);
  };

  if (demoState === "AUDIT_EMERALD") return null; // Let AuditEmerald take over

  return (
    <section className="py-16 text-white relative">
      <div className="container mx-auto px-4 max-w-md">
        <div className="border border-white/10 rounded-lg p-10 bg-white/[0.01] backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="mb-8">
            <label className="block text-xs font-mono text-gray-500 mb-3 uppercase tracking-widest">Candidate ID</label>
            <div className="w-full border-b border-white/20 bg-transparent py-3 font-mono text-gray-200 text-lg">STU-18492</div>
          </div>
          
          {!verifying ? (
            <button onClick={startVerification} className="w-full py-5 bg-white hover:bg-gray-200 text-black font-medium tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Verify My Result
            </button>
          ) : (
            <div className="space-y-5 font-mono text-sm text-gray-400">
              <div className="flex justify-between items-center"><span className="tracking-wide">Fetching public events...</span><span className="text-blue-500 text-lg">✓</span></div>
              {demoState !== "PUBLIC_LEDGER_AVAILABLE" && <div className="flex justify-between items-center"><span className="tracking-wide">Verifying Ed25519 signatures...</span><span className="text-blue-500 text-lg">✓</span></div>}
              {(demoState === "SCORE_RECONSTRUCTED" || demoState === "RANK_RECONSTRUCTED") && <div className="flex justify-between items-center"><span className="tracking-wide">Reconstructing score...</span><span className="text-blue-500 text-lg">✓</span></div>}
              {demoState === "RANK_RECONSTRUCTED" && <div className="flex justify-between items-center"><span className="tracking-wide">Calculating ranking...</span><span className="text-blue-500 text-lg">✓</span></div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
