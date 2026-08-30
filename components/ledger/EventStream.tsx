import React, { useEffect } from 'react';

export const EventStream = ({ demoState }: { demoState: string }) => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">Live Event Stream</h2>
          <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">Immutable Public Event Queue (Verifiable State Machine). Every answer becomes a cryptographically signed event — not an unsigned database write.</p>
        </div>
        
        <div className="border-t border-b border-white/10 py-8 font-mono text-sm overflow-hidden mt-8">
          <div className="flex border-b border-white/5 pb-4 mb-4 text-white/50 tracking-widest text-xs uppercase">
            <div className="w-1/5">TIME</div>
            <div className="w-1/4">STUDENT</div>
            <div className="w-1/6">Q_ID</div>
            <div className="w-1/6">ANS</div>
            <div className="w-1/4 text-right">ED25519</div>
          </div>
          
          <div className="space-y-2">
            {[
              { time: '10:21:43', stu: 'STU-18492', q: 'Q-042', ans: 'B' },
              { time: '10:21:44', stu: 'STU-82193', q: 'Q-019', ans: 'C' },
              { time: '10:21:45', stu: 'STU-10921', q: 'Q-087', ans: 'A' },
            ].map((row, i) => (
              <div key={i} className="flex items-center text-gray-400 py-3 hover:bg-white/[0.02] px-2 -mx-2 rounded transition-colors group">
                <div className="w-1/5 text-blue-500/80 group-hover:text-blue-400">{row.time}</div>
                <div className="w-1/4 font-light text-gray-300">{row.stu}</div>
                <div className="w-1/6 text-gray-600 group-hover:text-gray-400 transition-colors">{row.q}</div>
                <div className="w-1/6 font-light">{row.ans}</div>
                <div className="w-1/4 text-right text-blue-500 font-bold opacity-50 group-hover:opacity-100">✓</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
