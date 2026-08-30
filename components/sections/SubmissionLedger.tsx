import React from 'react';
import { motion } from 'framer-motion';

export const SubmissionLedger = ({ demoState, setDemoState }: { demoState: string, setDemoState: any }) => {
  return (
    <section className="py-24 bg-[#0a0d18] text-white border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-light mb-4">Live Submission Ledger</h2>
          <p className="text-gray-400">The backend doesn't claim what a student submitted. Each submission carries verifiable evidence.</p>
        </div>
        
        <div className="bg-[#060810] border border-gray-800 rounded-xl p-6 font-mono text-sm overflow-hidden relative">
          <div className="flex border-b border-gray-800 pb-3 mb-3 text-gray-500">
            <div className="w-1/6">TIME</div>
            <div className="w-1/4">STUDENT</div>
            <div className="w-1/6">Q_ID</div>
            <div className="w-1/6 text-center">ANS</div>
            <div className="w-1/4 text-right">SIGNATURE</div>
          </div>
          
          <div className="space-y-3">
            {[
              { time: '09:12:04', stu: 'STU-10291', q: 'Q-01', ans: 'A', sig: '92F7...A81C' },
              { time: '09:12:09', stu: 'STU-38421', q: 'Q-17', ans: 'C', sig: '1B4E...9F2A' },
              { time: '09:12:13', stu: 'STU-18372', q: 'Q-04', ans: 'B', sig: '4C91...D731' },
            ].map((row, i) => (
              <div key={i} className="flex items-center text-gray-400">
                <div className="w-1/6 text-blue-400">{row.time}</div>
                <div className="w-1/4">{row.stu}</div>
                <div className="w-1/6 text-gray-500">{row.q}</div>
                <div className="w-1/6 text-center text-white">{row.ans}</div>
                <div className="w-1/4 text-right text-gray-600 flex justify-end items-center gap-2">
                  {row.sig} <span className="text-green-500">✓</span>
                </div>
              </div>
            ))}
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center text-white bg-blue-900/20 -mx-6 px-6 py-2 border-l-2 border-blue-500"
            >
              <div className="w-1/6 text-blue-400">09:12:17</div>
              <div className="w-1/4 font-bold">STU-18492 (You)</div>
              <div className="w-1/6 text-gray-400">Q-42</div>
              <div className="w-1/6 text-center font-bold text-blue-400">B</div>
              <div className="w-1/4 text-right text-gray-500 flex justify-end items-center gap-2">
                7A31...E992 <span className="text-green-500">✓</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
