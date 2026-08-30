
import React from 'react';

export const IndiaScale = () => {
  return (
    <section id="about" className="py-32 text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/india-scale.jpg" alt="India Scale Network" className="w-full h-full object-cover opacity-10 filter grayscale blur-sm" />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black to-black"></div>
      </div>
      
      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <h2 className="text-5xl sm:text-7xl font-light mb-24 drop-shadow-lg tracking-tight">Provable Truth at <span className="font-serif italic text-blue-500">India Scale.</span></h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="p-6">
            <div className="text-5xl sm:text-6xl font-light text-white mb-4 tracking-tighter">1.4B</div>
            <div className="text-xs text-blue-500/80 uppercase tracking-widest font-mono">Citizen-scale ecosystem</div>
          </div>
          <div className="p-6">
            <div className="text-5xl sm:text-6xl font-light text-white mb-4 tracking-tighter">2.5M</div>
            <div className="text-xs text-blue-500/80 uppercase tracking-widest font-mono">Concurrent students</div>
          </div>
          <div className="p-6">
            <div className="text-5xl sm:text-6xl font-light text-white mb-4 tracking-tighter">20k+</div>
            <div className="text-xs text-blue-500/80 uppercase tracking-widest font-mono">Transactions / sec</div>
          </div>
          <div className="p-6">
            <div className="text-5xl sm:text-6xl font-light text-white mb-4 tracking-tighter">100+</div>
            <div className="text-xs text-blue-500/80 uppercase tracking-widest font-mono">High-stakes exams / yr</div>
          </div>
        </div>
      </div>
    </section>
  );
};
