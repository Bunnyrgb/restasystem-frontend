import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { 
  Tag, Plus, Trash2, Check, X, ToggleLeft, ToggleRight, Calendar 
} from 'lucide-react';
import { toast } from 'react-toastify';

const CouponManagement = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/coupons');
      setCoupons(res.data);
    } catch (e) {
      toast.error("Failed to load discount coupons");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    const payload = {
      code: data.code.toUpperCase().trim(),
      discountPercentage: Number(data.discountPercentage),
      maxDiscount: data.maxDiscount ? Number(data.maxDiscount) : null,
      expiryDate: data.expiryDate ? data.expiryDate : null,
      active: true
    };

    try {
      await api.post('/admin/coupons', payload);
      toast.success(`Coupon code ${payload.code} created successfully!`);
      setFormOpen(false);
      reset();
      fetchCoupons();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create coupon code");
    }
  };

  const handleToggleActive = async (id, currentActive) => {
    try {
      await api.patch(`/admin/coupons/${id}/status?active=${!currentActive}`);
      toast.success(`Coupon status updated successfully`);
      fetchCoupons();
    } catch (err) {
      toast.error("Failed to toggle coupon status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this coupon code?")) return;
    try {
      await api.delete(`/admin/coupons/${id}`);
      toast.success("Coupon deleted successfully");
      fetchCoupons();
    } catch (e) {
      toast.error("Failed to delete coupon");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      {/* Coupon registration form (1/3 width) */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3 text-sm">
          <Tag className="h-5 w-5 text-amber-500" /> Create Promo Coupon
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Coupon Code</label>
            <input type="text" placeholder="e.g. WELCOME10, DF20" className="glass-input w-full py-2 text-xs uppercase" {...register('code', { required: 'Code is required' })} />
            {errors.code && <span className="text-red-500 text-3xs block">{errors.code.message}</span>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase">Discount %</label>
              <input type="number" placeholder="15" className="glass-input w-full py-2 text-xs" {...register('discountPercentage', { required: 'Percentage required', min: 1, max: 100 })} />
              {errors.discountPercentage && <span className="text-red-500 text-3xs block">{errors.discountPercentage.message}</span>}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase">Max Cap (₹)</label>
              <input type="number" placeholder="20.00" className="glass-input w-full py-2 text-xs" {...register('maxDiscount')} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Expiry Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input type="date" className="glass-input w-full pl-9 py-2 text-xs" {...register('expiryDate')} />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-1 mt-2">
            <Plus className="h-4 w-4" /> Save Coupon
          </button>
        </form>
      </div>

      {/* Coupons List Table (2/3 width) */}
      <div className="lg:col-span-2 glass-card p-6 space-y-4">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3 text-sm">
          <Tag className="h-5 w-5 text-amber-500" /> Coupon Configurations
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-2xs">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 font-semibold uppercase">
                <th className="py-2.5">Code</th>
                <th className="py-2.5 text-center">Discount %</th>
                <th className="py-2.5 text-right">Max Cap</th>
                <th className="py-2.5 text-center">Expiry</th>
                <th className="py-2.5 text-center">Active</th>
                <th className="py-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-200">
              {coupons.map(coupon => (
                <tr key={coupon.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                  <td className="py-3 font-mono font-bold text-amber-500 uppercase">{coupon.code}</td>
                  <td className="py-3 text-center font-bold text-slate-700 dark:text-slate-200">{coupon.discountPercentage}%</td>
                  <td className="py-3 text-right font-bold text-slate-500">{coupon.maxDiscount ? `₹${coupon.maxDiscount}` : 'None'}</td>
                  <td className="py-3 text-center text-slate-400 font-mono">{coupon.expiryDate || 'Unlimited'}</td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => handleToggleActive(coupon.id, coupon.active)}
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                    >
                      {coupon.active ? (
                        <ToggleRight className="h-6 w-6 text-emerald-500" />
                      ) : (
                        <ToggleLeft className="h-6 w-6 text-slate-400" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 text-center">
                    <button
                      onClick={() => handleDelete(coupon.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default CouponManagement;
