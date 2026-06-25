import React from 'react';

export default function Hero({ searchQuery, setSearchQuery }) {
  return (
    <header className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 text-center z-10">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-purple-300 mb-8 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
        The Ultimate Ticketing Experience
      </span>
      
      <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[0.95]">
        Don't Just Attend. <br />
        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.22)]">
          Live The Moment.
        </span>
      </h1>
      
      <p className="max-w-2xl mx-auto text-base md:text-xl text-slate-400 mb-14 font-light leading-relaxed">
        Discover and secure instant access to elite underground concerts, premium tech conferences, and exclusive masterclasses around you.
      </p>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto backdrop-blur-2xl bg-white/[0.02] border border-white/[0.08] p-3 rounded-2xl md:rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row gap-2 items-center">
        <div className="w-full md:w-1/2 flex items-center gap-3 px-4 py-2">
          <span className="text-purple-400">🔍</span>
          <div className="text-left w-full">
            <label className="block text-[10px] uppercase text-slate-500 font-bold tracking-wider">What are you craving?</label>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type to search instantly..." 
              className="bg-transparent text-white focus:outline-none w-full text-sm placeholder:text-slate-600 mt-0.5" 
            />
          </div>
        </div>
        <div className="hidden md:block h-8 w-px bg-white/10"></div>
        <div className="w-full md:w-1/2 flex items-center gap-3 px-4 py-2">
          <span className="text-cyan-400">📍</span>
          <div className="text-left w-full">
            <label className="block text-[10px] uppercase text-slate-500 font-bold tracking-wider">Location</label>
            <input type="text" placeholder="Karachi, Pakistan" readOnly className="bg-transparent text-slate-300 focus:outline-none w-full text-sm mt-0.5" />
          </div>
        </div>
      </div>
    </header>
  );
}