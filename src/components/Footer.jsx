import React from 'react';

export default function Footer({ onCategorySelect, onContactScroll }) {
  return (
    <footer className="relative border-t border-white/[0.05] bg-[#050b18]/70 backdrop-blur-xl pt-20 pb-10 z-10 overflow-hidden">
      {/* Glow Effect inside Footer */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.04]">
        
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-black tracking-wider bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
        EVENTX
          </h3>
          <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed max-w-sm">
            Karachi's premier ticketing and premium experience marketplace. We engineer seamless execution for corporate meetups, elite live concerts, and underground theater setups.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 text-slate-500 text-sm">
            <span className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center hover:border-purple-500/50 hover:text-white cursor-pointer transition-all">🌐</span>
            <span className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center hover:border-pink-500/50 hover:text-white cursor-pointer transition-all">📸</span>
            <span className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center hover:border-cyan-500/50 hover:text-white cursor-pointer transition-all">💼</span>
          </div>
        </div>

        {/* Column 2: Explore Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-widest text-slate-300 border-l-2 border-purple-500 pl-2">Explore</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-light">
            <li className="hover:text-white cursor-pointer transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home Page</li>
            <li className="hover:text-white cursor-pointer transition-colors" onClick={onContactScroll}>Corporate Consulting</li>
            <li className="hover:text-white cursor-pointer transition-colors">Privacy Protocols</li>
            <li className="hover:text-white cursor-pointer transition-colors">Terms of Purchase</li>
          </ul>
        </div>

        {/* Column 3: Live Categories */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-widest text-slate-300 border-l-2 border-cyan-400 pl-2">Categories</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-light">
            <li className="hover:text-cyan-400 cursor-pointer transition-colors" onClick={() => onCategorySelect('Concerts')}>Live Concerts</li>
            <li className="hover:text-purple-400 cursor-pointer transition-colors" onClick={() => onCategorySelect('Tech Meets')}>Tech Conferences</li>
            <li className="hover:text-pink-400 cursor-pointer transition-colors" onClick={() => onCategorySelect('Theater')}>Premium Theater</li>
            <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onCategorySelect('All')}>All Experiences</li>
          </ul>
        </div>

        {/* Column 4: Help Desk */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-widest text-slate-300 border-l-2 border-pink-500 pl-2">Help Desk</h4>
          <p className="text-slate-400 text-xs font-light leading-relaxed">
            Facing issues during instant checkout? Our engineering desk stays active 24/7 for digital pass generation updates.
          </p>
          <div className="bg-slate-950/50 border border-white/[0.05] p-3 rounded-xl space-y-1.5 text-[11px]">
            <p className="text-slate-500">📞 Hotline: <span className="text-slate-300 font-medium">+92 (21) 111-ZA-EVENTS</span></p>
            <p className="text-slate-500">📧 Tech Query: <span className="text-slate-300 font-medium">support@zaevents.com</span></p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600 font-medium">
        <p>© 2026 ZA EventManagement. Designed & Engineered with Precision.</p>
        <div className="flex gap-6 text-slate-500">
          <span>Secure 256-Bit SSL Encryption</span>
          <span>📍 Shahrah-e-Faisal, Karachi</span>
        </div>
      </div>
    </footer>
  );
}