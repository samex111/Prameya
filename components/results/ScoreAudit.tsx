import React from 'react';

export const ScoreAudit = () => {
  return (
    <section className="py-16 text-white relative">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h3 className="text-3xl font-light mb-12 tracking-tight">Score Audit & Adjustments</h3>
        <div className="border border-white/5 bg-white/[0.02] backdrop-blur-sm rounded-lg p-10 font-mono text-sm max-w-2xl mx-auto shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="flex justify-between items-center py-4 border-b border-white/10">
            <span className="text-gray-400">Raw Score</span>
            <span className="text-white text-lg">640</span>
          </div>
          <div className="flex justify-between items-center py-4 border-b border-white/10">
            <span className="text-gray-400">Adjustment (Grace Marks)</span>
            <span className="text-blue-500 text-lg">+0</span>
          </div>
          <div className="flex justify-between items-center py-6 border-b border-white/10 font-medium text-xl">
            <span className="text-white tracking-widest uppercase text-sm">Final Score</span>
            <span className="text-white">640</span>
          </div>
          
          <div className="mt-10 text-left">
            <h4 className="text-xs text-gray-600 uppercase tracking-widest mb-6">Calculation Evidence</h4>
            <div className="space-y-4 text-blue-500/80 tracking-wide text-xs">
              <div className="flex gap-4"><span className="text-blue-500">✓</span> Source Events</div>
              <div className="flex gap-4"><span className="text-blue-500">✓</span> Scoring Rules</div>
              <div className="flex gap-4"><span className="text-blue-500">✓</span> Adjustments</div>
              <div className="flex gap-4 text-blue-400"><span className="text-blue-500">✓</span> Final Result</div>
            </div>
            <div className="mt-8 text-gray-500 font-light text-xs tracking-widest uppercase">The result isn't just published. Its calculation can be mathematically audited.</div>
          </div>
        </div>
      </div>
    </section>
  );
};
