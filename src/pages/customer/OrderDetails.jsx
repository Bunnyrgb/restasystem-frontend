import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  ShoppingBag, Clock, DollarSign, ArrowLeft, CheckCircle, 
  HelpCircle, Utensils, Award, Smile 
} from 'lucide-react';
import { toast } from 'react-toastify';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const steps = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED', 'COMPLETED'];

  useEffect(() => {
    fetchOrder();
    // Poll order status every 10 seconds for real-time tracking updates
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`/customer/orders/${id}`);
      setOrder(res.data);
    } catch (e) {
      toast.error("Failed to load food order details");
    } finally {
      setLoading(false);
    }
  };

  const getStepIndex = (status) => {
    return steps.indexOf(status);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-slate-400">Order not found.</p>
        <Link to="/customer/dashboard" className="btn-primary text-xs">Back to Dashboard</Link>
      </div>
    );
  }

  const currentStepIdx = getStepIndex(order.orderStatus);

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      <div className="flex items-center justify-between">
        <Link to="/customer/dashboard" className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 flex items-center gap-1 font-semibold">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <span className="text-xs font-mono text-slate-400 font-semibold">Order #{order.id}</span>
      </div>

      {/* Order Status Progress Tracker */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <Clock className="h-5 w-5 text-amber-500" /> Live Kitchen Prep Queue Tracker
        </h3>

        {/* Progress Bar Grid */}
        <div className="relative pt-6 pb-2">
          {/* Background Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2"></div>
          {/* Active Progress Line */}
          <div 
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600 -translate-y-1/2 transition-all duration-500"
            style={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
          ></div>

          {/* Steps Nodes */}
          <div className="relative flex justify-between">
            {steps.map((step, idx) => {
              const isPast = idx < currentStepIdx;
              const isCurrent = idx === currentStepIdx;
              const isFuture = idx > currentStepIdx;

              return (
                <div key={step} className="flex flex-col items-center gap-2">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2 z-10 transition-colors duration-300 ${
                    isPast 
                      ? 'bg-amber-500 border-amber-500 text-white' 
                      : isCurrent 
                        ? 'bg-white dark:bg-slate-900 border-orange-500 text-orange-500 animate-pulse' 
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}>
                    {isPast ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${
                    isCurrent ? 'text-orange-500' : 'text-slate-400'
                  }`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {order.orderStatus === 'COMPLETED' && (
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-3 text-xs text-emerald-700 dark:text-emerald-400">
            <Smile className="h-5 w-5 shrink-0" />
            <span>We hope you enjoyed your meal! Leave a review on your dashboard.</span>
          </div>
        )}
      </div>

      {/* Bill Recap */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <ShoppingBag className="h-5 w-5 text-amber-500" /> Order Details
        </h3>
        <div className="space-y-3">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between items-center text-xs">
              <div>
                <span className="font-semibold">{item.menuItemName}</span>
                <span className="text-slate-400 ml-1.5 font-bold text-3xs">x{item.quantity}</span>
              </div>
              <span className="font-semibold text-slate-500">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-4 flex justify-between items-center text-xs font-bold">
            <span className="text-slate-500">Total Settled Amount:</span>
            <span className="text-base text-amber-500 font-extrabold">₹{order.totalAmount}</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default OrderDetails;
