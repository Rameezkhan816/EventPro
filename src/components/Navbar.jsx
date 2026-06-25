import React from 'react';
import { Sparkles, Wallet } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/[0.06] px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo with futuristic neon text gradient */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/30 group-hover:border-purple-500/60 transition-all">
            <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
          </div>
          <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            EVENT<span className="text-white">X</span>
          </span>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-purple-400 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-purple-400 hover:after:w-full after:transition-all">Explore Events</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Concerts</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Tech Meets</a>
          <a href="#" className="hover:text-purple-400 transition-colors">Theater</a>
        </div>

        {/* Action Button */}
        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 active:scale-95">
          <Wallet className="w-4 h-4" />
          <span>Book Tickets</span>
        </button>

      </div>
    </nav>
  );
}