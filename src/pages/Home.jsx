import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Utensils, Calendar, Clock, ShieldCheck, Star, 
  ChevronRight, ArrowUpRight, Award, MessageSquare 
} from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 transition-colors duration-500">
 
      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-[10px] font-bold uppercase tracking-widest border border-amber-500/20">
            <Award className="h-4 w-4 text-amber-400 animate-pulse" />
            Michelin Star Culinary Excellence
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Savor the Fine Art of <br />
            <span className="gradient-text italic font-serif-lux font-light">Gastronomy</span>
          </h1>
          
          <p className="text-slate-650 dark:text-stone-350 text-md max-w-xl leading-relaxed">
            Reserve your favorite table in seconds, pre-order handcrafted culinary creations before your arrival, and monitor prep queues live. DineFlow refines your culinary journey.
          </p>
 
          {/* Quick Table Check Widget */}
          <div className="premium-card p-5 max-w-xl space-y-4 shadow-xl">
            <div className="grid grid-cols-3 gap-4 text-left">
              <div>
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-stone-500 block mb-1">Guests</label>
                <select className="w-full bg-slate-100/50 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-lg p-2 text-xs font-semibold focus:outline-none">
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>8+ Guests</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-stone-500 block mb-1">Seating Area</label>
                <select className="w-full bg-slate-100/50 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-lg p-2 text-xs font-semibold focus:outline-none">
                  <option>Rooftop View</option>
                  <option>Indoor Luxury</option>
                  <option>Outdoor Lounge</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-stone-500 block mb-1">Time Preference</label>
                <select className="w-full bg-slate-100/50 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-lg p-2 text-xs font-semibold focus:outline-none">
                  <option>Dinner (7:00 PM)</option>
                  <option>Dinner (9:00 PM)</option>
                  <option>Lunch (1:00 PM)</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/40 dark:border-slate-800/30">
              <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Seating Slots Open For Today
              </span>
              <Link to="/register" className="btn-primary text-xs py-2 px-5 rounded-full flex items-center gap-1.5">
                Reserve Instantly <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
 
        <div className="lg:col-span-5 relative flex justify-center animate-fade-in-up">
          {/* Decorative glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/20 blur-[100px] rounded-full"></div>
          
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-[2.2rem] opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 blur-md"></div>
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
              alt="Steak meal"
              className="rounded-[2rem] shadow-2xl relative object-cover w-80 h-96 border border-slate-200/50 dark:border-slate-800/50 transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Live Prep Queue Badge */}
            <div className="absolute bottom-6 -right-6 glass-card p-4 flex items-center gap-3 animate-float max-w-[200px]">
              <span className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Live Prep Queue</div>
                <div className="text-xs font-semibold">Active & Monitored</div>
              </div>
            </div>

            {/* Rating Badge */}
            <div className="absolute top-12 -left-12 glass-card p-4 flex items-center gap-3 animate-float max-w-[180px]" style={{ animationDelay: '1.5s' }}>
              <span className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                <Star className="h-5 w-5 fill-current" />
              </span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rating</div>
                <div className="text-xs font-bold">5.0 Gastronomy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto bg-slate-100/30 dark:bg-slate-900/10 rounded-[2.5rem] border border-slate-200/20 dark:border-slate-800/10">
        <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Our Restaurant Innovation</h2>
          <p className="text-slate-500 dark:text-slate-400">Experience a dining process that caters directly to your convenience and time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="premium-card p-8 space-y-4">
            <span className="p-3 bg-amber-500/10 rounded-xl text-amber-500 inline-block">
              <Calendar className="h-6 w-6" />
            </span>
            <h3 className="text-xl font-semibold">Smart Reservation</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Select date, time, and custom seating zones (Indoor/Outdoor/Rooftop). Instantly lock available slots.
            </p>
          </div>

          <div className="premium-card p-8 space-y-4">
            <span className="p-3 bg-orange-500/10 rounded-xl text-orange-500 inline-block">
              <Clock className="h-6 w-6" />
            </span>
            <h3 className="text-xl font-semibold">Pre-order Menu Items</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Browse chef specials, pre-select dishes during booking, apply promo codes, and settle payments.
            </p>
          </div>

          <div className="premium-card p-8 space-y-4">
            <span className="p-3 bg-rose-500/10 rounded-xl text-rose-500 inline-block">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <h3 className="text-xl font-semibold">QR Check-in & Live Queue</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Show your confirmation QR code upon arrival to check in. Track live kitchen preparation steps from your seat.
            </p>
          </div>
        </div>
      </section>

      {/* Culinary Specialties */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Culinary Specialties</h2>
            <p className="text-slate-500 dark:text-slate-400">Sneak peek of our signature menu items, ready to pre-order.</p>
          </div>
          <Link to="/register" className="btn-secondary flex items-center gap-1 text-sm py-2">
            Book to View Full Menu <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: 'Ribeye Steak', price: '₹890.00', desc: 'Grilled 12oz ribeye served with mashed potatoes and asparagus.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
            { name: 'Grilled Salmon', price: '₹750.00', desc: 'Atlantic salmon fillet grilled with lemon-herb butter, served with rice.', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
            { name: 'Bruschetta', price: '₹250.00', desc: 'Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.', img: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=600&q=80' },
          ].map((item, idx) => (
            <div key={idx} className="premium-card overflow-hidden">
              <img src={item.img} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <span className="text-amber-500 font-bold">{item.price}</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-1 text-xs text-amber-500">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-slate-400 dark:text-slate-500 ml-1">(5.0 Rating)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/40 bg-white/30 dark:bg-slate-950/20 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg text-white">
              <Utensils className="h-4 w-4" />
            </span>
            <span className="font-bold">DineFlow</span>
          </div>

          <div className="text-slate-400 text-xs">
            &copy; {new Date().getFullYear()} DineFlow. All rights reserved. Designed for elite dining.
          </div>

          <div className="flex gap-4 text-xs font-semibold text-slate-500">
            <Link to="/about" className="hover:text-slate-800 dark:hover:text-slate-100 transition-colors">About</Link>
            <Link to="/faq" className="hover:text-slate-800 dark:hover:text-slate-100 transition-colors">FAQ</Link>
            <Link to="/contact" className="hover:text-slate-800 dark:hover:text-slate-100 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
