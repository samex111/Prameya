import React from 'react';

export const GeoFenceNetwork = () => {
  return (
    <section className="py-32 text-white relative">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h2 className="text-4xl sm:text-6xl font-light mb-6 tracking-tight">Rigid Geofencing</h2>
        <p className="text-gray-400 mb-24 text-lg font-light max-w-2xl mx-auto">API access is restricted purely to authorized testing centers via strict firewall and geofencing rules.</p>
        
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full border border-blue-500/30 bg-blue-900/5 flex items-center justify-center font-serif italic text-3xl mb-16 shadow-[0_0_50px_rgba(59,130,246,0.1)] backdrop-blur-sm">
            Prameya
          </div>
          
          <div className="flex flex-col sm:flex-row gap-12 w-full justify-center">
            <div className="flex-1 border-t border-blue-500/30 pt-8 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
              <div className="text-blue-400 mb-4 font-mono text-xs uppercase tracking-widest">✓ Authorized</div>
              <h3 className="font-light text-2xl mb-4">Testing Center A</h3>
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">IP & Geo-Verified</p>
            </div>
            
            <div className="flex-1 border-t border-blue-500/30 pt-8 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
              <div className="text-blue-400 mb-4 font-mono text-xs uppercase tracking-widest">✓ Authorized</div>
              <h3 className="font-light text-2xl mb-4">Testing Center B</h3>
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">IP & Geo-Verified</p>
            </div>
            
            <div className="flex-1 border-t border-white/5 pt-8 relative opacity-50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-500 rounded-full"></div>
              <div className="text-gray-500 mb-4 font-mono text-xs uppercase tracking-widest">✕ DENIED</div>
              <h3 className="font-light text-2xl mb-4 text-gray-400">Remote Solver</h3>
              <p className="text-xs text-gray-600 font-mono uppercase tracking-widest">API Access Blocked</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
