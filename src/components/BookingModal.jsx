import React, { useState } from 'react';
import { X, Minus, Plus, ShieldCheck, Ticket } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, eventTitle, basePrice }) {
  if (!isOpen) return null;

  const [ticketType, setTicketType] = useState('regular'); // regular or vip
  const [quantity, setQuantity] = useState(1);
  
  // Custom static calculations for ticket types
  const pricePerTicket = ticketType === 'vip' ? basePrice * 2.5 : basePrice;
  const totalAmount = pricePerTicket * quantity;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Glass Backdrop Blur Overlay */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xl" onClick={onClose}></div>
      
      {/* Modal Box */}
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900/90 border border-white/10 p-6 md:p-8 shadow-[0_0_50px_rgba(168,85,247,0.25)] text-white backdrop-blur-md z-10 overflow-hidden transform animate-in fade-in zoom-in-95 duration-200">
        
        {/* Glow Element inside Modal */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-6">
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-1">Secure Pass</span>
          <h3 className="text-2xl font-black tracking-tight leading-snug">{eventTitle}</h3>
        </div>

        {/* 1. Ticket Type Selector */}
        <div className="mb-6">
          <label className="block text-xs uppercase text-slate-400 font-bold tracking-wider mb-3">Select Ticket Type</label>
          <div className="grid grid-cols-2 gap-4">
            
            {/* Regular Pass Box */}
            <div 
              onClick={() => { setTicketType('regular'); }}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${ticketType === 'regular' ? 'bg-purple-500/10 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-bold">Regular Pass</span>
                <input type="radio" checked={ticketType === 'regular'} readOnly className="accent-purple-500" />
              </div>
              <p className="text-xs text-slate-400 mb-2">Standard Entry access to the main zone.</p>
              <p className="text-base font-extrabold text-white">PKR {basePrice.toLocaleString()}</p>
            </div>

            {/* VIP Pass Box */}
            <div 
              onClick={() => { setTicketType('vip'); }}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${ticketType === 'vip' ? 'bg-gradient-to-b from-purple-500/10 to-pink-500/10 border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.15)]' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">VIP Experience</span>
                <input type="radio" checked={ticketType === 'vip'} readOnly className="accent-pink-500" />
              </div>
              <p className="text-xs text-slate-400 mb-2">Front row seating, lounge access & free drinks.</p>
              <p className="text-base font-extrabold text-pink-400">PKR {(basePrice * 2.5).toLocaleString()}</p>
            </div>

          </div>
        </div>

        {/* 2. Quantity Selector */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 mb-6">
          <div>
            <span className="block text-sm font-bold">Number of Tickets</span>
            <span className="text-xs text-slate-500">Max 5 tickets per user</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              disabled={quantity <= 1}
              onClick={() => setQuantity(q => q - 1)}
              className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-lg font-black w-4 text-center">{quantity}</span>
            <button 
              disabled={quantity >= 5}
              onClick={() => setQuantity(q => q + 1)}
              className="p-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-30 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3. Summary & Payment CTA */}
        <div className="pt-4 border-t border-white/10 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">Total Payable</span>
              <span className="text-2xl font-black text-transparent bg-gradient-to-r from-white to-slate-400 bg-clip-text">
                PKR {totalAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Instant Confirmation</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:opacity-90 font-bold tracking-wide shadow-lg shadow-purple-500/10 active:scale-98 transition-all flex items-center justify-center gap-2">
            <Ticket className="w-4 h-4" />
            <span>Proceed to Checkout</span>
          </button>
        </div>

      </div>
    </div>
  );
}