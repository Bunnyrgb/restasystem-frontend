import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Utensils, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const passwordVal = watch('newPassword');

  const email = searchParams.get('email') || '';
  const token = searchParams.get('token') || '';

  const onSubmit = async (data) => {
    setErrorMsg('');
    setLoading(true);
    try {
      await api.post(`/auth/reset-password?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}&newPassword=${encodeURIComponent(data.newPassword)}`);
      toast.success("Password reset successfully! Please sign in.");
      navigate('/login');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to reset password. Link may be invalid.");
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
          <h2 className="text-xl font-bold">Reset Password</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">
            Enter your new credentials below
          </p>
        </div>

        {(!email || !token) ? (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl text-center">
            Invalid reset link parameters. Please initiate forgot password request again.
          </div>
        ) : (
          <>
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="glass-input w-full pl-11"
                    {...register('newPassword', { 
                      required: 'New password is required',
                      minLength: { value: 6, message: 'Password must be at least 6 characters' }
                    })}
                  />
                </div>
                {errors.newPassword && <span className="text-red-500 text-2xs block">{errors.newPassword.message}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="glass-input w-full pl-11"
                    {...register('confirmNewPassword', { 
                      required: 'Please confirm password',
                      validate: val => val === passwordVal || 'Passwords do not match'
                    })}
                  />
                </div>
                {errors.confirmNewPassword && <span className="text-red-500 text-2xs block">{errors.confirmNewPassword.message}</span>}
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
                    Update Password <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
