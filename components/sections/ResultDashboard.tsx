import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export const ResultDashboard = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  
  useEffect(() => {
    if (demoState === "EXAM_CLOSED") {
      setTimeout(() => setDemoState("VERIFYING"), 2000);
    } else if (demoState === "VERIFYING") {
      setTimeout(() => setDemoState("RESULT_VERIFIED"), 3000);
    }
  }, [demoState, setDemoState]);

  return (
    <section className="py-24 bg-[#060810] text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-light mb-4">Result Calculation</h2>
          <p className="text-gray-400">From millions of events to a verified score.</p>
        </div>
        
        {demoState === "EXAM_CLOSED" && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-2xl font-light animate-pulse text-blue-400 mb-4">Exam Window Closed</div>
            <p className="text-gray-500 font-mono">Consolidating event ledger...</p>
          </div>
        )}
        
        {demoState === "VERIFYING" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Verifier Alpha (IIT-B)', 'Verifier Beta (IISc)', 'Verifier Gamma (Open Source Node)'].map((name, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                key={i} 
                className="bg-gray-900 border border-gray-700 p-6 rounded-xl text-center"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-blue-500/50 border-t-blue-500 animate-spin mx-auto mb-4"></div>
                <h3 className="font-mono text-sm text-gray-400 mb-2">{name}</h3>
                <p className="text-lg">Calculating Rank...</p>
              </motion.div>
            ))}
          </div>
        )}
        
        {demoState === "RESULT_VERIFIED" && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-8 text-center border-b border-gray-800">
              <h3 className="text-sm font-mono text-gray-400 tracking-widest uppercase mb-6">Your Result</h3>
              
              <div className="flex justify-center gap-12 mb-8">
                <div>
                  <div className="text-5xl font-light text-white mb-2">640</div>
                  <div className="text-xs text-gray-500 font-mono uppercase">Score</div>
                </div>
                <div>
                  <div className="text-5xl font-light text-blue-400 mb-2">#4,281</div>
                  <div className="text-xs text-gray-500 font-mono uppercase">Rank</div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-gray-900/50 space-y-4">
              {[
                'Submission Integrity',
                'Score Calculation',
                'Exam Window',
                'Rank Verification'
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs">✓</div>
                    <span className="text-sm text-gray-300">{item}</span>
                  </div>
                  <span className="text-xs font-mono text-gray-600">VERIFIED</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
