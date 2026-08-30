import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const GuardianNetwork = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  const [guardians, setGuardians] = useState(0);

  const startReleasing = () => {
    setDemoState("GUARDIANS_RELEASING");
  };

  useEffect(() => {
    if (demoState === "GUARDIANS_RELEASING") {
      const interval = setInterval(() => {
        setGuardians(prev => {
          if (prev >= 15) {
            clearInterval(interval);
            setDemoState("EXAM_UNLOCKED");
            return 15;
          }
          return prev + 1;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [demoState, setDemoState]);

  return (
    <section className="py-32 bg-[#0a0d18] text-white border-t border-gray-800 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
        <h2 className="text-3xl sm:text-5xl font-light mb-6">Guardian Network</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">The question encryption key is not held by one authority. It requires 15 out of 20 independent guardians to reconstruct the Shamir Secret.</p>
        
        <div className="w-64 h-64 mx-auto mb-12 relative flex items-center justify-center">
          <div className="absolute inset-0 border-4 border-gray-800 rounded-full"></div>
          <motion.div 
            className="absolute inset-0 border-4 border-blue-500 rounded-full"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: guardians / 15 }}
            style={{ rotate: -90 }}
          />
          <div className="text-center">
            <div className="text-5xl font-light">{guardians}<span className="text-gray-600 text-3xl">/15</span></div>
            <div className="text-xs text-gray-500 mt-2 uppercase tracking-widest">Threshold</div>
          </div>
        </div>
        
        {demoState === "LOCKED" && (
          <button 
            onClick={startReleasing}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all"
          >
            Simulate Exam Unlock (09:00:00)
          </button>
        )}
        
        {demoState === "GUARDIANS_RELEASING" && (
          <div className="text-blue-400 animate-pulse font-mono">Gathering Key Shards...</div>
        )}
        
        {(demoState === "EXAM_UNLOCKED" || demoState === "EXAM_ACTIVE" || demoState === "SUBMISSION_RECORDED") && (
          <div className="text-green-400 font-mono">✓ THRESHOLD REACHED - EXAM UNLOCKED</div>
        )}
      </div>
    </section>
  );
};
