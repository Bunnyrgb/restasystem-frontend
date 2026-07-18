import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Utensils, Mail, Lock, ArrowRight, ShieldCheck, AlertCircle, User, ChefHat } from 'lucide-react';
import { toast } from 'react-toastify';

const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm();
  const emailVal = watch('email');

  const activeRole = emailVal === 'customer@dineflow.com' 
    ? 'CUSTOMER' 
    : emailVal === 'staff@dineflow.com' 
      ? 'CHIEF' 
      : emailVal === 'admin@dineflow.com' 
        ? 'MANAGER' 
        : null;

  // If already logged in, redirect away
  useEffect(() => {
    if (user) {
      redirectUser(user.role);
    }
  }, [user]);

  // Show session expired notification if query parameter exists
  useEffect(() => {
    if (searchParams.get('expired') === 'true') {
      toast.warn("Your session has expired. Please log in again.");
    }
  }, [searchParams]);

  const redirectUser = (role) => {
    if (role === 'MANAGER') navigate('/admin/dashboard', { replace: true });
    else if (role === 'CHIEF') navigate('/staff/dashboard', { replace: true });
    else navigate('/customer/dashboard', { replace: true });
  };

  const handleSelectRole = (role) => {
    if (role === 'CUSTOMER') {
      setValue('email', 'customer@dineflow.com');
      setValue('password', 'password');
      toast.info("Selected Customer profile credentials.");
    } else if (role === 'CHIEF') {
      setValue('email', 'staff@dineflow.com');
      setValue('password', 'password');
      toast.info("Selected Chief profile credentials.");
    } else if (role === 'MANAGER') {
      setValue('email', 'admin@dineflow.com');
      setValue('password', 'password');
      toast.info("Selected Manager profile credentials.");
    }
  };

  const onSubmit = async (data) => {
    setErrorMsg('');
    setLoading(true);
    try {
      const loggedUser = await login(data.email, data.password);
      toast.success("Successfully logged in!");
      redirectUser(loggedUser.role);
    } catch (err) {
      setErrorMsg(typeof err === 'string' ? err : 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent px-6 pt-36 pb-16">
      
      <div className="w-full max-w-md premium-card p-8 space-y-6 relative z-10 shadow-2xl">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">Sign In</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">
            Manage table reservations and menu orders
          </p>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mx-auto mt-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            MySQL Connected
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Quick Role Selection Cards */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider text-center">Choose Simulated Workspace Role</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleSelectRole('CUSTOMER')}
              className={`p-3 border rounded-2xl flex flex-col items-center gap-1.5 transition-all text-xs font-semibold cursor-pointer ${
                activeRole === 'CUSTOMER'
                  ? 'border-amber-500 bg-amber-500/10 text-amber-500 shadow-md shadow-amber-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-amber-500/50 dark:hover:border-amber-500/30 bg-white/20 dark:bg-slate-900/10'
              }`}
            >
              <User className="h-5 w-5 text-amber-500" />
              <span className="text-[10px]">Customer</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectRole('CHIEF')}
              className={`p-3 border rounded-2xl flex flex-col items-center gap-1.5 transition-all text-xs font-semibold cursor-pointer ${
                activeRole === 'CHIEF'
                  ? 'border-indigo-500 bg-indigo-500/10 text-indigo-500 shadow-md shadow-indigo-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/30 bg-white/20 dark:bg-slate-900/10'
              }`}
            >
              <ChefHat className="h-5 w-5 text-indigo-500" />
              <span className="text-[10px]">Chief</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectRole('MANAGER')}
              className={`p-3 border rounded-2xl flex flex-col items-center gap-1.5 transition-all text-xs font-semibold cursor-pointer ${
                activeRole === 'MANAGER'
                  ? 'border-rose-500 bg-rose-500/10 text-rose-500 shadow-md shadow-rose-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-rose-500/50 dark:hover:border-rose-500/30 bg-white/20 dark:bg-slate-900/10'
              }`}
            >
              <ShieldCheck className="h-5 w-5 text-rose-500" />
              <span className="text-[10px]">Manager</span>
            </button>
          </div>
        </div>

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

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Password</label>
              <Link to="/forgot-password" className="text-2xs text-amber-500 hover:text-amber-600 font-semibold">Forgot Password?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="glass-input w-full pl-11"
                {...register('password', { required: 'Password is required' })}
              />
            </div>
            {errors.password && <span className="text-red-500 text-2xs block">{errors.password.message}</span>}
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
                Sign In <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-slate-500 text-xs">
            Don't have an account?{' '}
            <Link to="/register" className="text-amber-500 hover:text-amber-600 font-semibold">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
