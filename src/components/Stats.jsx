import React from 'react';

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">👥</div>
          <div>
            <h4 className="text-2xl font-black">50K+</h4>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Attenders</p>
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">🏆</div>
          <div>
            <h4 className="text-2xl font-black">120+</h4>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Verified Organizers</p>
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md flex items-center gap-4">
          <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">⚡</div>
          <div>
            <h4 className="text-2xl font-black">99.9%</h4>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Instant Secure Checkout</p>
          </div>
        </div>
      </div>
    </section>
  );
}