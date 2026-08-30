import React from 'react';
import { motion } from 'framer-motion';

export const TrustProblem = () => {
  return (
    <section className="py-24 bg-[#060810] text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-light mb-6">Today, You Have to <span className="text-gray-400 font-medium">Trust.</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Conventional examinations rely on a completely centralized authority. You have to blindly trust that nothing went wrong behind closed doors.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          <div className="bg-gray-900/40 p-8 rounded-2xl border border-gray-800 w-full md:w-1/2">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="px-6 py-3 bg-gray-500/10 border border-gray-500/20 text-gray-400 rounded-lg font-mono">EXAM AUTHORITY</div>
              <div className="h-8 w-px bg-gray-700"></div>
              <div className="flex justify-between w-full">
                <div className="flex flex-col items-center"><div className="h-16 w-px bg-gray-700 mb-2"></div><span className="text-sm text-gray-500">Questions</span></div>
                <div className="flex flex-col items-center"><div className="h-16 w-px bg-gray-700 mb-2"></div><span className="text-sm text-gray-500">Answers</span></div>
                <div className="flex flex-col items-center"><div className="h-16 w-px bg-gray-700 mb-2"></div><span className="text-sm text-gray-500">Results</span></div>
              </div>
              <div className="w-full h-px bg-gray-700"></div>
              <div className="px-6 py-3 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg font-mono w-full">CENTRAL DATABASE</div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 space-y-4">
            {["Can the paper leak?", "Can answers be modified?", "Can marks change?", "Can grace marks be hidden?", "Can ranks be altered?", "Can students verify the result?"].map((q, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="p-4 bg-gray-900/30 border border-gray-800 rounded-lg text-gray-300 flex justify-between"
              >
                <span>{q}</span>
                <span className="text-gray-400 font-bold">Yes</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
