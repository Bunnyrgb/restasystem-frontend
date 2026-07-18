import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Utensils, User, Mail, Phone, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const Register = () => {
  const { register: registerApi } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      role: 'CUSTOMER'
    }
  });
  
  const passwordVal = watch('password');
  const selectedRole = watch('role');

  const onSubmit = async (data) => {
    setErrorMsg('');
    setLoading(true);
    try {
      await registerApi({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: data.role,
        employeeId: (data.role === 'CHIEF' || data.role === 'MANAGER') ? data.employeeId : null,
      });
      toast.success("Registration successful! Please login.");
      navigate('/login');
    } catch (err) {
      if (typeof err === 'object') {
        setErrorMsg(Object.values(err).join(', '));
      } else {
        setErrorMsg(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent px-6 pt-36 pb-16">
      
      <div className="w-full max-w-lg premium-card p-8 space-y-6 relative z-10 shadow-2xl">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">Create Your Account</h2>
          <p className="text-slate-555 dark:text-slate-455 text-xs">
            Unlock gourmet features: reserve tables, pre-order meals, track preparation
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

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">First Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Alice"
                  className="glass-input w-full pl-11"
                  {...register('firstName', { required: 'First name is required' })}
                />
              </div>
              {errors.firstName && <span className="text-red-500 text-2xs block">{errors.firstName.message}</span>}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Last Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Smith"
                  className="glass-input w-full pl-11"
                  {...register('lastName', { required: 'Last name is required' })}
                />
              </div>
              {errors.lastName && <span className="text-red-500 text-2xs block">{errors.lastName.message}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  placeholder="alice@example.com"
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
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="tel"
                  placeholder="1234567890"
                  className="glass-input w-full pl-11"
                  {...register('phone', { required: 'Phone is required' })}
                />
              </div>
              {errors.phone && <span className="text-red-500 text-2xs block">{errors.phone.message}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Account Type / Role</label>
              <select
                className="glass-input w-full cursor-pointer bg-slate-50 dark:bg-slate-900/50"
                {...register('role', { required: 'Role is required' })}
              >
                <option value="CUSTOMER">Customer</option>
                <option value="CHIEF">Chief (Staff)</option>
                <option value="MANAGER">Manager (Admin)</option>
              </select>
            </div>

            {(selectedRole === 'CHIEF' || selectedRole === 'MANAGER') && (
              <div className="space-y-1 animate-float">
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Employee ID</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="EMP-123"
                    className="glass-input w-full pl-11"
                    {...register('employeeId', { required: 'Employee ID is required for staff roles' })}
                  />
                </div>
                {errors.employeeId && <span className="text-red-500 text-2xs block">{errors.employeeId.message}</span>}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="glass-input w-full pl-11"
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' }
                  })}
                />
              </div>
              {errors.password && <span className="text-red-500 text-2xs block">{errors.password.message}</span>}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="glass-input w-full pl-11"
                  {...register('confirmPassword', { 
                    required: 'Confirm password is required',
                    validate: val => val === passwordVal || 'Passwords do not match'
                  })}
                />
              </div>
              {errors.confirmPassword && <span className="text-red-500 text-2xs block">{errors.confirmPassword.message}</span>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-semibold mt-2"
          >
            {loading ? (
              <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Register Account <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-slate-500 text-xs">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-500 hover:text-amber-600 font-semibold">
              Sign In here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
