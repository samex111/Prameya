import React from 'react';

export const TrustToProof = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-16 md:gap-8 mb-32">
          {/* Blind Trust Column */}
          <div className="flex-1 p-10 text-center flex flex-col items-center relative opacity-50 hover:opacity-100 transition-opacity duration-500">
            <h3 className="text-2xl font-light mb-12 text-gray-400 tracking-widest uppercase">Blind Trust</h3>
            <div className="text-7xl mb-12 grayscale filter">🔒</div>
            <div className="space-y-8 text-lg font-light">
              <div className="text-gray-500">Central Authority</div>
              <div className="w-px h-12 bg-gray-800 mx-auto"></div>
              <div className="text-gray-500">Opaque Database</div>
              <div className="w-px h-12 bg-gray-800 mx-auto"></div>
              <div className="text-gray-400 italic font-serif text-2xl">Trust the Result</div>
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="w-px h-32 md:h-full md:w-px bg-gradient-to-b from-transparent via-blue-900/50 to-transparent"></div>
          </div>
          
          {/* Provable Math Column */}
          <div className="flex-1 p-10 text-center flex flex-col items-center relative">
            <div className="absolute inset-0 bg-blue-900/5 filter blur-3xl -z-10 rounded-full"></div>
            <h3 className="text-2xl font-medium mb-12 text-blue-400 tracking-widest uppercase">Provable Math</h3>
            <div className="text-7xl mb-12">🔑</div>
            <div className="space-y-8 text-lg font-light">
              <div className="text-gray-300">Cryptographic Proof</div>
              <div className="w-px h-12 bg-blue-900/50 mx-auto"></div>
              <div className="text-gray-300">Verifiable State</div>
              <div className="w-px h-12 bg-blue-900/50 mx-auto"></div>
              <div className="text-blue-400 italic font-serif text-2xl">Verify the Result</div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          {[
            { title: 'Mathematical Auditability', desc: 'Cryptography verifies state, entirely removing human vulnerability.' },
            { title: 'Zero Single-Point Leaks', desc: 'No single entity or developer has access to the full exam state.' },
            { title: 'High-Throughput Immutability', desc: 'Tamper resistance without the speed bottlenecks of traditional blockchains.' },
            { title: 'Student-Verifiable Rankings', desc: 'Any participant can mathematically prove their rank against the dataset.' }
          ].map((feature, i) => (
            <div key={i} className="relative group">
              <div className="absolute -left-4 top-0 w-px h-0 bg-blue-500/30 group-hover:h-full transition-all duration-500 hidden md:block"></div>
              <h4 className="font-medium text-blue-400/80 mb-4 text-sm tracking-wide uppercase">{feature.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed font-light">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
