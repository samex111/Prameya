import React from 'react';

export const ExamWindow = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl sm:text-6xl font-light mb-24 tracking-tight">Exam Window Enforcement</h2>
        
        <div className="relative font-mono text-sm max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2">
            <div className="w-[85%] h-full bg-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          </div>
          
          {/* Timeline Markers */}
          <div className="relative flex justify-between items-center px-4">
            <div className="flex flex-col items-center z-10 bg-black px-4 py-2">
              <div className="text-gray-600 mb-4 tracking-widest">08:59:59</div>
              <div className="w-2 h-2 rounded-full bg-gray-700 mb-4"></div>
              <div className="text-gray-600 uppercase text-xs tracking-widest">Pre-Exam</div>
            </div>
            
            <div className="flex flex-col items-center z-10 bg-black px-4 py-2">
              <div className="text-blue-500 mb-4 font-bold tracking-widest">09:00:00</div>
              <div className="w-3 h-3 rounded-full bg-blue-500 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
              <div className="text-blue-500 uppercase font-medium text-xs tracking-widest">Exam Open</div>
            </div>
            
            <div className="flex flex-col items-center z-10 bg-black px-4 py-2">
              <div className="text-blue-500 mb-4 font-bold tracking-widest">12:00:00</div>
              <div className="w-3 h-3 rounded-full bg-blue-500 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
              <div className="text-blue-500 uppercase font-medium text-xs tracking-widest">Exam Close</div>
            </div>
            
            <div className="flex flex-col items-center z-10 bg-black px-4 py-2 opacity-50">
              <div className="text-gray-500 mb-4 font-medium tracking-widest">12:00:01</div>
              <div className="w-2 h-2 rounded-full bg-gray-500 mb-4"></div>
              <div className="text-gray-500 uppercase font-medium text-xs tracking-widest">Rejected</div>
            </div>
          </div>
        </div>
        
        <div className="mt-24 border border-white/10 bg-white/[0.01] p-8 inline-block text-left font-mono backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="text-gray-400 font-medium mb-6 uppercase tracking-widest border-b border-white/5 pb-4">EVENT REJECTED</div>
          <div className="space-y-4 text-sm text-gray-400 font-light tracking-wide">
            <div><span className="text-gray-600 w-32 inline-block">Reason:</span> Outside authorized exam window</div>
            <div><span className="text-gray-600 w-32 inline-block">Signature:</span> <span className="text-blue-500/80">Valid ✓</span></div>
            <div><span className="text-gray-600 w-32 inline-block">Timestamp:</span> <span className="text-gray-500">Invalid ✕</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};
