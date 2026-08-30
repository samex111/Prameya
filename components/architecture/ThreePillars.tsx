import React from 'react';

export const ThreePillars = () => {
  return (
    <section id="how-it-works" className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-24">
          <h2 className="text-4xl sm:text-6xl font-light mb-4 tracking-tight">A Three-Pillar Architecture</h2>
          <p className="text-gray-400 text-xl font-light">For zero-trust exams at India scale.</p>
        </div>
        
        <div className="flex flex-col gap-32">
          {/* Pillar 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
            <div className="lg:col-span-5 relative">
              <div className="text-8xl md:text-[150px] font-serif text-gray-900 absolute -top-10 -left-6 md:-left-12 -z-10 group-hover:text-blue-900/20 transition-colors duration-700">01</div>
              <div className="inline-block border border-white/10 text-white/50 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-6">Phase 1: Pre-Exam</div>
              <h3 className="text-3xl md:text-5xl font-light mb-6 tracking-tight">Vaulting & Sharding</h3>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                Problem setter groups encrypt question subsets with AES-256. Decryption keys are divided using Shamir's Secret Sharing (SSS) into a 15-out-of-20 threshold distributed across independent state Guardian nodes.
              </p>
            </div>
            <div className="lg:col-span-7 h-[400px] relative overflow-hidden rounded-lg filter grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100">
              <img src="/crypto-lock.jpg" alt="Vaulting and Sharding" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent hidden lg:block"></div>
            </div>
          </div>
          
          {/* Pillar 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
            <div className="lg:col-span-7 h-[400px] relative overflow-hidden rounded-lg order-2 lg:order-1 bg-blue-900/5 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-700">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black"></div>
              <div className="text-8xl group-hover:scale-110 transition-transform duration-1000 opacity-50 font-serif italic text-blue-500">Sign.</div>
              <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-transparent hidden lg:block"></div>
            </div>
            <div className="lg:col-span-5 relative order-1 lg:order-2 lg:pl-12">
              <div className="text-8xl md:text-[150px] font-serif text-gray-900 absolute -top-10 -left-6 md:-left-12 -z-10 group-hover:text-blue-900/20 transition-colors duration-700">02</div>
              <div className="inline-block border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-6">Phase 2: During-Exam</div>
              <h3 className="text-3xl md:text-5xl font-light mb-6 tracking-tight">Cryptographic Signing</h3>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                Local terminals generate Ed25519 public-private keypairs. Students cryptographically sign every answer packet. Submissions push to an immutable public Event Queue (Verifiable State Machine), not direct SQL writes.
              </p>
            </div>
          </div>
          
          {/* Pillar 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
            <div className="lg:col-span-5 relative">
              <div className="text-8xl md:text-[150px] font-serif text-gray-900 absolute -top-10 -left-6 md:-left-12 -z-10 group-hover:text-blue-900/20 transition-colors duration-700">03</div>
              <div className="inline-block border border-white/10 text-white/50 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-6">Phase 3: Post-Exam</div>
              <h3 className="text-3xl md:text-5xl font-light mb-6 tracking-tight">Public Verification</h3>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                The public event ledger allows any student or independent calculator to run, aggregate, and mathematically verify the entire rank list without relying on a central authority.
              </p>
            </div>
            <div className="lg:col-span-7 h-[400px] relative overflow-hidden rounded-lg bg-white/5 flex items-center justify-center filter grayscale group-hover:grayscale-0 transition-all duration-700">
              <div className="text-9xl text-gray-800 group-hover:text-white transition-colors duration-1000 font-light">◈</div>
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent hidden lg:block"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
