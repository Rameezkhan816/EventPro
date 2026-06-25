import React from 'react';

export default function Faq({ activeFaqIndex, setActiveFaqIndex }) {
  const faqs = [
    { q: "How do I receive my event tickets after booking?", a: "Once your payment is confirmed, your digital secure pass is instantly generated and sent to your email with a unique QR code." },
    { q: "Can I get a refund if the event is canceled?", a: "Yes, absolutely! If an organizer cancels or shifts the dates, a 100% automatic refund will be credited back to your account." },
    { q: "Is it possible to upgrade my Pass to VIP later?", a: "As long as VIP slots are available for that specific event, you can easily upgrade via your dashboard by paying the difference." }
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 mb-28 relative z-10">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block mb-2">Answers</span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = activeFaqIndex === index;
          return (
            <div key={index} className="rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-md overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveFaqIndex(isOpen ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-white/[0.04] transition-colors focus:outline-none"
              >
                <span className="font-bold text-sm md:text-base text-slate-200">{faq.q}</span>
                <span className="text-purple-400 font-bold">{isOpen ? '▲' : '▼'}</span>
              </button>
              {isOpen && (
                <div className="border-t border-white/[0.06] bg-slate-950/40">
                  <p className="p-6 text-xs md:text-sm text-slate-400 leading-relaxed font-light">{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}