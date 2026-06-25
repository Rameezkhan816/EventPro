import React from 'react';

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-28 relative z-10">
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block mb-2">Our Core Values</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">Why Corporate Leaders Choose Us</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.05] hover:border-purple-500/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-between text-xl text-purple-400 mb-6 font-bold px-3.5 group-hover:bg-purple-500/20 transition-colors">🎯</div>
          <h3 className="text-xl font-bold mb-3 text-slate-100">Flawless Execution</h3>
          <p className="text-slate-400 text-sm font-light leading-relaxed">From high-end acoustics to luxury seating setups, we micromanage every single detail so you can focus entirely on your guests.</p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.05] hover:border-cyan-500/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-between text-xl text-cyan-400 mb-6 font-bold px-3.5 group-hover:bg-cyan-500/20 transition-colors">🛡️</div>
          <h3 className="text-xl font-bold mb-3 text-slate-100">Next-Gen Security</h3>
          <p className="text-slate-400 text-sm font-light leading-relaxed">Our unique secure digital passes prevent duplicate entries and scams, ensuring absolute safety for every gate check-in.</p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.05] hover:border-pink-500/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-between text-xl text-pink-400 mb-6 font-bold px-3.5 group-hover:bg-pink-500/20 transition-colors">💎</div>
          <h3 className="text-xl font-bold mb-3 text-slate-100">Bespoke Consultations</h3>
          <p className="text-slate-400 text-sm font-light leading-relaxed">Get dedicated event managers who help design tailored experiences, custom layouts, and coordinate with high-profile artists.</p>
        </div>
      </div>
    </section>
  );
}