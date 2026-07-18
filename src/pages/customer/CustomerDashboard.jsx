import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { 
  Award, Calendar, ShoppingBag, Heart, Star, CheckCircle, 
  Clock, RotateCcw, XCircle, QrCode, AlertCircle, ArrowRight
} from 'lucide-react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTicket, setActiveTicket] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/customer/dashboard');
      setData(res.data);
    } catch (e) {
      toast.error("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;
    try {
      await api.post(`/customer/reservations/${id}/cancel`);
      toast.success("Reservation cancelled successfully");
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const handleReorder = async (orderId) => {
    try {
      const res = await api.post(`/customer/orders/${orderId}/reorder`);
      toast.success(`Successfully reordered! Placed new Order #${res.data.id}`);
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place reorder");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-48 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-28 bg-slate-300 dark:bg-slate-700 rounded-2xl"></div>
          <div className="h-28 bg-slate-300 dark:bg-slate-700 rounded-2xl"></div>
          <div className="h-28 bg-slate-300 dark:bg-slate-700 rounded-2xl"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-64 bg-slate-300 dark:bg-slate-700 rounded-2xl"></div>
          <div className="h-64 bg-slate-300 dark:bg-slate-700 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Top Banner Widget */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tight">DineFlow Loyalty Rewards</h2>
          <p className="text-white/80 text-xs">Earn points for fine dining. Get 15 points on bookings and 10 on orders!</p>
        </div>
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20">
          <Award className="h-8 w-8 text-yellow-300 shrink-0" />
          <div>
            <div className="text-xs text-white/70 font-semibold uppercase tracking-wider">Points Standing</div>
            <div className="text-2xl font-black">{data?.loyaltyPoints || 0} pts</div>
          </div>
        </div>
      </div>

      {/* Main Reservation Dashboard Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Upcoming Reservations */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/40 dark:border-slate-800/30">
            <h3 className="font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-amber-500" /> Upcoming Reservations
            </h3>
            <Link to="/customer/reserve" className="text-xs text-amber-500 hover:text-amber-600 font-semibold flex items-center gap-0.5">
              New Booking <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {data?.upcomingReservations?.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs space-y-2">
                <AlertCircle className="h-8 w-8 text-slate-300 mx-auto" />
                <p>No active reservations planned.</p>
              </div>
            ) : (
              data?.upcomingReservations?.map(res => (
                <div key={res.id} className="p-4 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-sm">Table {res.tableNumber}</div>
                      <div className="text-slate-500 dark:text-slate-400 text-xs flex items-center gap-1.5 mt-0.5">
                        <Clock className="h-3.5 w-3.5" /> {res.reservationDate} @ {res.reservationTime}
                      </div>
                    </div>
                    <span className={`px-2.5 py-0.5 text-2xs font-bold rounded-full uppercase tracking-wider ${
                      res.status === 'CONFIRMED' 
                        ? 'bg-emerald-500/10 text-emerald-500' 
                        : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {res.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/40 dark:border-slate-800/30 text-xs">
                    <div className="text-slate-500">Guests: <span className="font-semibold text-slate-700 dark:text-slate-200">{res.guestCount}</span></div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setActiveTicket(res)}
                        className="text-amber-500 hover:text-amber-600 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <QrCode className="h-4 w-4" /> QR Pass
                      </button>
                      <button
                        onClick={() => handleCancelBooking(res.id)}
                        className="text-rose-500 hover:text-rose-600 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle className="h-4 w-4" /> Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Orders history */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/40 dark:border-slate-800/30">
            <h3 className="font-bold flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-amber-500" /> Recent Orders & Meal Pre-orders
            </h3>
            <Link to="/customer/menu" className="text-xs text-amber-500 hover:text-amber-600 font-semibold flex items-center gap-0.5">
              Browse Menu <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {data?.recentOrders?.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs space-y-2">
                <AlertCircle className="h-8 w-8 text-slate-300 mx-auto" />
                <p>No food orders recorded.</p>
              </div>
            ) : (
              data?.recentOrders?.map(order => (
                <div key={order.id} className="p-4 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-bold text-xs">Order #{order.id}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-2xs">
                      {order.createdAt} | Total: <span className="font-bold text-amber-500">₹{order.totalAmount}</span>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <span className="px-2 py-0.25 text-3xs font-bold rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase">
                        {order.orderStatus}
                      </span>
                      <span className={`px-2 py-0.25 text-3xs font-bold rounded uppercase ${
                        order.paymentStatus === 'PAID' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link to={`/customer/orders/${order.id}`} className="btn-secondary text-[11px] px-3.5 py-2">
                      Details
                    </Link>
                    <button
                      onClick={() => handleReorder(order.id)}
                      className="btn-primary text-[11px] px-3.5 py-2 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reorder
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Favorite Dishes Selection */}
      {data?.favoriteDishes?.length > 0 && (
        <div className="glass-card p-6 space-y-4">
          <h3 className="font-bold flex items-center gap-2 pb-2 border-b border-slate-200/40 dark:border-slate-800/30">
            <Heart className="h-5 w-5 text-rose-500" /> Your Favorite Dishes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.favoriteDishes.map(dish => (
              <div key={dish.id} className="bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/40 rounded-2xl overflow-hidden">
                <img src={dish.imageUrl} alt={dish.name} className="h-28 w-full object-cover" />
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-xs truncate">{dish.name}</div>
                    <span className="text-amber-500 font-bold text-xs">₹{dish.price}</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-3xs text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* QR Code Pass Modal Ticket */}
      {activeTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-sm space-y-6 relative shadow-2xl">
            <button
              onClick={() => setActiveTicket(null)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <XCircle className="h-6 w-6 text-slate-400" />
            </button>

            <div className="text-center space-y-2">
              <h3 className="font-bold text-lg">Your Check-in Pass</h3>
              <p className="text-2xs text-slate-400">Present this QR code to the host upon arrival</p>
            </div>

            {/* QR Mock Visual */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-dashed border-slate-200 dark:border-slate-800">
              {/* Render a premium style mock QR pattern */}
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(activeTicket.qrCodeToken)}`}
                  alt="QR Code"
                  className="h-44 w-44 object-contain"
                />
              </div>
              <span className="text-[10px] font-mono text-slate-400 mt-4 tracking-wider uppercase select-all">{activeTicket.qrCodeToken}</span>
            </div>

            <div className="space-y-2 text-xs border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
              <div className="flex justify-between"><span className="text-slate-400">Customer:</span><span className="font-semibold">{activeTicket.customerName}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Reservation:</span><span className="font-semibold">Table {activeTicket.tableNumber}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Date/Time:</span><span className="font-semibold">{activeTicket.reservationDate} @ {activeTicket.reservationTime}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Guests:</span><span className="font-semibold">{activeTicket.guestCount} guests</span></div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerDashboard;
