import React from 'react';
import { motion } from 'framer-motion';

export const QuestionDistribution = () => {
  return (
    <section className="py-24 bg-[#0a0d18] text-white border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h2 className="text-3xl sm:text-5xl font-light mb-6">Distributed Question Generation</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16">No single problem setter possesses the complete examination paper. Questions are created, encrypted, and merged decentrally.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[1,2,3,4,5].map((i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-gray-900/50 p-6 rounded-xl border border-gray-700 flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mb-4 text-xl font-bold">{String.fromCharCode(64+i)}</div>
              <h3 className="font-medium text-sm mb-2">State Authority {String.fromCharCode(64+i)}</h3>
              <p className="text-xs text-gray-500 mb-4">100 Questions Created</p>
              <div className="w-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs py-1 rounded text-center">✓ Encrypted</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
