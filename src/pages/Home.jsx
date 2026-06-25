import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';
import Footer from '../components/Footer';
// Baki imports ke sath isay bhi import karlein
import PromoVideo from '../components/PromoVideo';

// Naye Components Import Kiye Hain
import Hero from '../components/Hero';
import Features from '../components/Features';
import Stats from '../components/Stats';
import Faq from '../components/Faq';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalConfig, setModalConfig] = useState({ isOpen: false, eventTitle: '', basePrice: 0 });
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);

  // Form States
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const contactRef = useRef(null);
  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const luxuryEvents = [
    { id: 1, title: "Neon Symphony: Underground Electronic Music Festival", category: "Concerts", date: "Sat, July 11 • 09:00 PM", location: "The Arena, Karachi", priceInt: 3500, priceStr: "PKR 3,500", image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800", isTrending: true },
    { id: 2, title: "DevCon 2026: Next-Gen Web & AI Global Conference", category: "Tech Meets", date: "Tue, August 04 • 10:00 AM", location: "Marriot Grand Ballroom, Karachi", priceInt: 0, priceStr: "FREE", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800", isTrending: false },
    { id: 3, title: "The Midnight Theater: Classic Shakespeare Remastered", category: "Theater", date: "Fri, July 17 • 08:30 PM", location: "Arts Council, Karachi", priceInt: 1800, priceStr: "PKR 1,800", image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=800", isTrending: true },
    { id: 4, title: "Retro Rock Revival: The Ultimate 90s Tribute Night", category: "Concerts", date: "Sun, August 09 • 07:30 PM", location: "Moin Khan Stadium, Karachi", priceInt: 4000, priceStr: "PKR 4,000", image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&q=80&w=800", isTrending: false },
    { id: 5, title: "UI/UX Elite Summit: Designing for the Spatial Web", category: "Tech Meets", date: "Thu, September 10 • 02:00 PM", location: "PC Hotel, Karachi", priceInt: 1500, priceStr: "PKR 1,500", image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800", isTrending: true },
    { id: 6, title: "Echoes of Sufism: A Mystical Qawwali & Arts Evening", category: "Theater", date: "Sat, August 22 • 09:00 PM", location: "Mohatta Palace, Karachi", priceInt: 2500, priceStr: "PKR 2,500", image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=800", isTrending: false }
  ];

  const categories = ['All', 'Concerts', 'Tech Meets', 'Theater'];

  const filteredEvents = luxuryEvents.filter(event => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 4000);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans antialiased overflow-x-hidden selection:bg-purple-500/30">
      
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[45%] right-[-10%] w-[45vw] h-[45vw] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-[15%] left-[-5%] w-[40vw] h-[40vw] bg-pink-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <Navbar />
      
      {/* 1. HERO SECTION */}
      <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* 2. PARTNERS LOGOS */}
      <section className="max-w-7xl mx-auto px-6 mb-28 text-center relative z-10 opacity-40 hover:opacity-70 transition-opacity">
        <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-6">Trusted By Industry Innovators</p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 text-lg font-black tracking-wider text-slate-400 select-none">
          <span>⚡ TECH-CORP</span>
          <span>⚡ NEXUS.AI</span>
          <span>⚡ VORTEX</span>
          <span>⚡ ELITE-LABS</span>
        </div>
      </section>

      {/* 3. PROMO VIDEO SECTION */}
      {/* <section className="max-w-7xl mx-auto px-6 mb-28 relative z-10">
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
              <video controls preload="metadata" className="w-full h-full object-cover" poster="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800">
                <source src="/hero-bg.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section> */}
      {/* 3. PROMO VIDEO SECTION */}
<PromoVideo scrollToContact={scrollToContact} />

      {/* 4. FEATURES SECTION */}
      <Features />

      {/* 5. STATS SECTION */}
      <Stats />
      
      {/* 6. MAIN EVENT GRID */}
      <main className="max-w-7xl mx-auto px-6 mb-28 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-white/[0.04] pb-6">
          <div>
            <span className="text-xs uppercase text-purple-400 font-bold tracking-widest block mb-2">Curated Experience</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Featured Events In <span className="text-cyan-400">Karachi</span></h2>
          </div>
          <div className="flex flex-wrap gap-2.5 text-sm bg-white/[0.02] border border-white/[0.06] p-1.5 rounded-2xl backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat} onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 ${selectedCategory === cat ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl backdrop-blur-md bg-white/[0.01]">
            <p className="text-slate-500 text-lg">No events match your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} onClick={() => setModalConfig({ isOpen: true, eventTitle: event.title, basePrice: event.priceInt })} className="cursor-pointer">
                <EventCard title={event.title} category={event.category} date={event.date} location={event.location} price={event.priceStr} image={event.image} isTrending={event.isTrending} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 7. PREMIUM CONTACT US SECTION */}
      <section ref={contactRef} className="max-w-7xl mx-auto px-6 mb-32 relative z-10 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/[0.01] border border-white/[0.06] p-8 md:p-14 rounded-3xl backdrop-blur-xl shadow-2xl">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-pink-400 block mb-2">Get In Touch</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">Let's Craft Something Custom.</h2>
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Have a custom requirement, massive corporate setup, or private luxury event planning query? Send a message and our premium consultants will reach back within 2 hours.
            </p>
            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-sm">✉️</div>
                <div>
                  <p className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Direct Mail</p>
                  <p className="text-sm font-medium text-slate-200">hello@zaevents.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-sm">📍</div>
                <div>
                  <p className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Main Office</p>
                  <p className="text-sm font-medium text-slate-200">Shahrah-e-Faisal, Karachi, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/[0.01] border border-white/[0.04] p-6 md:p-10 rounded-2xl backdrop-blur-md">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl animate-bounce">✓</div>
                <h3 className="text-xl font-bold text-slate-100">Message Received Securely!</h3>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-2">Your Full Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Rameez Khan" className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-2">Corporate Email Address</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="name@company.com" className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-2">Brief Requirement Details</label>
                  <textarea rows="4" required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Describe your event scale..." className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-500/50 resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white font-bold text-sm shadow-xl hover:opacity-90">
                  Dispatch Executive Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE FAQ SECTION */}
      <Faq activeFaqIndex={activeFaqIndex} setActiveFaqIndex={setActiveFaqIndex} />

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <Newsletter 
        newsletterEmail={newsletterEmail} 
        setNewsletterEmail={setNewsletterEmail} 
        newsletterSubscribed={newsletterSubscribed} 
        handleNewsletterSubmit={handleNewsletterSubmit} 
      />

      {/* 10. FOOTER */}
      <Footer onCategorySelect={setSelectedCategory} onContactScroll={scrollToContact} />

      {/* 11. MODAL */}
      <BookingModal isOpen={modalConfig.isOpen} onClose={() => setModalConfig({ ...modalConfig, isOpen: false })} eventTitle={modalConfig.eventTitle} basePrice={modalConfig.basePrice} />
    </div>
  );
}