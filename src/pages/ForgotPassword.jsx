import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Utensils, Mail, ArrowRight, AlertCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post(`/auth/forgot-password?email=${encodeURIComponent(data.email)}`);
      setSuccess(true);
      toast.success("Reset link sent successfully to: " + data.email);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to trigger reset. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-6">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full"></div>
      
      <div className="w-full max-w-md glass-card p-8 space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <Link to="/" className="flex items-center justify-center gap-2">
            <span className="p-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl text-white">
              <Utensils className="h-6 w-6" />
            </span>
            <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-600">DineFlow</span>
          </Link>
          <h2 className="text-xl font-bold">Forgot Password</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">
            Enter your email to receive a password reset link
          </p>
        </div>

        {success ? (
          <div className="text-center space-y-4 py-4">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm rounded-xl">
              Check your email. We have sent a mock reset link to complete your request.
            </div>
            <Link to="/login" className="btn-secondary flex items-center justify-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="glass-input w-full pl-11"
                  {...register('email', { 
                    required: 'Email is required', 
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' } 
                  })}
                />
              </div>
              {errors.email && <span className="text-red-500 text-2xs block">{errors.email.message}</span>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-semibold"
            >
              {loading ? (
                <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  Send Reset Link <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <Link to="/login" className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 flex items-center justify-center gap-1">
                <ArrowLeft className="h-4 w-4" /> Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
