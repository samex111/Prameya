import React from 'react';

export const QuestionVault = ({ demoState }: { demoState: string }) => {
  const isUnlocked = ["EXAM_UNLOCKED", "EXAM_ACTIVE", "ANSWER_SIGNED_ED25519", "EVENT_COMMITTED"].includes(demoState);

  return (
    <section id="demo" className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 border border-white/10 text-white/50 rounded-full text-xs font-mono mb-6 uppercase tracking-widest">Pillar 1: Pre-Exam</div>
          <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">Vaulting & Sharding</h2>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Problem setter groups encrypt subsets with AES-256 before reaching the vault.</p>
        </div>
        
        <div className="max-w-4xl mx-auto border-t border-white/10 pt-8">
          <div className="flex justify-between items-end mb-8 font-mono text-sm">
            <span className="text-white/80 uppercase tracking-widest text-xs">Prameya Vault</span>
            <span className="text-blue-500/80">500 Records Secured</span>
          </div>
          
          <div className="space-y-1 font-mono text-sm">
            {[
              { id: 'Q-0001', hash: '8A477B21...39FA' },
              { id: 'Q-0002', hash: '91C2F091...A81C' },
              { id: 'Q-0003', hash: 'F83A144C...D921' },
              { id: 'Q-0004', hash: '7B912CC3...E842' },
            ].map((q, i) => (
              <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-b border-white/5 group hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded">
                <span className="text-white/90 w-24 mb-2 sm:mb-0">{q.id}</span>
                <span className="text-gray-500 flex-1 truncate px-4 group-hover:text-gray-400 transition-colors hidden sm:block">{isUnlocked ? "Decrypted Content Visible" : q.hash}</span>
                <div className="flex items-center gap-6">
                  <span className="text-gray-600 text-xs">AES-256</span>
                  {isUnlocked ? (
                    <span className="text-blue-400 text-lg">🔓</span>
                  ) : (
                    <span className="text-gray-600 text-lg">🔒</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
