import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { 
  Grid, Plus, Edit2, Trash2, Check, X, Users, MapPin 
} from 'lucide-react';
import { toast } from 'react-toastify';

const ManageTables = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTable, setEditingTable] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/tables');
      setTables(res.data);
    } catch (e) {
      toast.error("Failed to load restaurant tables list");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenEdit = (table) => {
    setEditingTable(table);
    setValue('tableNumber', table.tableNumber);
    setValue('capacity', table.capacity);
    setValue('location', table.location);
    setValue('status', table.status);
    setFormOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingTable(null);
    reset({
      tableNumber: '',
      capacity: 4,
      location: 'INDOOR',
      status: 'AVAILABLE'
    });
    setFormOpen(true);
  };

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      capacity: Number(data.capacity)
    };

    try {
      if (editingTable) {
        await api.put(`/admin/tables/${editingTable.id}`, payload);
        toast.success("Table details updated successfully");
      } else {
        await api.post('/admin/tables', payload);
        toast.success("Table registered successfully");
      }
      setFormOpen(false);
      fetchTables();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save table");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this table?")) return;
    try {
      await api.delete(`/admin/tables/${id}`);
      toast.success("Table deleted successfully");
      fetchTables();
    } catch (e) {
      toast.error("Failed to delete table");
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
      
      <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Grid className="h-5.5 w-5.5 text-amber-500" /> Restaurant Tables & Layout
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Configure capacity and locations (Indoor, Outdoor, Rooftop, Bar).</p>
        </div>
        <button onClick={handleOpenAdd} className="btn-primary py-2 px-4 text-xs flex items-center gap-1 font-semibold">
          <Plus className="h-4 w-4" /> Add Table
        </button>
      </div>

      {/* Tables Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tables.map(table => {
          const statusColors = {
            AVAILABLE: 'border-emerald-500/35 text-emerald-600 bg-emerald-500/5 dark:text-emerald-400',
            RESERVED: 'border-amber-500/35 text-amber-600 bg-amber-500/5 dark:text-amber-400',
            OCCUPIED: 'border-indigo-500/35 text-indigo-600 bg-indigo-500/5 dark:text-indigo-400',
            CLEANING: 'border-rose-500/35 text-rose-600 bg-rose-500/5 dark:text-rose-400',
          };

          return (
            <div key={table.id} className={`glass-card p-5 border flex flex-col justify-between h-44 ${statusColors[table.status]}`}>
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-extrabold text-base">{table.tableNumber}</div>
                  <div className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {table.location}
                  </div>
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  {table.status}
                </span>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-200/40 dark:border-slate-800/30 text-xs">
                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-semibold">
                  <Users className="h-4 w-4" /> Cap: {table.capacity}
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleOpenEdit(table)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-amber-500 rounded-lg cursor-pointer"><Edit2 className="h-4.5 w-4.5" /></button>
                  <button onClick={() => handleDelete(table.id)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-lg cursor-pointer"><Trash2 className="h-4.5 w-4.5" /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table Detail Form Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-sm space-y-6 relative shadow-2xl">
            <button
              onClick={() => setFormOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>

            <h3 className="font-bold text-sm">{editingTable ? 'Modify Table Setup' : 'Register New Table'}</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Table Identifier</label>
                <input type="text" placeholder="e.g. T-01, T-02" className="glass-input w-full py-2 text-xs" {...register('tableNumber', { required: 'Table Number is required' })} />
                {errors.tableNumber && <span className="text-red-500 text-3xs block">{errors.tableNumber.message}</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Capacity (Guests)</label>
                  <input type="number" className="glass-input w-full py-2 text-xs" {...register('capacity', { required: 'Capacity is required', min: 1 })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Seating Zone</label>
                  <select className="glass-input w-full py-2 text-xs appearance-none" {...register('location', { required: true })}>
                    <option value="INDOOR">Indoor Section</option>
                    <option value="OUTDOOR">Outdoor Patio</option>
                    <option value="ROOFTOP">Rooftop View</option>
                    <option value="BAR">Bar Lounge</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Status</label>
                <select className="glass-input w-full py-2 text-xs appearance-none" {...register('status', { required: true })}>
                  <option value="AVAILABLE">Available</option>
                  <option value="RESERVED">Reserved</option>
                  <option value="OCCUPIED">Occupied</option>
                  <option value="CLEANING">Cleaning</option>
                </select>
              </div>

              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-1 font-semibold text-xs mt-2">
                Save Table Configuration
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageTables;
