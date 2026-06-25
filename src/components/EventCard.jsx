import React from 'react';
import { Calendar, MapPin, Ticket } from 'lucide-react';

export default function EventCard({ title, category, date, location, price, image, isTrending }) {
  return (
    <div className="group relative rounded-3xl bg-white/[0.02] border border-white/[0.06] overflow-hidden backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:border-purple-500/30 hover:shadow-[0_20px_40px_rgba(168,85,247,0.15)] flex flex-col h-full">
      
      {/* Dynamic Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Dark overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-slate-950/80 backdrop-blur-md border border-white/10 text-purple-300">
            {category}
          </span>
          {isTrending && (
            <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/20 animate-pulse">
              Trending 🔥
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300 line-clamp-2 mb-4">
          {title}
        </h3>

        {/* Info Rows */}
        <div className="space-y-2.5 text-sm text-slate-400 mb-6">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>

        {/* Footer / CTA section inside card */}
        <div className="mt-auto pt-4 border-t border-white/[0.06] flex items-center justify-between">
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Tickets from</p>
            <p className="text-lg font-black text-white bg-gradient-to-r from-white to-slate-300 bg-clip-text">
              {price}
            </p>
          </div>

          <button className="flex items-center gap-1.5 text-xs font-bold bg-white/5 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 text-white px-4 py-2.5 rounded-xl border border-white/10 hover:border-transparent transition-all duration-300 group-hover:translate-x-0">
            <Ticket className="w-3.5 h-3.5" />
            <span>Get Pass</span>
          </button>
        </div>
      </div>
    </div>
  );
}
