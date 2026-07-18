import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    { q: "How do I make a reservation?", a: "To make a reservation, log in or register for a free account, navigate to 'Book a Table', select your preferred date, time, seating location, and guest count, then click 'Confirm'. You can optionally add pre-ordered meals during this step." },
    { q: "Can I pre-order food before arriving?", a: "Yes! Pre-ordering food is one of our key features. When making a reservation, you will be shown the full menu. Add dishes to your booking shopping cart, apply any coupons, and check out." },
    { q: "How do I check in upon arrival?", a: "Once your reservation is confirmed, a unique QR check-in code will be generated on your dashboard. Simply show this QR code to the restaurant staff upon arrival, and they will scan it to check you in." },
    { q: "What is the cancellation policy?", a: "Reservations can be cancelled directly through your customer dashboard up to 30 minutes before the scheduled time. Cancellations are free of charge. Paid pre-orders will be refunded automatically." },
    { q: "Can I pay online?", a: "Yes, DineFlow supports secure online payments. You can choose to pay via mock Stripe or Razorpay credit cards, or opt to pay at the table via Cash." },
  ];

  return (
    <div className="min-h-screen bg-transparent px-6 pt-36 pb-16 flex items-center justify-center">
      <div className="w-full max-w-2xl premium-card p-8 md:p-10 space-y-6 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800/30 pb-4">
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">
            Frequently Asked Questions
          </h2>
        </div>


        <div className="space-y-4 pt-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="border border-slate-200/50 dark:border-slate-800/40 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left px-5 py-4 font-semibold text-sm flex justify-between items-center bg-slate-100/50 dark:bg-slate-900/30 hover:bg-slate-200/30 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                </button>
                {isOpen && (
                  <div className="px-5 py-4 text-slate-500 dark:text-slate-400 text-xs leading-relaxed border-t border-slate-200/50 dark:border-slate-800/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
