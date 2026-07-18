import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
  Search, ShoppingCart, Trash2, Plus, Minus, ArrowRight, 
  Clock, AlertCircle, ShieldCheck, CreditCard, Wallet 
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const BrowseMenu = () => {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Cart and Checkout State
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('dineflow_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [tableNumber, setTableNumber] = useState('T-01');
  const [paymentMethod, setPaymentMethod] = useState('STRIPE');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchMenuData();
  }, []);

  useEffect(() => {
    localStorage.setItem('dineflow_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    filterItems();
  }, [selectedCategory, searchQuery, menuItems]);

  const fetchMenuData = async () => {
    setLoading(true);
    try {
      const catRes = await api.get('/menu/public/categories');
      setCategories(catRes.data);
      const itemRes = await api.get('/menu/public/items');
      setMenuItems(itemRes.data);
    } catch (e) {
      toast.error("Failed to load restaurant menu catalog");
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let temp = [...menuItems];
    if (selectedCategory !== 'ALL') {
      temp = temp.filter(item => item.categoryId === Number(selectedCategory));
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      temp = temp.filter(item => 
        item.name.toLowerCase().includes(query) || 
        (item.description && item.description.toLowerCase().includes(query))
      );
    }
    setFilteredItems(temp);
  };

  const addToCart = (item) => {
    if (!item.isAvailable) {
      toast.warn("Sorry, this dish is sold out!");
      return;
    }
    setCart((prev) => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added to order!`);
  };

  const updateQuantity = (itemId, delta) => {
    setCart((prev) => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      toast.warn("Please enter your name");
      return;
    }

    setSubmitting(true);
    try {
      const preOrderItems = cart.map(item => ({
        menuItemId: item.id,
        quantity: item.quantity
      }));

      // 1. Submit reservation to block table and link items
      const bookingRes = await api.post('/customer/reservations', {
        reservationDate: new Date().toISOString().split('T')[0],
        reservationTime: new Date().toTimeString().split(' ')[0],
        guestCount: 2,
        seatingPreference: 'INDOOR',
        notes: `Simulated table order for ${customerName} at table ${tableNumber}`,
        preOrderItems: preOrderItems
      });

      // 2. Pay for the order
      if (bookingRes.data.orderId) {
        await api.post(`/customer/orders/${bookingRes.data.orderId}/pay`, {
          paymentMethod: paymentMethod,
          token: paymentMethod === 'CASH' ? null : 'mock_stripe_token'
        });
      }

      toast.success("Order placed and payment recorded successfully!");
      setCart([]);
      localStorage.removeItem('dineflow_cart');
      setCheckoutOpen(false);
      navigate('/customer/dashboard');
    } catch (err) {
      toast.error("Failed to place order. Try again.");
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
    <div className="space-y-8 relative">
      
      {/* Search and Cart indicator header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/40 dark:bg-slate-900/30 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 backdrop-blur-sm">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search dishes..."
            className="glass-input w-full pl-11 py-2 text-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button
          onClick={() => setCheckoutOpen(true)}
          disabled={cart.length === 0}
          className="btn-primary py-2 px-5 flex items-center gap-2 text-xs cursor-pointer disabled:bg-slate-300 disabled:from-slate-300 disabled:to-slate-300 disabled:cursor-not-allowed"
        >
          <ShoppingCart className="h-4.5 w-4.5" /> Cart Checkout (₹{getSubtotal()})
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 cursor-pointer ${
            selectedCategory === 'ALL' ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          All Items
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 cursor-pointer ${
              selectedCategory === cat.id ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="glass-card overflow-hidden flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <img src={item.imageUrl} alt={item.name} className="h-44 w-full object-cover" />
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-xs">{item.name}</h3>
                <span className="text-amber-500 font-extrabold text-xs">₹{item.price}</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-3xs leading-relaxed line-clamp-2">{item.description}</p>
              <button
                onClick={() => addToCart(item)}
                disabled={!item.isAvailable}
                className="btn-primary w-full py-2 text-2xs font-semibold mt-2"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Inline Checkout Overlay Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-lg space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setCheckoutOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
            >
              ✕
            </button>
            <h3 className="font-bold text-sm border-b pb-3">Complete Dishes Pre-Order & Payment</h3>

            {/* Cart summary list */}
            <div className="space-y-2 text-2xs max-h-36 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-2 rounded-lg">
                  <span>{item.name} (x{item.quantity})</span>
                  <span className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleOrderSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Your Name</label>
                  <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required className="glass-input w-full py-1.5" placeholder="Alice Smith" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 block uppercase">Table Number</label>
                  <select value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} className="glass-input w-full py-1.5 appearance-none">
                    {['T-01', 'T-02', 'T-03', 'T-04', 'T-05', 'T-06', 'T-07'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Payment pickers */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 block uppercase">Payment Method</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('STRIPE')}
                    className={`p-3 border rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
                      paymentMethod === 'STRIPE' ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" /> Credit Card (Stripe)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CASH')}
                    className={`p-3 border rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
                      paymentMethod === 'CASH' ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <Wallet className="h-4 w-4" /> Pay at Table (Cash)
                  </button>
                </div>
              </div>

              {paymentMethod === 'STRIPE' && (
                <div className="space-y-3 p-3.5 bg-slate-100/50 dark:bg-slate-900/30 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block uppercase">Card Number</label>
                    <input type="text" placeholder="4242 4242 4242 4242" className="glass-input w-full py-1" required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM/YY" className="glass-input w-full py-1" required />
                    <input type="text" placeholder="CVC" className="glass-input w-full py-1" required />
                  </div>
                </div>
              )}

              <div className="border-t pt-3 flex justify-between items-center text-xs font-bold text-amber-500">
                <span>Total Amount:</span>
                <span className="text-base">₹{getSubtotal()}</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-bold text-xs mt-2"
              >
                {submitting ? 'Processing...' : `Pay ₹${getSubtotal()} & Place Order`}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default BrowseMenu;
