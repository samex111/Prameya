import React, { useEffect } from 'react';
export const ResultDashboard = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  useEffect(() => {
    if (demoState === "EXAM_CLOSED") {
      setTimeout(() => setDemoState("PUBLIC_LEDGER_AVAILABLE"), 2000);
    }
  }, [demoState, setDemoState]);

  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <div className="inline-block px-4 py-1.5 border border-white/10 text-white/50 rounded-full text-xs font-mono mb-6 uppercase tracking-widest">Pillar 3: Post-Exam</div>
        <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">Public Verification</h2>
        <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">The public event ledger allows any student or independent calculator to verify the entire rank list.</p>
        
        {demoState === "EXAM_CLOSED" && <div className="mt-16 text-blue-500/80 animate-pulse font-mono tracking-widest uppercase text-sm">Closing Exam Window...</div>}
        {demoState === "PUBLIC_LEDGER_AVAILABLE" && <div className="mt-16 text-blue-400 font-mono font-medium tracking-widest uppercase">✓ PUBLIC LEDGER AVAILABLE FOR AUDIT</div>}
      </div>
    </section>
  );
};
