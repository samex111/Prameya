import React, { useState } from 'react';

export const ExamInterface = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSubmit = () => {
    setDemoState("ANSWER_SIGNED_ED25519");
    setTimeout(() => {
      setDemoState("EVENT_COMMITTED");
    }, 1500);
  };

  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 border border-white/10 text-white/50 rounded-full text-xs font-mono mb-6 uppercase tracking-widest">Pillar 2: During-Exam</div>
          <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">Cryptographic Signing</h2>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Local terminals generate Ed25519 keypairs. Students cryptographically sign every answer packet.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-start border-t border-white/10 pt-16">
          <div className="flex-1 w-full">
            <div className="flex justify-between items-end mb-8 font-mono text-sm border-b border-white/5 pb-4">
              <span className="text-white/80 uppercase tracking-widest text-xs">PRAMEYA EXAM_ENV</span>
              <span className="text-blue-500/80">02:31:42</span>
            </div>
            <div className="pt-4">
              <div className="text-xs text-gray-500 mb-6 font-mono tracking-widest">QUESTION 42 / 90</div>
              <p className="text-3xl font-light mb-12 leading-relaxed tracking-tight">What is the primary function of an Ed25519 signature in Prameya?</p>
              
              <div className="space-y-4 mb-12">
                {['Authentication', 'Encryption', 'Compression', 'Storage'].map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelected(opt)}
                    className={`w-full text-left px-8 py-6 rounded border transition-all duration-300 ${selected === opt ? 'border-blue-500/50 bg-blue-900/10 shadow-[0_0_30px_rgba(59,130,246,0.1)] text-white' : 'border-white/5 hover:border-white/20 text-gray-400 hover:text-gray-200'}`}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-3 h-3 rounded-full border ${selected === opt ? 'border-blue-500 bg-blue-500' : 'border-gray-600'}`}></div>
                      <span className="text-lg font-light tracking-wide">{opt}</span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="flex justify-end">
                <button 
                  onClick={handleSubmit}
                  disabled={!selected || demoState === "ANSWER_SIGNED_ED25519" || demoState === "EVENT_COMMITTED"}
                  className="px-10 py-5 bg-white hover:bg-gray-200 disabled:opacity-20 text-black font-medium tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                  Submit Packet
                </button>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-96">
            {(demoState === "ANSWER_SIGNED_ED25519" || demoState === "EVENT_COMMITTED") && (
              <div className="border border-blue-500/20 bg-blue-900/5 p-8 font-mono text-sm space-y-6">
                <div className="text-blue-400 mb-6 font-bold border-b border-blue-500/20 pb-4 tracking-widest uppercase">Signature Log</div>
                <div className="flex items-center gap-4 text-gray-300"><span className="text-blue-500">✓</span> <span className="font-light">Answer Captured</span></div>
                <div className="flex items-center gap-4 text-gray-300"><span className="text-blue-500">✓</span> <span className="font-light">Ed25519 Signed</span></div>
                <div className="flex items-center gap-4 text-gray-300"><span className="text-blue-500">✓</span> <span className="font-light">Timestamp Recorded</span></div>
                <div className="flex items-center gap-4 text-blue-400 mt-6 pt-6 border-t border-white/5"><span className="text-blue-500">✓</span> <span className="font-medium tracking-wide">Event Accepted</span></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
