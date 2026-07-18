import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ArrowLeft, Heart, Sparkles, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-transparent px-6 pt-36 pb-16 flex items-center justify-center">
      <div className="w-full max-w-2xl premium-card p-8 md:p-10 space-y-6 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800/30 pb-4">
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">
            About DineFlow
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            DineFlow is an enterprise restaurant hospitality automation platform engineered to bridge the gap between reservation lists and kitchen workflows. Built on Spring Boot, React, and MySQL, it enables multi-branch restaurants to deliver five-star table booking and food pre-ordering services in a single system.
          </p>

          <h3 className="font-bold text-base pt-2 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" /> Core Core Pillars
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Real-time booking and availability locking.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Pre-order checkout with sandbox Stripe options.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Interactive kitchen queues with automatic order tracking.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Detailed analytics reports with CSV, Excel, and PDF downloads.</span>
            </div>
          </div>

          <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <Heart className="h-5 w-5 text-rose-500 shrink-0" />
            <span>DineFlow is built for food enthusiasts and elite restaurateurs worldwide.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
