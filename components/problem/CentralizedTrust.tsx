import React from 'react';
import { motion } from 'framer-motion';

export const CentralizedTrust = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-24 max-w-3xl">
          <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">
            Centralized trust systems structurally <span className="font-serif italic text-gray-500">fail</span>.
          </h2>
          <p className="text-gray-400 text-xl font-light">
            In high-stakes environments, procedural blind trust creates inevitable vulnerabilities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {[
            {
              phase: 'PRE-EXAM', title: 'The Leak', num: '01',
              desc: 'Physical question logistics and centralized cloud database access allow insider leaks.'
            },
            {
              phase: 'DURING-EXAM', title: 'The Tamper', num: '02',
              desc: 'Unsigned DB writes allow direct manipulation of answers or OMRs by insiders.'
            },
            {
              phase: 'POST-EXAM', title: 'The Black Box', num: '03',
              desc: 'Opaque post-exam Grace Marks manipulation with zero public auditability.'
            }
          ].map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.2, duration: 0.8, ease: "easeOut" }} 
              viewport={{ once: true, margin: "-100px" }}
              key={i} 
              className="relative group"
            >
              <div className="text-7xl font-light text-gray-900 mb-6 font-serif">{item.num}</div>
              <div className="text-xs font-mono text-blue-500/70 mb-4 uppercase tracking-widest">{item.phase}</div>
              <h3 className="text-2xl font-medium mb-4 text-gray-200 group-hover:text-white transition-colors">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-32 pt-16 border-t border-white/5 text-center">
          <h3 className="text-3xl font-light italic text-gray-300">
            What if exam security was enforced by mathematics instead of procedure?
          </h3>
        </div>
      </div>
    </section>
  );
};
