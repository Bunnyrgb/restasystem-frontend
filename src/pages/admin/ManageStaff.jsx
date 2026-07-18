import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { 
  Users, Plus, Trash2, Shield, Mail, Phone, X, Award, Key 
} from 'lucide-react';
import { toast } from 'react-toastify';

const ManageStaff = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (e) {
      toast.error("Failed to load user profiles list");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      // Endpoint is /api/auth/register, but we supply role STAFF or ADMIN
      await api.post('/auth/register', {
        ...data,
        role: data.role.toUpperCase()
      });
      toast.success(`Registered new ${data.role} profile: ${data.firstName}`);
      setFormOpen(false);
      reset();
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to register staff account");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  // Filter only employee users (Chiefs and Managers)
  const staffMembers = users.filter(u => u.role === 'CHIEF' || u.role === 'MANAGER');

  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Users className="h-5.5 w-5.5 text-amber-500" /> Restaurant Staff & Roles
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs">Create employee profiles and assign administrative security permissions.</p>
        </div>
        <button onClick={() => setFormOpen(true)} className="btn-primary py-2 px-4 text-xs flex items-center gap-1 font-semibold">
          <Plus className="h-4 w-4" /> Add Staff Member
        </button>
      </div>

      {/* Staff List Table */}
      <div className="glass-card p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse text-2xs">
          <thead>
            <tr className="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 font-semibold uppercase">
              <th className="py-2.5">Emp ID</th>
              <th className="py-2.5">Name</th>
              <th className="py-2.5">Email</th>
              <th className="py-2.5">Phone</th>
              <th className="py-2.5">Security Level</th>
              <th className="py-2.5">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-200">
            {staffMembers.map(staff => (
              <tr key={staff.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                <td className="py-3 font-mono font-bold text-amber-500">{staff.employeeId}</td>
                <td className="py-3 flex items-center gap-3">
                  <img src={staff.profileImage} alt={staff.firstName} className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950" />
                  <span className="font-semibold">{staff.firstName} {staff.lastName}</span>
                </td>
                <td className="py-3">{staff.email}</td>
                <td className="py-3">{staff.phone || 'N/A'}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    staff.role === 'MANAGER' ? 'bg-rose-500/10 text-rose-500' : 'bg-indigo-500/10 text-indigo-500'
                  }`}>
                    {staff.role}
                  </span>
                </td>
                <td className="py-3 text-slate-400 font-mono">{staff.createdAt?.substring(0,10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Staff Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md space-y-6 relative shadow-2xl">
            <button
              onClick={() => setFormOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>

            <h3 className="font-bold text-sm">Add New Staff Member</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">First Name</label>
                  <input type="text" className="glass-input w-full py-2 text-xs" {...register('firstName', { required: 'Required' })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Last Name</label>
                  <input type="text" className="glass-input w-full py-2 text-xs" {...register('lastName', { required: 'Required' })} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email</label>
                  <input type="email" className="glass-input w-full py-2 text-xs" {...register('email', { required: 'Required' })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Phone</label>
                  <input type="text" className="glass-input w-full py-2 text-xs" {...register('phone')} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Employee ID</label>
                  <input type="text" placeholder="e.g. EMP100" className="glass-input w-full py-2 text-xs" {...register('employeeId', { required: 'Required' })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Work Role</label>
                  <select className="glass-input w-full py-2 text-xs appearance-none" {...register('role', { required: true })}>
                    <option value="CHIEF">Kitchen/Floor Chief</option>
                    <option value="MANAGER">Manager</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Initial Password</label>
                <input type="password" placeholder="••••••••" className="glass-input w-full py-2 text-xs" {...register('password', { required: 'Required', minLength: 6 })} />
              </div>

              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-1 font-semibold text-xs mt-2">
                Register Employee Profile
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageStaff;
