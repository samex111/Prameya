import React from 'react';

export const AuditEmerald = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <div className="inline-block mb-16 relative">
          <div className="absolute inset-0 bg-blue-500/10 filter blur-[60px] rounded-full scale-150"></div>
          <div className="text-blue-500/80 font-mono tracking-[0.5em] text-xs mb-8 uppercase">◈ Audit Emerald ◈</div>
          <div className="w-40 h-40 mx-auto bg-gradient-to-br from-blue-500/20 to-blue-900/40 rounded-lg transform rotate-45 flex items-center justify-center shadow-[0_0_100px_rgba(59,130,246,0.3)] border border-blue-500/50 backdrop-blur-md">
            <div className="transform -rotate-45 text-5xl font-light text-white drop-shadow-md tracking-tighter">#4,281</div>
          </div>
        </div>
        
        <h2 className="text-4xl sm:text-5xl font-light text-white mb-6 tracking-tight">Result Verified</h2>
        <p className="text-xl text-gray-400 mb-16 font-light">4,280 candidates have verifiable scores greater than yours.</p>
        
        <div className="grid grid-cols-2 gap-6 max-w-md mx-auto font-mono text-sm">
          <div className="border border-white/10 bg-white/[0.02] p-5 rounded flex items-center gap-4 hover:border-blue-500/30 transition-colors">
            <span className="text-blue-500 text-xl font-light">✓</span> <span className="text-gray-300 font-light tracking-wide uppercase text-xs">Event Integrity</span>
          </div>
          <div className="border border-white/10 bg-white/[0.02] p-5 rounded flex items-center gap-4 hover:border-blue-500/30 transition-colors">
            <span className="text-blue-500 text-xl font-light">✓</span> <span className="text-gray-300 font-light tracking-wide uppercase text-xs">Signature Integrity</span>
          </div>
          <div className="border border-white/10 bg-white/[0.02] p-5 rounded flex items-center gap-4 hover:border-blue-500/30 transition-colors">
            <span className="text-blue-500 text-xl font-light">✓</span> <span className="text-gray-300 font-light tracking-wide uppercase text-xs">Score Integrity</span>
          </div>
          <div className="border border-white/10 bg-white/[0.02] p-5 rounded flex items-center gap-4 hover:border-blue-500/30 transition-colors">
            <span className="text-blue-500 text-xl font-light">✓</span> <span className="text-gray-300 font-light tracking-wide uppercase text-xs">Rank Integrity</span>
          </div>
        </div>
      </div>
    </section>
  );
};
