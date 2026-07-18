import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
  CreditCard, ShieldCheck, DollarSign, Wallet, 
  ArrowRight, AlertCircle, ShoppingBag, Landmark 
} from 'lucide-react';
import { toast } from 'react-toastify';

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('STRIPE'); // STRIPE, RAZORPAY, CASH
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });

  useEffect(() => {
    if (!orderId) {
      navigate('/customer/dashboard');
      return;
    }
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/customer/orders/${orderId}`);
      setOrder(res.data);
    } catch (e) {
      toast.error("Failed to load order billing details");
      navigate('/customer/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = {
        paymentMethod: paymentMethod,
        token: paymentMethod === 'CASH' ? null : `mock_token_${Date.now()}`
      };
      await api.post(`/customer/orders/${orderId}/pay`, body);
      toast.success("Payment processed successfully!");
      navigate('/customer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to settle payment. Please retry.");
    } finally {
      setSubmitting(false);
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
      
      {/* Payment Forms */}
      <div className="lg:col-span-2 glass-card p-6 space-y-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <CreditCard className="h-5.5 w-5.5 text-amber-500" /> Settle DineFlow Bill
        </h2>

        {/* Method Picker */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'STRIPE', label: 'Stripe Pay', icon: CreditCard },
            { id: 'RAZORPAY', label: 'Razorpay', icon: Landmark },
            { id: 'CASH', label: 'Pay at Table', icon: Wallet },
          ].map(method => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                paymentMethod === method.id
                  ? 'border-amber-500 bg-amber-500/5 text-amber-600 dark:text-amber-400 font-semibold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/30'
              }`}
            >
              <method.icon className="h-5 w-5" />
              <span className="text-2xs">{method.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handlePay} className="space-y-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/40">
          {paymentMethod !== 'CASH' ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Card Number</label>
                <input
                  type="text"
                  placeholder="4242 4242 4242 4242"
                  className="glass-input w-full"
                  required
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Expiration</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="glass-input w-full"
                    required
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">CVC</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="glass-input w-full"
                    required
                    value={cardDetails.cvc}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                  />
                </div>
              </div>

              <div className="p-3.5 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-2 text-2xs text-slate-500 leading-relaxed">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Fully secured transactions. Sandbox billing keys are activated automatically.</span>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-start gap-2.5 text-2xs text-amber-700 dark:text-amber-400 leading-relaxed">
              <AlertCircle className="h-4.5 w-4.5 shrink-0" />
              <span>You have chosen to settle your pre-ordered dishes directly at your assigned dining table. Kitchen staff will start preparation upon check-in confirmation.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-semibold"
          >
            {submitting ? (
              <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Settle Total of ₹{order?.totalAmount} <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Bill Recap Panel */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <ShoppingBag className="h-5 w-5 text-amber-500" /> Bill Summary
        </h3>

        <div className="space-y-4">
          <div className="space-y-3 max-h-[30vh] overflow-y-auto pr-1">
            {order?.items?.map(item => (
              <div key={item.id} className="flex justify-between items-center text-xs">
                <div>
                  <span className="font-semibold">{item.menuItemName}</span>
                  <span className="text-slate-400 ml-1.5 font-semibold text-3xs">x{item.quantity}</span>
                </div>
                <span className="font-semibold text-slate-500">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-4 space-y-2 text-xs">
            {order?.discountAmount > 0 && (
              <>
                <div className="flex justify-between text-slate-400">
                  <span>Coupon discount:</span>
                  <span className="text-emerald-500 font-bold">-₹{order.discountAmount}</span>
                </div>
                <div className="flex justify-between text-slate-400 pb-2">
                  <span>Promo Code:</span>
                  <span className="font-mono uppercase">{order.couponCode}</span>
                </div>
              </>
            )}

            <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800/60 pt-3">
              <span className="font-bold text-slate-500 text-xs">Grand Total:</span>
              <span className="text-lg font-black text-amber-500">₹{order?.totalAmount}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Checkout;
