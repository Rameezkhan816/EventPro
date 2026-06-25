import React from 'react';

export default function Newsletter({ newsletterEmail, setNewsletterEmail, newsletterSubscribed, handleNewsletterSubmit }) {
  return (
    <section className="max-w-4xl mx-auto px-6 mb-32 relative z-10">
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-purple-900/10 via-pink-900/5 to-cyan-900/10 border border-white/[0.06] backdrop-blur-xl text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block">Stay Updated</span>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight">Never Miss An Elite Event</h2>
          <p className="text-slate-400 text-xs md:text-sm max-w-md mx-auto font-light">
            Join our exclusive inner circle to receive secret invites and early-bird ticket discounts directly in your inbox.
          </p>
        </div>

        {newsletterSubscribed ? (
          <p className="text-emerald-400 text-sm font-semibold py-2">✨ Thank you! You've been added to the VIP list.</p>
        ) : (
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" required value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your professional email..." 
              className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-500/50 transition-all"
            />
            <button type="submit" className="sm:w-auto px-6 py-3 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-200 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
}