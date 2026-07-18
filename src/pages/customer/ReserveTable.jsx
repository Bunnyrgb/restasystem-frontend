import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { 
  Calendar as CalendarIcon, Clock, Users, MapPin, 
  FileText, ShoppingBag, ArrowRight, AlertCircle, Sparkles 
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ReserveTable = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      guestCount: 2,
      seatingPreference: 'INDOOR',
    }
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('dineflow_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const timeSlots = [
    "12:00:00", "13:00:00", "14:00:00", "17:00:00", "18:00:00", "19:00:00", "20:00:00", "21:00:00"
  ];

  const getCartSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Map cart to order items structure
      const preOrderItems = cart.map(item => ({
        menuItemId: item.id,
        quantity: item.quantity
      }));

      const body = {
        reservationDate: data.reservationDate,
        reservationTime: data.reservationTime,
        guestCount: Number(data.guestCount),
        seatingPreference: data.seatingPreference,
        notes: data.notes,
        preOrderItems: preOrderItems.length > 0 ? preOrderItems : null,
        couponCode: preOrderItems.length > 0 ? data.couponCode : null
      };

      const res = await api.post('/customer/reservations', body);
      toast.success("Reservation created successfully!");
      
      // Clear cart
      localStorage.removeItem('dineflow_cart');

      // If pre-ordered food is linked and requires checkout
      if (res.data.orderId) {
        navigate(`/customer/checkout?orderId=${res.data.orderId}`);
      } else {
        navigate('/customer/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to make reservation. Check slot limits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      
      {/* Booking Form Card */}
      <div className="lg:col-span-2 glass-card p-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" /> Reserve Your DineFlow Table
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Choose details. We auto-assign the best matching layout.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Booking Date</label>
              <div className="relative">
                <CalendarIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  className="glass-input w-full pl-11 py-2 text-xs"
                  {...register('reservationDate', { required: 'Date is required' })}
                />
              </div>
              {errors.reservationDate && <span className="text-red-500 text-2xs block">{errors.reservationDate.message}</span>}
            </div>

            {/* Time Slot */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Time Slot</label>
              <div className="relative">
                <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                <select
                  className="glass-input w-full pl-11 py-2 text-xs appearance-none"
                  {...register('reservationTime', { required: 'Time slot is required' })}
                >
                  <option value="">Select hour</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot.substring(0,5)}</option>
                  ))}
                </select>
              </div>
              {errors.reservationTime && <span className="text-red-500 text-2xs block">{errors.reservationTime.message}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Guests Count */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Number of Guests</label>
              <div className="relative">
                <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                <select
                  className="glass-input w-full pl-11 py-2 text-xs appearance-none"
                  {...register('guestCount', { required: true })}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Seating Preference */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Seating Preference</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                <select
                  className="glass-input w-full pl-11 py-2 text-xs appearance-none"
                  {...register('seatingPreference', { required: true })}
                >
                  <option value="INDOOR">Indoor Section</option>
                  <option value="OUTDOOR">Outdoor Patio</option>
                  <option value="ROOFTOP">Rooftop View</option>
                  <option value="BAR">Bar Lounge</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Special Instructions</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
              <textarea
                placeholder="Anniversary birthday decorations, wheel chair access, allergen exclusions..."
                rows={3}
                className="glass-input w-full pl-11 py-2 text-xs"
                {...register('notes')}
              ></textarea>
            </div>
          </div>

          {/* Optional Coupon Code (if pre-order is present) */}
          {cart.length > 0 && (
            <div className="p-4 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Apply Promotional Coupon</label>
              <input
                type="text"
                placeholder="e.g. WELCOME10, DF20"
                className="glass-input w-full py-2 text-xs uppercase"
                {...register('couponCode')}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-semibold"
          >
            {loading ? (
              <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Confirm Table {cart.length > 0 ? '& Pre-Orders' : ''} <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Cart Summary Panel */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <ShoppingBag className="h-5 w-5 text-amber-500" /> Linked Pre-Orders
        </h3>

        {cart.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs space-y-2">
            <AlertCircle className="h-8 w-8 text-slate-300 mx-auto" />
            <p>No food pre-ordered. You can browse menu first to pre-order food, or make a reservation now and order at the table.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-slate-400 ml-1.5 font-semibold text-3xs">x{item.quantity}</span>
                  </div>
                  <span className="font-semibold text-slate-500">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-4 flex justify-between items-center">
              <span className="font-bold text-slate-500 text-xs">Food Total:</span>
              <span className="text-lg font-black text-amber-500">₹{getCartSubtotal()}</span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default ReserveTable;
