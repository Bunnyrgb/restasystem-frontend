import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { User, Phone, ArrowRight, Camera, Key } from 'lucide-react';
import { toast } from 'react-toastify';

const CustomerProfile = () => {
  const { user, updateProfileState } = useAuth();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      profileImage: user?.profileImage || '',
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.put('/customer/profile', data);
      updateProfileState(res.data);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile info");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <User className="h-5.5 w-5.5 text-amber-500" /> Account Management
      </h2>

      <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Avatar Preview */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative">
            <img
              src={user?.profileImage || "https://api.dicebear.com/7.x/adventurer/svg?seed=customer"}
              alt="Avatar"
              className="h-28 w-28 rounded-full border-2 border-amber-500/40 bg-slate-100 dark:bg-slate-900 shadow-md p-1"
            />
          </div>
          <div className="space-y-0.5">
            <div className="font-bold text-sm">{user?.firstName} {user?.lastName}</div>
            <div className="text-slate-400 text-3xs font-mono">{user?.email}</div>
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-3xs font-semibold text-slate-500 uppercase tracking-wider block">First Name</label>
              <input
                type="text"
                className="glass-input w-full py-2 text-xs"
                {...register('firstName', { required: 'First name is required' })}
              />
              {errors.firstName && <span className="text-red-500 text-3xs block">{errors.firstName.message}</span>}
            </div>

            <div className="space-y-1">
              <label className="text-3xs font-semibold text-slate-500 uppercase tracking-wider block">Last Name</label>
              <input
                type="text"
                className="glass-input w-full py-2 text-xs"
                {...register('lastName', { required: 'Last name is required' })}
              />
              {errors.lastName && <span className="text-red-500 text-3xs block">{errors.lastName.message}</span>}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-3xs font-semibold text-slate-500 uppercase tracking-wider block">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="tel"
                className="glass-input w-full pl-9 py-2 text-xs"
                {...register('phone', { required: 'Phone is required' })}
              />
            </div>
            {errors.phone && <span className="text-red-500 text-3xs block">{errors.phone.message}</span>}
          </div>

          <div className="space-y-1">
            <label className="text-3xs font-semibold text-slate-500 uppercase tracking-wider block">Profile Image URL</label>
            <div className="relative">
              <Camera className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="https://api.dicebear.com/7.x/..."
                className="glass-input w-full pl-9 py-2 text-xs"
                {...register('profileImage')}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-2.5 flex items-center justify-center gap-2 font-semibold text-xs mt-2"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Save Updates <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};

export default CustomerProfile;
