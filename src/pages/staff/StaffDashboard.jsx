import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
  Calendar, Check, X, UserCheck, Play, CheckCircle, 
  Grid, ClipboardList, Info, Users, Clock, Loader 
} from 'lucide-react';
import { toast } from 'react-toastify';

const StaffDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reservations, setReservations] = useState([]);
  const [availableTables, setAvailableTables] = useState([]);
  const [selectedResId, setSelectedResId] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/staff/dashboard');
      setData(res.data);
      
      const resList = await api.get('/staff/reservations');
      setReservations(resList.data);

      const tableRes = await api.get('/customer/tables/available?capacity=1');
      setAvailableTables(tableRes.data);
    } catch (e) {
      toast.error("Failed to load staff workstation details");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.patch(`/staff/reservations/${id}/status?status=${status}`);
      toast.success(`Reservation status updated to: ${status}`);
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update reservation status");
    }
  };

  const handleAssignTable = async (resId, tableId) => {
    if (!tableId) return;
    try {
      await api.patch(`/staff/reservations/${resId}/assign-table?tableId=${tableId}`);
      toast.success("Table assigned successfully");
      setSelectedResId(null);
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to assign table");
    }
  };

  const handleToggleTableStatus = async (tableId, currentStatus) => {
    let nextStatus = 'AVAILABLE';
    if (currentStatus === 'AVAILABLE') nextStatus = 'OCCUPIED';
    else if (currentStatus === 'OCCUPIED') nextStatus = 'CLEANING';
    else if (currentStatus === 'CLEANING') nextStatus = 'AVAILABLE';
    else nextStatus = 'AVAILABLE';

    try {
      await api.patch(`/staff/tables/${tableId}/status?status=${nextStatus}`);
      toast.success(`Table status changed to: ${nextStatus}`);
      fetchDashboardData();
    } catch (err) {
      toast.error("Failed to update table occupancy status");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  // Filter reservations scheduled for today
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysBookings = reservations.filter(res => res.reservationDate === todayStr);

  return (
    <div className="space-y-8">
      
      {/* Metrics Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Today's Bookings", val: data?.todaysReservationsCount || 0, color: 'text-amber-500 bg-amber-500/10' },
          { label: 'Available Tables', val: data?.availableTablesCount || 0, color: 'text-emerald-500 bg-emerald-500/10' },
          { label: 'Active Kitchen Orders', val: data?.activeOrdersCount || 0, color: 'text-orange-500 bg-orange-500/10' },
          { label: 'Pending Kitchen Orders', val: data?.pendingOrdersCount || 0, color: 'text-rose-500 bg-rose-500/10' },
        ].map((widget, i) => (
          <div key={i} className="glass-card p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">{widget.label}</span>
              <span className="text-2xl font-black">{widget.val}</span>
            </div>
            <div className={`p-3.5 rounded-xl ${widget.color}`}>
              <ClipboardList className="h-6 w-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Grid of Tables and Today's bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Table Occupancy Grid (2/3 width) */}
        <div className="lg:col-span-2 glass-card p-6 space-y-4">
          <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
            <Grid className="h-5 w-5 text-amber-500" /> Restaurant Seating Layout Grid
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {data?.tableGrid?.map(table => {
              const statusColors = {
                AVAILABLE: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400',
                RESERVED: 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400',
                OCCUPIED: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-600 dark:text-indigo-400',
                CLEANING: 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400',
              };

              return (
                <div
                  key={table.id}
                  onClick={() => handleToggleTableStatus(table.id, table.status)}
                  className={`p-4 border rounded-2xl flex flex-col justify-between items-center text-center cursor-pointer transition-all hover:scale-[1.03] hover:shadow-md ${
                    statusColors[table.status]
                  }`}
                >
                  <div className="font-extrabold text-sm">{table.tableNumber}</div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase mt-1">{table.location}</div>
                  <div className="flex items-center gap-1 text-2xs mt-3 font-bold">
                    <Users className="h-3.5 w-3.5" /> Cap: {table.capacity}
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-wider mt-3 px-2 py-0.5 rounded bg-white/40 dark:bg-black/20">
                    {table.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Reservations list (1/3 width) */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
            <Calendar className="h-5 w-5 text-amber-500" /> Today's Reservation List
          </h3>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {todaysBookings.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs">
                No reservations scheduled for today.
              </div>
            ) : (
              todaysBookings.map(res => (
                <div key={res.id} className="p-4 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-xs">{res.customerName}</div>
                      <div className="text-slate-400 text-3xs flex items-center gap-1 mt-0.5 font-semibold">
                        <Clock className="h-3 w-3" /> Time: {res.reservationTime.substring(0,5)} | Guests: {res.guestCount}
                      </div>
                    </div>
                    <span className="text-[9px] font-bold uppercase px-2 py-0.25 rounded bg-slate-200 dark:bg-slate-800 text-slate-500">
                      {res.status}
                    </span>
                  </div>

                  {res.notes && (
                    <div className="text-3xs text-slate-500 bg-white/40 dark:bg-black/10 p-2 rounded-lg leading-normal">
                      Note: {res.notes}
                    </div>
                  )}

                  {/* Actions depending on status */}
                  <div className="pt-2 border-t border-slate-200/40 dark:border-slate-800/30 flex flex-wrap gap-2 justify-end text-3xs">
                    {res.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(res.id, 'CONFIRMED')}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 cursor-pointer"
                        >
                          <Check className="h-3 w-3" /> Confirm
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(res.id, 'REJECTED')}
                          className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 cursor-pointer"
                        >
                          <X className="h-3 w-3" /> Reject
                        </button>
                      </>
                    )}

                    {res.status === 'CONFIRMED' && (
                      <>
                        {!res.tableId ? (
                          selectedResId === res.id ? (
                            <select
                              className="glass-input text-3xs py-1 px-2 border-amber-500 w-full"
                              onChange={(e) => handleAssignTable(res.id, e.target.value)}
                              defaultValue=""
                            >
                              <option value="" disabled>Choose Table</option>
                              {availableTables.map(t => (
                                <option key={t.id} value={t.id}>{t.tableNumber} (Cap: {t.capacity})</option>
                              ))}
                            </select>
                          ) : (
                            <button
                              onClick={() => setSelectedResId(res.id)}
                              className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 cursor-pointer"
                            >
                              Assign Table
                            </button>
                          )
                        ) : (
                          <button
                            onClick={() => handleUpdateStatus(res.id, 'CHECKED_IN')}
                            className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 cursor-pointer"
                          >
                            <UserCheck className="h-3 w-3" /> Check In
                          </button>
                        )}
                      </>
                    )}

                    {res.status === 'CHECKED_IN' && (
                      <button
                        onClick={() => handleUpdateStatus(res.id, 'COMPLETED')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 cursor-pointer"
                      >
                        <CheckCircle className="h-3 w-3" /> Complete
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default StaffDashboard;
