import React from 'react';

export default function PromoVideo({ scrollToContact }) {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-28 relative z-10">
      <div className="p-8 md:p-12 rounded-3xl bg-white/[0.01] border border-white/[0.06] backdrop-blur-xl shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block">Who We Are</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Bringing Your <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Dream Events</span> To Life.
          </h2>
          <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">
            Watch our 30-second quick intro to explore our corporate execution capabilities, custom management packages, and premium consulting setups.
          </p>
          <div className="pt-2">
            <button onClick={scrollToContact} className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 hover:opacity-90 transition-all active:scale-95">
              Let's Connect Now
            </button>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl aspect-video group">
            {/* FIX: Vite ke liye public folder ka absolute path use kiya hai */}
            <video 
              controls 
              preload="metadata" 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800"
            >
              <source src="/hero-bg.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}