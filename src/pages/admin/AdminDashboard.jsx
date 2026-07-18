import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { ShoppingBag, CreditCard, Landmark, AlertCircle, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrdersData();
  }, []);

  const fetchOrdersData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/orders');
      setOrders(res.data);
    } catch (e) {
      toast.error("Failed to load management billing statistics");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/admin/orders/${orderId}/payment?status=${newStatus}`);
      toast.success(`Updated order #${orderId} payment status to ${newStatus}`);
      fetchOrdersData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update payment status");
    }
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/staff/orders/${orderId}/status?status=${newStatus}`);
      toast.success(`Updated order #${orderId} workflow status to ${newStatus}`);
      fetchOrdersData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update order status");
    }
  };

  const getSettledIncome = () => {
    return orders
      .filter(o => o.paymentStatus === 'PAID')
      .reduce((sum, o) => sum + o.totalAmount, 0)
      .toFixed(2);
  };

  const getUnpaidIncome = () => {
    return orders
      .filter(o => o.paymentStatus === 'UNPAID')
      .reduce((sum, o) => sum + o.totalAmount, 0)
      .toFixed(2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Overview Analytics Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 flex items-center justify-between border-l-4 border-l-emerald-500">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Settled Income (Paid)</span>
            <span className="text-2xl font-black text-emerald-500">₹{getSettledIncome()}</span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <CreditCard className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-5 flex items-center justify-between border-l-4 border-l-rose-500">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Pending Income (Unpaid)</span>
            <span className="text-2xl font-black text-rose-500">₹{getUnpaidIncome()}</span>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl">
            <Landmark className="h-6 w-6" />
          </div>
        </div>

        <div className="glass-card p-5 flex items-center justify-between border-l-4 border-l-amber-500">
          <div className="space-y-1">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">Total Booked Orders</span>
            <span className="text-2xl font-black text-slate-800 dark:text-white">{orders.length}</span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
            <ShoppingBag className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Main Billing status Table */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-bold flex items-center gap-2 text-sm">
            <ShoppingBag className="h-5 w-5 text-amber-500" /> Booked Dishes & Payment Settlements
          </h3>
          <button 
            onClick={fetchOrdersData}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-amber-500 rounded-lg cursor-pointer"
            title="Refresh list"
          >
            <RefreshCw className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-2xs">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 font-semibold uppercase">
                <th className="py-2.5">Order ID</th>
                <th className="py-2.5">Customer Email</th>
                <th className="py-2.5">Booked Dishes</th>
                <th className="py-2.5 text-right">Dishes Amount</th>
                <th className="py-2.5 text-center">Order Status</th>
                <th className="py-2.5 text-center">Payment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60 text-slate-600 dark:text-slate-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-400 text-xs">
                    <AlertCircle className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                    No customer orders found in the database logs.
                  </td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                    <td className="py-3 font-mono font-bold text-amber-500">#00{order.id}</td>
                    <td className="py-3 font-semibold">{order.customerEmail}</td>
                    <td className="py-3 max-w-xs truncate text-xs">
                      {order.items?.map(i => `${i.quantity}x ${i.menuItemName}`).join(', ')}
                    </td>
                    <td className="py-3 text-right font-black text-amber-500">₹{order.totalAmount}</td>
                    <td className="py-3 text-center">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                        className={`px-3 py-1 text-[9px] font-black rounded-full uppercase tracking-wider border outline-none cursor-pointer bg-transparent transition-all ${
                          order.orderStatus === 'COMPLETED'
                            ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
                            : order.orderStatus === 'CANCELLED'
                              ? 'bg-rose-500/15 text-rose-500 border-rose-500/30'
                              : 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                        }`}
                      >
                        <option value="PENDING" className="bg-slate-900 text-slate-200">Pending</option>
                        <option value="ACCEPTED" className="bg-slate-900 text-slate-200">Accepted</option>
                        <option value="PREPARING" className="bg-slate-900 text-slate-200">Preparing</option>
                        <option value="READY" className="bg-slate-900 text-slate-200">Ready</option>
                        <option value="SERVED" className="bg-slate-900 text-slate-200">Served</option>
                        <option value="COMPLETED" className="bg-slate-900 text-slate-200">Completed</option>
                        <option value="CANCELLED" className="bg-slate-900 text-slate-200">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3 text-center">
                      <select
                        value={order.paymentStatus}
                        onChange={(e) => handlePaymentStatusChange(order.id, e.target.value)}
                        className={`px-3 py-1 text-[9px] font-black rounded-full uppercase tracking-wider border outline-none cursor-pointer bg-transparent transition-all ${
                          order.paymentStatus === 'PAID'
                            ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
                            : order.paymentStatus === 'REFUNDED'
                              ? 'bg-blue-500/15 text-blue-500 border-blue-500/30'
                              : order.paymentStatus === 'FAILED'
                                ? 'bg-slate-500/15 text-slate-500 border-slate-500/30'
                                : 'bg-rose-500/15 text-rose-500 border-rose-500/30'
                        }`}
                      >
                        <option value="UNPAID" className="bg-slate-900 text-slate-200">Unpaid</option>
                        <option value="PAID" className="bg-slate-900 text-slate-200">Paid</option>
                        <option value="REFUNDED" className="bg-slate-900 text-slate-200">Refunded</option>
                        <option value="FAILED" className="bg-slate-900 text-slate-200">Failed</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
