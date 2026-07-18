import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Utensils, ArrowUpRight, Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PublicLayout = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-500 flex flex-col justify-between">
      
      {/* Navigation Header - Shared Premium Capsule Navbar */}
      <header className="glass-nav fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 px-8 py-3.5 flex items-center justify-between rounded-full shadow-2xl shadow-black/10 border border-slate-200/40 dark:border-slate-800/30 bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-white group-hover:scale-105 transition-transform duration-300">
            <Utensils className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">DineFlow</span>
        </Link>
 
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-550 dark:text-stone-300">
          <Link to="/about" className="hover:text-amber-500 transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300">About Us</Link>
          <Link to="/faq" className="hover:text-amber-500 transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300">FAQ</Link>
          <Link to="/contact" className="hover:text-amber-500 transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300">Contact</Link>
          <Link to="/simulator" className="hover:text-amber-500 transition-colors duration-300 relative py-1 flex items-center gap-1 text-orange-500 dark:text-amber-400">
            <Sparkles className="h-3 w-3 animate-pulse" /> Sandbox
          </Link>
        </nav>
 
        <div className="flex items-center gap-4">
          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-full transition-colors cursor-pointer text-slate-650 dark:text-stone-300"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-amber-400 animate-spin-slow" />
            ) : (
              <Moon className="h-5 w-5 text-slate-600" />
            )}
          </button>

          {user ? (
            <Link
              to={
                user.role === 'MANAGER' 
                  ? '/admin/dashboard' 
                  : user.role === 'CHIEF' 
                    ? '/staff/dashboard' 
                    : '/customer/dashboard'
              }
              className="btn-primary flex items-center gap-1.5 text-xs py-2 px-4.5 rounded-full"
            >
              Dashboard <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-xs font-bold uppercase tracking-widest hover:text-amber-500 transition-colors duration-300">Sign In</Link>
              <Link to="/register" className="btn-primary text-xs py-2 px-5 rounded-full">Register</Link>
            </>
          )}
        </div>
      </header>

      {/* Main Page Area wrapped with transition animation */}
      <main className="flex-1 w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
};

export default PublicLayout;
