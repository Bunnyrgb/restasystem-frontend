import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Clock, Check, Utensils, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const KitchenQueue = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActiveOrders();
    const interval = setInterval(fetchActiveOrders, 8000);
    return () => clearInterval(interval);
  }, []);

  const fetchActiveOrders = async () => {
    try {
      const res = await api.get('/staff/orders/kitchen');
      setOrders(res.data);
    } catch (e) {
      toast.error("Failed to load active booked dishes queue");
    } finally {
      setLoading(false);
    }
  };

  const handleAdvanceStatus = async (orderId, currentStatus) => {
    let nextStatus = 'ACCEPTED';
    if (currentStatus === 'PENDING') nextStatus = 'ACCEPTED';
    else if (currentStatus === 'ACCEPTED') nextStatus = 'PREPARING';
    else if (currentStatus === 'PREPARING') nextStatus = 'READY';
    else if (currentStatus === 'READY') nextStatus = 'SERVED';
    else if (currentStatus === 'SERVED') nextStatus = 'COMPLETED';

    try {
      await api.patch(`/staff/orders/${orderId}/status?status=${nextStatus}`);
      toast.success(`Ticket #${orderId} moved to: ${nextStatus}`);
      fetchActiveOrders();
    } catch (err) {
      toast.error("Failed to update dishes status");
    }
  };

  const getStatusButtonText = (status) => {
    switch (status) {
      case 'PENDING': return 'Accept Order';
      case 'ACCEPTED': return 'Start Prep';
      case 'PREPARING': return 'Mark Ready';
      case 'READY': return 'Mark Served';
      case 'SERVED': return 'Complete Order';
      default: return 'Advance';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'ACCEPTED': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'PREPARING': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'READY': return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      case 'SERVED': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-slate-100 text-slate-500 border-slate-200';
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
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Utensils className="h-5.5 w-5.5 text-amber-500" /> Booked Dishes Queue
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Review table bookings and advance food course preparation states.</p>
        </div>
        <span className="px-3.5 py-1 bg-slate-150 dark:bg-slate-800 text-slate-600 dark:text-slate-350 rounded-full font-bold text-xs">
          Active Tickets: {orders.length}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 text-slate-400 space-y-3">
          <AlertCircle className="h-10 w-10 mx-auto text-slate-300" />
          <p className="text-xs">No active customer bookings inside the kitchen queue.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map(order => (
            <div key={order.id} className="glass-card overflow-hidden border-t-4 border-t-amber-500 flex flex-col justify-between p-5 space-y-4 h-64">
              
              <div className="flex justify-between items-start border-b pb-2">
                <div>
                  <h3 className="font-extrabold text-xs">Order Ticket #{order.id}</h3>
                  <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-semibold">
                    <Clock className="h-3.5 w-3.5" /> Booked: {order.createdAt?.split(' ')[1] || 'Just now'}
                  </div>
                </div>
                <span className={`px-2 py-0.5 text-[9px] font-black rounded border uppercase ${getStatusColor(order.orderStatus)}`}>
                  {order.orderStatus}
                </span>
              </div>

              {/* Booked dishes list */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-2xs">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex justify-between font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{item.menuItemName}</span>
                    <span className="text-amber-500">x{item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Advance action button */}
              <button
                onClick={() => handleAdvanceStatus(order.id, order.orderStatus)}
                className="btn-primary w-full py-2 text-2xs font-bold flex items-center justify-center gap-1"
              >
                <Check className="h-3.5 w-3.5" /> {getStatusButtonText(order.orderStatus)}
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default KitchenQueue;
