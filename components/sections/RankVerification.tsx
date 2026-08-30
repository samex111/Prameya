import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const RankVerification = () => {
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2500);
  };

  return (
    <section className="py-32 bg-[#0a0d18] text-white border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl sm:text-6xl font-light mb-6 text-blue-400">We don't ask you to trust the result.</h2>
        <p className="text-2xl font-light text-gray-300 mb-16">We show you how to verify it.</p>
        
        {!verifying && !verified && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto">
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 shadow-2xl">
              <div className="mb-6 text-left">
                <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Candidate ID</label>
                <div className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-3 font-mono text-gray-300">STU-18492</div>
              </div>
              <button 
                onClick={handleVerify}
                className="w-full py-4 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Verify My Rank
              </button>
            </div>
          </motion.div>
        )}
        
        {verifying && (
          <div className="max-w-md mx-auto bg-gray-900 border border-gray-700 rounded-xl p-8 text-left space-y-4 font-mono text-sm">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <span className="text-gray-400">Loading submission evidence...</span>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-green-400">
              ✓ 90 submissions verified
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }} className="text-green-400">
              ✓ Exam window verified
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="text-green-400">
              ✓ Signature chain verified
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="text-green-400">
              ✓ Ranking independently reconstructed
            </motion.div>
          </div>
        )}
        
        {verified && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="max-w-2xl mx-auto bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-2xl p-10 shadow-[0_0_50px_rgba(59,130,246,0.1)]"
          >
            <div className="flex justify-between items-center mb-10 pb-8 border-b border-gray-800">
              <div className="text-left">
                <div className="text-sm font-mono text-gray-500 mb-1">SCORE</div>
                <div className="text-3xl font-light">640</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-gray-500 mb-1">RANK</div>
                <div className="text-3xl font-light text-blue-400">#4,281</div>
              </div>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-light mb-8">
              <span className="font-bold text-white">4,280</span> candidates have verifiable scores greater than yours.
            </h3>
            
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-6 py-3 rounded-full font-mono text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              CRYPTOGRAPHICALLY VERIFIED
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
