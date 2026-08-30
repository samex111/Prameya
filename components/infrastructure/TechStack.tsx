import React from 'react';

export const TechStack = () => {
  return (
    <section id="features" className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-4xl sm:text-6xl font-light text-center mb-24 tracking-tight">Infrastructure Architecture</h2>
        
        <div className="space-y-12">
          <div className="group border-b border-white/10 pb-8 hover:border-blue-500/50 transition-colors">
            <h3 className="text-sm font-mono text-blue-500/80 uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors">Frontend & Client Security</h3>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-gray-400 font-light">
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Next.js + Tailwind CSS</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Web Crypto API</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Ed25519 key generation/signing</div>
            </div>
          </div>
          
          <div className="group border-b border-white/10 pb-8 hover:border-blue-500/50 transition-colors">
            <h3 className="text-sm font-mono text-blue-500/80 uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors">Verifiable State Machine</h3>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-gray-400 font-light">
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Node.js / Go event stream processors</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Kafka / Redis Streams</div>
            </div>
          </div>
          
          <div className="group border-b border-white/10 pb-8 hover:border-blue-500/50 transition-colors">
            <h3 className="text-sm font-mono text-blue-500/80 uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors">Cryptographic Primitives</h3>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-gray-400 font-light">
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">AES-256</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Shamir Secret Sharing</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Ed25519</div>
            </div>
          </div>
          
          <div className="group pb-8">
            <h3 className="text-sm font-mono text-blue-500/80 uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors">Deployment & Network</h3>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-gray-400 font-light">
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Distributed regional edge servers</div>
              <div className="px-5 py-2.5 rounded-full border border-white/5 bg-white/[0.01]">Geofencing + firewall restrictions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
