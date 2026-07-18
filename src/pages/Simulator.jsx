import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Utensils, Calendar, ShieldCheck, DollarSign, Activity, Users, Clock, ArrowLeft, 
  ShoppingCart, Plus, Minus, ArrowRight, Play, CheckCircle, RefreshCw, Bookmark, Tag
} from 'lucide-react';
import { toast } from 'react-toastify';

const Simulator = () => {
  // Simulator State
  const [cart, setCart] = useState([
    { id: 4, name: 'Butter Chicken', price: 450.00, quantity: 1 },
    { id: 12, name: 'Paneer Tikka', price: 320.00, quantity: 1 }
  ]);
  const [guestCount, setGuestCount] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState('INDOOR');
  
  // Real-time states loaded from mock database (localStorage)
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [logs, setLogs] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME10');

  // Active simulated booking
  const [activeBooking, setActiveBooking] = useState(null);

  useEffect(() => {
    syncLocalDatabase();
  }, []);

  const syncLocalDatabase = () => {
    setTables(JSON.parse(localStorage.getItem('df_tables')) || []);
    setReservations(JSON.parse(localStorage.getItem('df_reservations')) || []);
    setOrders(JSON.parse(localStorage.getItem('df_orders')) || []);
    setLogs(JSON.parse(localStorage.getItem('df_logs')) || []);
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getDiscount = () => {
    return selectedCoupon ? getSubtotal() * 0.10 : 0; // 10% flat
  };

  const getGrandTotal = () => {
    return getSubtotal() - getDiscount();
  };

  // 1. Customer: Create Booking and link Cart
  const handleSimulateBooking = () => {
    const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
    const dbTables = JSON.parse(localStorage.getItem('df_tables')) || [];
    
    // Assign best matching table
    const assignedTable = dbTables.find(t => t.capacity >= guestCount && t.status === 'AVAILABLE') || dbTables[0];
    assignedTable.status = 'RESERVED';
    localStorage.setItem('df_tables', JSON.stringify(dbTables));

    const newRes = {
      id: resList.length + 1,
      customerName: 'Alice Smith (Simulated)',
      customerEmail: 'customer@dineflow.com',
      reservationDate: new Date().toISOString().split('T')[0],
      reservationTime: '19:00:00',
      guestCount: guestCount,
      seatingPreference: seatingPreference,
      notes: 'Demo simulator transaction',
      tableId: assignedTable.id,
      tableNumber: assignedTable.tableNumber,
      status: 'CONFIRMED',
      qrCodeToken: `SIM-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };

    resList.push(newRes);
    localStorage.setItem('df_reservations', JSON.stringify(resList));

    // Create linked food order
    const ordersList = JSON.parse(localStorage.getItem('df_orders')) || [];
    const items = cart.map(item => ({
      id: Math.floor(Math.random() * 100),
      menuItemName: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    const newOrder = {
      id: ordersList.length + 1,
      reservationId: newRes.id,
      customerEmail: 'customer@dineflow.com',
      items: items,
      totalAmount: parseFloat(getGrandTotal().toFixed(2)),
      discountAmount: parseFloat(getDiscount().toFixed(2)),
      couponCode: selectedCoupon,
      orderStatus: 'PENDING',
      paymentStatus: 'UNPAID',
      createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
    };
    ordersList.push(newOrder);
    localStorage.setItem('df_orders', JSON.stringify(ordersList));

    // Audit Log entry
    const dbLogs = JSON.parse(localStorage.getItem('df_logs')) || [];
    dbLogs.unshift({
      id: dbLogs.length + 1,
      user: 'customer@dineflow.com',
      action: 'RESERVATION_CREATE',
      details: `Simulated table booking at Table ${assignedTable.tableNumber} with order #${newOrder.id}`,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('df_logs', JSON.stringify(dbLogs));

    setActiveBooking({ resId: newRes.id, orderId: newOrder.id, amount: newOrder.totalAmount });
    toast.success(`Booking Confirmed! Linked Order #${newOrder.id}`);
    syncLocalDatabase();
  };

  // 2. Customer: Settle Payment online
  const handleSimulatePayment = () => {
    if (!activeBooking) return;
    const ordersList = JSON.parse(localStorage.getItem('df_orders')) || [];
    const match = ordersList.find(o => o.id === activeBooking.orderId);
    if (match) {
      match.paymentStatus = 'PAID';
      match.orderStatus = 'ACCEPTED';
      localStorage.setItem('df_orders', JSON.stringify(ordersList));

      const dbLogs = JSON.parse(localStorage.getItem('df_logs')) || [];
      dbLogs.unshift({
        id: dbLogs.length + 1,
        user: 'customer@dineflow.com',
        action: 'PAYMENT_SETTLE',
        details: `Paid ₹${activeBooking.amount} online for Order #${activeBooking.orderId}.`,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('df_logs', JSON.stringify(dbLogs));

      toast.success("Payment settled successfully via Stripe Sandbox!");
      setActiveBooking(null);
      syncLocalDatabase();
    }
  };

  // 3. Staff: Advance order stage in kitchen
  const handleStaffAdvanceOrder = (orderId, currentStatus) => {
    let nextStatus = 'ACCEPTED';
    if (currentStatus === 'PENDING') nextStatus = 'ACCEPTED';
    else if (currentStatus === 'ACCEPTED') nextStatus = 'PREPARING';
    else if (currentStatus === 'PREPARING') nextStatus = 'READY';
    else if (currentStatus === 'READY') nextStatus = 'SERVED';
    else if (currentStatus === 'SERVED') nextStatus = 'COMPLETED';

    const ordersList = JSON.parse(localStorage.getItem('df_orders')) || [];
    const match = ordersList.find(o => o.id === orderId);
    if (match) {
      match.orderStatus = nextStatus;
      localStorage.setItem('df_orders', JSON.stringify(ordersList));

      const dbLogs = JSON.parse(localStorage.getItem('df_logs')) || [];
      dbLogs.unshift({
        id: dbLogs.length + 1,
        user: 'staff@dineflow.com',
        action: 'ORDER_STATUS',
        details: `Advanced kitchen Ticket #${orderId} to: ${nextStatus}`,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('df_logs', JSON.stringify(dbLogs));

      toast.info(`Ticket #${orderId} status changed to ${nextStatus}`);
      syncLocalDatabase();
    }
  };

  // 4. Staff: Manage table checks
  const handleCheckInGuest = (resId) => {
    const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
    const dbTables = JSON.parse(localStorage.getItem('df_tables')) || [];
    const match = resList.find(r => r.id === resId);
    
    if (match) {
      match.status = 'CHECKED_IN';
      localStorage.setItem('df_reservations', JSON.stringify(resList));

      const table = dbTables.find(t => t.id === match.tableId);
      if (table) {
        table.status = 'OCCUPIED';
        localStorage.setItem('df_tables', JSON.stringify(dbTables));
      }

      const dbLogs = JSON.parse(localStorage.getItem('df_logs')) || [];
      dbLogs.unshift({
        id: dbLogs.length + 1,
        user: 'staff@dineflow.com',
        action: 'RESERVATION_STATUS',
        details: `Checked-in Alice Smith. Table ${table?.tableNumber || 'N/A'} is now OCCUPIED.`,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('df_logs', JSON.stringify(dbLogs));

      toast.success("Guest checked in! Table status turned to OCCUPIED.");
      syncLocalDatabase();
    }
  };

  const handleCompleteTableSession = (resId) => {
    const resList = JSON.parse(localStorage.getItem('df_reservations')) || [];
    const dbTables = JSON.parse(localStorage.getItem('df_tables')) || [];
    const match = resList.find(r => r.id === resId);

    if (match) {
      match.status = 'COMPLETED';
      localStorage.setItem('df_reservations', JSON.stringify(resList));

      const table = dbTables.find(t => t.id === match.tableId);
      if (table) {
        table.status = 'CLEANING';
        localStorage.setItem('df_tables', JSON.stringify(dbTables));
      }

      const dbLogs = JSON.parse(localStorage.getItem('df_logs')) || [];
      dbLogs.unshift({
        id: dbLogs.length + 1,
        user: 'staff@dineflow.com',
        action: 'RESERVATION_STATUS',
        details: `Completed dining session for Reservation #${resId}. Table ${table?.tableNumber || 'N/A'} is now in CLEANING.`,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('df_logs', JSON.stringify(dbLogs));

      toast.info("Session complete. Table marked for CLEANING.");
      syncLocalDatabase();
    }
  };

  const handleTableFinishCleaning = (tableId) => {
    const dbTables = JSON.parse(localStorage.getItem('df_tables')) || [];
    const table = dbTables.find(t => t.id === tableId);
    if (table) {
      table.status = 'AVAILABLE';
      localStorage.setItem('df_tables', JSON.stringify(dbTables));
      toast.success(`Table ${table.tableNumber} is now AVAILABLE.`);
      syncLocalDatabase();
    }
  };

  // Reset entire simulator
  const handleResetSimulator = () => {
    localStorage.removeItem('df_db_version'); // Triggers version reset check
    window.location.reload();
  };

  // Compute live admin statistics
  const totalRevenue = orders.filter(o => o.paymentStatus === 'PAID').reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2);
  const activeQueueTickets = orders.filter(o => o.orderStatus !== 'COMPLETED' && o.orderStatus !== 'CANCELLED');

  return (
    <div className="min-h-screen bg-transparent pt-36 pb-16 px-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-200/40 dark:border-slate-800/30 pb-4">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">
            DineFlow Playground
          </h2>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">End-to-End Business Flow Simulator</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleResetSimulator}
            className="btn-secondary py-2 flex items-center gap-1 text-2xs cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Reset Database
          </button>
        </div>
      </div>

      {/* Main 3 Column Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Column 1: Customer Booking Panel */}
        <div className="glass-card p-5 space-y-4 border-t-4 border-t-amber-500">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800/40">
            <h3 className="font-bold text-xs uppercase tracking-wider text-amber-500">1. Customer Simulator</h3>
            <span className="px-2 py-0.25 text-3xs font-black rounded bg-amber-500/10 text-amber-500 uppercase tracking-widest">Client App</span>
          </div>

          {/* Cart Section */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Select Simulated Pre-Order Dishes</label>
            <div className="space-y-2">
              {[
                { id: 4, name: 'Butter Chicken', price: 450.00 },
                { id: 12, name: 'Paneer Tikka', price: 320.00 },
                { id: 8, name: 'Mango Lassi', price: 120.00 }
              ].map(dish => {
                const cartMatch = cart.find(i => i.id === dish.id);
                const qty = cartMatch ? cartMatch.quantity : 0;
                
                const handleUpdateQty = (delta) => {
                  setCart(prev => {
                    const match = prev.find(i => i.id === dish.id);
                    if (match) {
                      const newQty = match.quantity + delta;
                      return newQty > 0 
                        ? prev.map(i => i.id === dish.id ? { ...i, quantity: newQty } : i)
                        : prev.filter(i => i.id !== dish.id);
                    } else if (delta > 0) {
                      return [...prev, { ...dish, quantity: 1 }];
                    }
                    return prev;
                  });
                };

                return (
                  <div key={dish.id} className="p-2.5 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30 rounded-xl flex items-center justify-between text-2xs">
                    <div>
                      <div className="font-bold">{dish.name}</div>
                      <div className="text-amber-500 font-semibold text-3xs">₹{dish.price}</div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button onClick={() => handleUpdateQty(-1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg cursor-pointer"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="font-bold text-xs">{qty}</span>
                      <button onClick={() => handleUpdateQty(1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg cursor-pointer"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form details */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase">Simulated Guests</label>
              <select 
                className="glass-input w-full py-1.5 text-2xs"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
              >
                {[2, 4, 6, 8].map(n => <option key={n} value={n}>{n} Guests</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase">Preference</label>
              <select
                className="glass-input w-full py-1.5 text-2xs"
                value={seatingPreference}
                onChange={(e) => setSeatingPreference(e.target.value)}
              >
                <option value="INDOOR">Indoor</option>
                <option value="OUTDOOR">Outdoor</option>
                <option value="ROOFTOP">Rooftop</option>
                <option value="BAR">Bar</option>
              </select>
            </div>
          </div>

          {/* Coupon */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Apply Coupon (10% Discount)</label>
            <input type="text" value={selectedCoupon} onChange={(e) => setSelectedCoupon(e.target.value.toUpperCase())} className="glass-input w-full py-1.5 text-2xs font-semibold uppercase" />
          </div>

          <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-3 space-y-2 text-2xs">
            <div className="flex justify-between font-bold text-slate-400"><span>Cart Subtotal:</span><span>₹{getSubtotal().toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-emerald-500"><span>Discount Code:</span><span>-₹{getDiscount().toFixed(2)}</span></div>
            <div className="flex justify-between font-black text-amber-500 text-sm"><span>Grand Total:</span><span>₹{getGrandTotal().toFixed(2)}</span></div>
          </div>

          {/* Book button */}
          <button
            onClick={handleSimulateBooking}
            className="btn-primary w-full py-2.5 text-2xs font-semibold flex justify-center items-center gap-1.5 cursor-pointer"
          >
            Confirm Reservation & Pre-Order <ArrowRight className="h-4 w-4" />
          </button>

          {/* Unpaid Booking payment prompt */}
          {activeBooking && (
            <div className="p-3 bg-amber-500/5 border border-amber-500/15 rounded-xl space-y-2.5 text-2xs animate-pulse">
              <div className="font-bold flex items-center gap-1 text-amber-600 dark:text-amber-400"><Bookmark className="h-4.5 w-4.5" /> Order #{activeBooking.orderId} Created (Unpaid)</div>
              <p className="text-[10px] text-slate-400">To notify kitchen, settle payment online or pay at check-in.</p>
              <button
                onClick={handleSimulatePayment}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-1.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
              >
                Pay ₹{activeBooking.amount} via Mock Stripe
              </button>
            </div>
          )}
        </div>

        {/* Column 2: Staff Workstation simulator */}
        <div className="glass-card p-5 space-y-4 border-t-4 border-t-indigo-500">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800/40">
            <h3 className="font-bold text-xs uppercase tracking-wider text-indigo-500">2. Staff Workstation</h3>
            <span className="px-2 py-0.25 text-3xs font-black rounded bg-indigo-500/10 text-indigo-500 uppercase tracking-widest">Kitchen & floor</span>
          </div>

          {/* Kitchen active orders queue */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase block">Active Kitchen Preparation Tickets ({activeQueueTickets.length})</label>
            <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
              {activeQueueTickets.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-[10px] bg-slate-100/50 dark:bg-slate-900/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">No active chef tickets in the queue.</div>
              ) : (
                activeQueueTickets.map(order => (
                  <div key={order.id} className="p-3 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30 rounded-xl space-y-2">
                    <div className="flex justify-between items-center text-3xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300">Ticket #{order.id}</span>
                      <span className="px-1.5 py-0.25 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded text-[9px] font-black uppercase">{order.orderStatus}</span>
                    </div>
                    {/* Item list */}
                    <div className="space-y-0.5 text-3xs">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between"><span className="text-slate-500 font-semibold">{i.quantity}x {i.menuItemName}</span></div>
                      ))}
                    </div>
                    {/* Action buttons */}
                    <div className="flex justify-end gap-1.5 pt-1 border-t border-slate-200/40 dark:border-slate-800/40">
                      {order.orderStatus === 'PENDING' && (
                        <button onClick={() => handleStaffAdvanceOrder(order.id, 'PENDING')} className="bg-emerald-500 text-white px-2 py-1 rounded text-[9px] font-bold cursor-pointer">Accept Order</button>
                      )}
                      {order.orderStatus === 'ACCEPTED' && (
                        <button onClick={() => handleStaffAdvanceOrder(order.id, 'ACCEPTED')} className="bg-orange-500 text-white px-2 py-1 rounded text-[9px] font-bold flex items-center gap-0.5 cursor-pointer"><Play className="h-3 w-3" /> Start Cooking</button>
                      )}
                      {order.orderStatus === 'PREPARING' && (
                        <button onClick={() => handleStaffAdvanceOrder(order.id, 'PREPARING')} className="bg-indigo-500 text-white px-2 py-1 rounded text-[9px] font-bold flex items-center gap-0.5 cursor-pointer"><CheckCircle className="h-3 w-3" /> Mark Ready</button>
                      )}
                      {order.orderStatus === 'READY' && (
                        <button onClick={() => handleStaffAdvanceOrder(order.id, 'READY')} className="bg-emerald-500 text-white px-2 py-1 rounded text-[9px] font-bold cursor-pointer">Mark Served</button>
                      )}
                      {order.orderStatus === 'SERVED' && (
                        <button onClick={() => handleStaffAdvanceOrder(order.id, 'SERVED')} className="bg-slate-700 text-white px-2 py-1 rounded text-[9px] font-bold cursor-pointer">Complete Session</button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Seating Check-ins and Completed */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase block">Floor Bookings & Check-Ins</label>
            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {reservations.filter(r => r.status !== 'CANCELLED' && r.status !== 'COMPLETED').map(res => (
                <div key={res.id} className="p-3 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/40 dark:border-slate-800/30 rounded-xl flex items-center justify-between text-2xs">
                  <div>
                    <div className="font-bold text-3xs">Table {res.tableNumber} - {res.customerName}</div>
                    <div className="text-[9px] text-slate-400 mt-0.5 font-semibold">Guests: {res.guestCount} | Preferred: {res.seatingPreference}</div>
                  </div>
                  <div>
                    {res.status === 'CONFIRMED' && (
                      <button 
                        onClick={() => handleCheckInGuest(res.id)}
                        className="bg-indigo-500 text-white font-bold py-1 px-2 rounded-lg text-[9px] cursor-pointer"
                      >
                        Check In
                      </button>
                    )}
                    {res.status === 'CHECKED_IN' && (
                      <button 
                        onClick={() => handleCompleteTableSession(res.id)}
                        className="bg-emerald-500 text-white font-bold py-1 px-2 rounded-lg text-[9px] cursor-pointer"
                      >
                        Complete Session
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Admin Management & Audit trail */}
        <div className="glass-card p-5 space-y-4 border-t-4 border-t-emerald-500">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800/40">
            <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-500">3. Management Panel</h3>
            <span className="px-2 py-0.25 text-3xs font-black rounded bg-emerald-500/10 text-emerald-500 uppercase tracking-widest">Office</span>
          </div>

          {/* Revenue and statistics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-center space-y-0.5">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Settled Income</span>
              <span className="text-lg font-black text-emerald-500">₹{totalRevenue}</span>
            </div>
            <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-center space-y-0.5">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Active Bookings</span>
              <span className="text-lg font-black text-amber-500">{reservations.filter(r => r.status === 'CONFIRMED' || r.status === 'CHECKED_IN').length}</span>
            </div>
          </div>

          {/* Table status grids (cleaning table complete action) */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Table Grid Layout occupancy checks</label>
            <div className="grid grid-cols-4 gap-1.5">
              {tables.map(t => {
                const colors = {
                  AVAILABLE: 'bg-emerald-500/15 border-emerald-500/20 text-emerald-500',
                  RESERVED: 'bg-amber-500/15 border-amber-500/20 text-amber-500',
                  OCCUPIED: 'bg-indigo-500/15 border-indigo-500/20 text-indigo-500',
                  CLEANING: 'bg-rose-500/15 border-rose-500/20 text-rose-500 animate-pulse'
                };

                return (
                  <div 
                    key={t.id} 
                    onClick={() => t.status === 'CLEANING' && handleTableFinishCleaning(t.id)}
                    className={`py-2 border rounded-xl text-center text-3xs font-extrabold cursor-pointer transition-all hover:scale-105 ${colors[t.status]}`}
                    title={t.status === 'CLEANING' ? "Click to finish cleaning and make available" : t.status}
                  >
                    <div>{t.tableNumber}</div>
                    <div className="text-[8px] font-bold text-slate-400">{t.status === 'CLEANING' ? 'CLEAN ✓' : t.status.substring(0,3)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Audit Logs list */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Real-time audit log flow</label>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {logs.map(log => (
                <div key={log.id} className="p-2 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-xl text-[10px] space-y-1">
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-600 dark:text-slate-200">{log.action}</span>
                    <span className="text-slate-400 font-mono text-[9px]">{log.timestamp.split('T')[1].substring(0,8)}</span>
                  </div>
                  <p className="text-slate-500 text-3xs leading-normal">{log.details}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Simulator;
