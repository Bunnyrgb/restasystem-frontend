import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Utensils, ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../services/api';

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post('/contact', data);
      toast.success("Thank you! Your message has been sent. We'll be in touch shortly.");
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit message. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-transparent px-6 pt-36 pb-16 flex items-center justify-center">
      <div className="w-full max-w-4xl premium-card p-8 grid grid-cols-1 md:grid-cols-2 gap-8 shadow-2xl">
        
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">
              Contact Us
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Have questions about booking tables or pre-orders? Get in touch with Nikhil, our Head of Operations.
            </p>
          </div>
 
          <div className="space-y-4 text-xs font-semibold">
            <div className="flex items-center gap-3">
              <span className="text-amber-500 uppercase tracking-widest text-[9px] font-bold">Contact Person:</span>
              <span className="text-slate-800 dark:text-stone-200">Nikhil</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-amber-500" />
              <span>harshraj@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-amber-500" />
              <span>+91 8309893768</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-amber-500" />
              <span>LB Nagar, Hyderabad</span>
            </div>
          </div>
        </div>


        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 border-t md:border-t-0 md:border-l border-slate-200/50 dark:border-slate-800/40 pt-6 md:pt-0 md:pl-8">
          <div className="space-y-1">
            <label className="text-2xs font-semibold text-slate-500 uppercase tracking-wider block">Your Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="glass-input w-full"
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <span className="text-red-500 text-2xs block">{errors.name.message}</span>}
          </div>

          <div className="space-y-1">
            <label className="text-2xs font-semibold text-slate-500 uppercase tracking-wider block">Email Address</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="glass-input w-full"
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
              })}
            />
            {errors.email && <span className="text-red-500 text-2xs block">{errors.email.message}</span>}
          </div>

          <div className="space-y-1">
            <label className="text-2xs font-semibold text-slate-500 uppercase tracking-wider block">Message</label>
            <textarea
              placeholder="How can we help you today?"
              rows={4}
              className="glass-input w-full"
              {...register('message', { required: 'Message content is required' })}
            ></textarea>
            {errors.message && <span className="text-red-500 text-2xs block">{errors.message.message}</span>}
          </div>

          <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-xs font-semibold">
            Send Message <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;
