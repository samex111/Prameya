import React from 'react';

export const ThroughputComparison = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-24">
          <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">The definitive cure for India-scale throughput.</h2>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Web2 speed (handling 25 lakh concurrent students) + Web3 security guarantees.</p>
        </div>
        
        <div className="border border-white/10 rounded-lg overflow-hidden bg-white/[0.01] backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] font-mono text-sm">
          <div className="grid grid-cols-4 font-medium border-b border-white/10 bg-white/5 uppercase tracking-widest text-xs">
            <div className="p-6 text-gray-500">Metric</div>
            <div className="p-6 text-gray-400">Legacy CBTs</div>
            <div className="p-6 text-gray-400">Pure Blockchain</div>
            <div className="p-6 text-blue-400 font-bold bg-blue-900/10">Prameya</div>
          </div>
          
          {[
            { metric: 'Throughput (Speed)', leg: 'Fast (Centralized SQL)', bc: 'Extremely Slow (< 50 TPS)', prameya: 'Fast (20,000+ TPS via Event Queues)' },
            { metric: 'Tamper-Resistance', leg: 'Weak (Vulnerable to DB manipulation)', bc: '100% Tamper-Proof', prameya: '100% Tamper-Proof (Ed25519 signatures)' },
            { metric: 'Auditability', leg: 'Zero (Opaque Black Box)', bc: 'Complete (Public Ledger)', prameya: 'Complete (Verifiable State Machine)' },
            { metric: 'Cost / Overhead', leg: 'Low', bc: 'High (Massive Gas Fees)', prameya: 'Low (Zero Gas Fees, Web2 Infra)' },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-4 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
              <div className="p-6 text-gray-400 font-medium">{row.metric}</div>
              <div className="p-6 text-gray-600 font-light">{row.leg}</div>
              <div className="p-6 text-gray-600 font-light">{row.bc}</div>
              <div className="p-6 text-blue-400/80 font-light flex items-center justify-between bg-blue-900/5 group">
                <span className="group-hover:text-blue-300 transition-colors">{row.prameya}</span>
                <span className="text-blue-500 hidden sm:inline-block opacity-50 group-hover:opacity-100">✓</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
