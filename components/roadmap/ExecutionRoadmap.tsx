import React from 'react';

export const ExecutionRoadmap = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-4xl sm:text-6xl font-light text-center mb-24 tracking-tight">Execution Roadmap</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          <div className="relative group">
            <div className="absolute -left-4 top-0 w-px h-0 bg-blue-500/30 group-hover:h-full transition-all duration-500 hidden md:block"></div>
            <div className="text-6xl font-light text-blue-500/20 mb-4 tracking-tighter">30</div>
            <h3 className="text-2xl font-light mb-2 uppercase tracking-widest text-white">Days</h3>
            <h4 className="text-blue-500/80 font-mono text-xs tracking-widest uppercase mb-8">Core Integration & Audit</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Finalize SSS key distribution</li>
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Integrate Ed25519 signature validation with Kafka event queue</li>
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Third-party cryptographic security audit</li>
            </ul>
          </div>
          
          <div className="relative group">
            <div className="absolute -left-4 top-0 w-px h-0 bg-blue-500/30 group-hover:h-full transition-all duration-500 hidden md:block"></div>
            <div className="text-6xl font-light text-blue-500/20 mb-4 tracking-tighter">60</div>
            <h3 className="text-2xl font-light mb-2 uppercase tracking-widest text-white">Days</h3>
            <h4 className="text-blue-500/80 font-mono text-xs tracking-widest uppercase mb-8">National Pilot & Security</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Launch live pilot</li>
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Center-specific public key grinding</li>
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Defend against remote solvers</li>
            </ul>
          </div>
          
          <div className="relative group">
            <div className="absolute -left-4 top-0 w-px h-0 bg-blue-500/30 group-hover:h-full transition-all duration-500 hidden md:block"></div>
            <div className="text-6xl font-light text-blue-500/20 mb-4 tracking-tighter">90</div>
            <h3 className="text-2xl font-light mb-2 uppercase tracking-widest text-white">Days</h3>
            <h4 className="text-blue-500/80 font-mono text-xs tracking-widest uppercase mb-8">Enterprise Production</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> HSM integration for guardian nodes</li>
              <li className="flex gap-4"><span className="text-blue-500/50">—</span> Production release for 25-lakh concurrent users</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
