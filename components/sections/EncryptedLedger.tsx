import React from 'react';

export const EncryptedLedger = ({ demoState }: { demoState: string }) => {
  const isUnlocked = demoState !== "LOCKED" && demoState !== "GUARDIANS_RELEASING";

  return (
    <section className="py-24 bg-[#060810] text-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-light mb-4">Encrypted Question Ledger</h2>
          <p className="text-gray-400">Questions are committed to a tamper-evident ledger. The content remains hidden until the authorized threshold is met.</p>
        </div>
        
        <div className="bg-[#0a0d18] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="bg-gray-900/80 px-6 py-4 border-b border-gray-800 flex justify-between items-center text-sm font-mono text-gray-400">
            <span>Ledger Status: <span className="text-blue-400">Tamper-evident</span></span>
            <span>Encryption: <span className="text-white">AES-256</span></span>
          </div>
          
          <div className="p-6 space-y-3 font-mono text-sm">
            {[
              { id: 'Q-0001', hash: '7fA9b32c81...91C2', unlock: 'What is the sum of...' },
              { id: 'Q-0002', hash: '83B19f0a2d...4D92', unlock: 'Solve the equation...' },
              { id: 'Q-0003', hash: '1A92c73b9e...F81A', unlock: 'Which of the following...' },
              { id: 'Q-0004', hash: '99C1d45a7f...A721', unlock: 'Determine the velocity...' },
            ].map((q, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-gray-800/30 rounded border border-gray-700/50">
                <span className="text-blue-400">{q.id}</span>
                <span className="text-gray-500 hidden sm:block">{isUnlocked ? q.unlock : q.hash}</span>
                {isUnlocked ? (
                  <span className="text-green-400">DECRYPTED</span>
                ) : (
                  <span className="text-gray-400">ENCRYPTED</span>
                )}
              </div>
            ))}
          </div>
          
          {!isUnlocked && (
            <div className="p-6 bg-gray-800/10 border-t border-gray-800 text-center">
              <p className="text-gray-400 text-sm mb-2">ACCESS LOCKED</p>
              <p className="text-gray-500 text-xs">Required guardian threshold: 15 / 20</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
