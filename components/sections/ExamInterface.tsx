import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const ExamInterface = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSubmit = () => {
    setDemoState("SUBMISSION_RECORDED");
    setTimeout(() => {
      setDemoState("EXAM_CLOSED");
    }, 4000);
  };

  return (
    <section className="py-24 bg-[#060810] text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-light mb-4">Exam Interface</h2>
          <p className="text-gray-400">The student's real experience, cryptographically signed.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Main Exam Area */}
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden flex-1 shadow-2xl">
            <div className="bg-gray-800 px-6 py-4 flex justify-between items-center border-b border-gray-700">
              <span className="font-mono text-sm tracking-widest text-gray-400">TRUSTLESS EXAM</span>
              <span className="font-mono text-sm text-blue-400">02:31:42</span>
            </div>
            <div className="p-8">
              <div className="text-sm text-gray-500 mb-6 font-mono">Question 42 / 90</div>
              <p className="text-xl font-light mb-8 leading-relaxed">Which of the following cryptographic concepts allows a secret to be divided into parts, giving each participant its own unique part?</p>
              
              <div className="space-y-3 mb-10">
                {['AES Encryption', 'Shamir Secret Sharing', 'Merkle Trees', 'Zero-Knowledge Proofs'].map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelected(opt)}
                    className={`w-full text-left px-6 py-4 rounded-lg border ${selected === opt ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'} transition-all`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selected === opt ? 'border-blue-500' : 'border-gray-600'}`}>
                        {selected === opt && <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>}
                      </div>
                      <span>{opt}</span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <button className="px-6 py-3 text-gray-400 hover:text-white">Previous</button>
                <button 
                  onClick={handleSubmit}
                  disabled={!selected || demoState === "SUBMISSION_RECORDED" || demoState === "EXAM_CLOSED"}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg font-medium"
                >
                  Save & Next
                </button>
              </div>
            </div>
          </div>
          
          {/* Integrity Panel */}
          <div className="w-full md:w-80 space-y-4">
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
              <h3 className="text-sm font-mono text-gray-400 mb-4 tracking-widest uppercase">Integrity Status</h3>
              <div className="space-y-4">
                {[
                  { label: 'Identity Verified', status: true },
                  { label: 'Submission Signed', status: demoState === "SUBMISSION_RECORDED" || demoState === "EXAM_CLOSED" },
                  { label: 'Timestamp Recorded', status: demoState === "SUBMISSION_RECORDED" || demoState === "EXAM_CLOSED" },
                  { label: 'Exam Window Active', status: demoState !== "EXAM_CLOSED" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {item.status ? (
                      <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs">✓</div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-gray-800 border border-gray-700"></div>
                    )}
                    <span className={`text-sm ${item.status ? 'text-gray-300' : 'text-gray-600'}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {(demoState === "SUBMISSION_RECORDED" || demoState === "EXAM_CLOSED") && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-900/20 border border-green-500/30 rounded-xl p-4"
              >
                <p className="text-xs text-green-400 font-mono text-center">Submission cryptographically signed</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
