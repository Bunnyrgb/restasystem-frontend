import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { 
  Coffee, Plus, Edit2, Trash2, Tag, Check, X, AlertCircle 
} from 'lucide-react';
import { toast } from 'react-toastify';

const ManageMenu = () => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Category form state
  const [newCat, setNewCat] = useState({ name: '', description: '' });
  
  // Menu Item edit mode
  const [editingItem, setEditingItem] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchMenuData();
  }, []);

  const fetchMenuData = async () => {
    setLoading(true);
    try {
      const catRes = await api.get('/menu/public/categories');
      setCategories(catRes.data);
      const itemRes = await api.get('/menu/public/items');
      setItems(itemRes.data);
    } catch (e) {
      toast.error("Failed to load menu details");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCat.name.trim()) return;
    try {
      await api.post('/admin/categories', newCat);
      toast.success(`Category "${newCat.name}" created`);
      setNewCat({ name: '', description: '' });
      fetchMenuData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create category");
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Are you sure? This will delete the category!")) return;
    try {
      await api.delete(`/admin/categories/${id}`);
      toast.success("Category deleted");
      fetchMenuData();
    } catch (e) {
      toast.error("Failed to delete category");
    }
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setValue('name', item.name);
    setValue('description', item.description);
    setValue('price', item.price);
    setValue('imageUrl', item.imageUrl);
    setValue('categoryId', item.categoryId);
    setValue('preparationTime', item.preparationTime);
    setValue('isAvailable', item.isAvailable);
    setFormOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    reset({
      name: '',
      description: '',
      price: '',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', // Premium culinary placeholder
      categoryId: categories[0]?.id || '',
      preparationTime: 15,
      isAvailable: true
    });
    setFormOpen(true);
  };

  const onSubmitItem = async (data) => {
    const payload = {
      ...data,
      price: Number(data.price),
      categoryId: Number(data.categoryId),
      preparationTime: Number(data.preparationTime),
      isAvailable: data.isAvailable === undefined ? true : Boolean(data.isAvailable)
    };

    try {
      if (editingItem) {
        await api.put(`/admin/menu-items/${editingItem.id}`, payload);
        toast.success("Menu item updated successfully");
      } else {
        await api.post('/admin/menu-items', payload);
        toast.success("Menu item added successfully");
      }
      setFormOpen(false);
      fetchMenuData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save menu item");
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;
    try {
      await api.delete(`/admin/menu-items/${id}`);
      toast.success("Menu item deleted");
      fetchMenuData();
    } catch (e) {
      toast.error("Failed to delete menu item");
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
      
      {/* Menu Categories Control Panel (1/3 width) */}
      <div className="glass-card p-6 space-y-6">
        <h3 className="font-bold flex items-center gap-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-3 text-sm">
          <Tag className="h-5 w-5 text-amber-500" /> Menu Categories
        </h3>

        {/* Create Category Form */}
        <form onSubmit={handleCreateCategory} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Category Name</label>
            <input
              type="text"
              placeholder="e.g. Appetizers, Mains"
              className="glass-input w-full py-1.5 text-2xs"
              value={newCat.name}
              onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase">Description</label>
            <input
              type="text"
              placeholder="Brief summary"
              className="glass-input w-full py-1.5 text-2xs"
              value={newCat.description}
              onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary w-full py-2 text-2xs font-semibold flex items-center justify-center gap-1">
            <Plus className="h-4 w-4" /> Add Category
          </button>
        </form>

        {/* Categories List */}
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {categories.map(cat => (
            <div key={cat.id} className="p-3 bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 rounded-xl flex items-center justify-between text-2xs">
              <div>
                <div className="font-bold text-slate-700 dark:text-slate-200">{cat.name}</div>
                <div className="text-slate-400 text-3xs mt-0.5">{cat.description}</div>
              </div>
              <button
                onClick={() => handleDeleteCategory(cat.id)}
                className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items Table (2/3 width) */}
      <div className="lg:col-span-2 glass-card p-6 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <h3 className="font-bold flex items-center gap-2 text-sm">
            <Coffee className="h-5 w-5 text-amber-500" /> Menu Catalog Items
          </h3>
          <button onClick={handleOpenAdd} className="btn-primary py-1.5 px-3.5 text-2xs flex items-center gap-1 font-semibold">
            <Plus className="h-4 w-4" /> Add Dish
          </button>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-2xs">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-800/40 text-slate-400 font-semibold uppercase">
                <th className="py-2.5">Dish</th>
                <th className="py-2.5">Category</th>
                <th className="py-2.5 text-right">Price</th>
                <th className="py-2.5 text-center">Status</th>
                <th className="py-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-200">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                  <td className="py-3 flex items-center gap-3">
                    <img src={item.imageUrl} alt={item.name} className="h-10 w-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800" />
                    <div>
                      <div className="font-bold">{item.name}</div>
                      <div className="text-[10px] text-slate-400 font-semibold">{item.preparationTime} mins</div>
                    </div>
                  </td>
                  <td className="py-3">{item.categoryName}</td>
                  <td className="py-3 text-right font-bold text-amber-500">₹{item.price}</td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      item.isAvailable ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {item.isAvailable ? 'Available' : 'Sold Out'}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <div className="flex gap-2 justify-center">
                      <button onClick={() => handleOpenEdit(item)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-amber-500 rounded-lg cursor-pointer"><Edit2 className="h-4 w-4" /></button>
                      <button onClick={() => handleDeleteItem(item.id)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-lg cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md space-y-6 relative shadow-2xl">
            <button
              onClick={() => setFormOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>

            <h3 className="font-bold text-base">{editingItem ? 'Edit Culinary Dish' : 'Add New Culinary Dish'}</h3>

            <form onSubmit={handleSubmit(onSubmitItem)} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Dish Name</label>
                <input type="text" className="glass-input w-full py-2 text-xs" {...register('name', { required: 'Name is required' })} />
                {errors.name && <span className="text-red-500 text-3xs block">{errors.name.message}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Description</label>
                <textarea rows={2} className="glass-input w-full py-2 text-xs" {...register('description')}></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Price (₹)</label>
                  <input type="number" step="0.01" className="glass-input w-full py-2 text-xs" {...register('price', { required: 'Price is required' })} />
                  {errors.price && <span className="text-red-500 text-3xs block">{errors.price.message}</span>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Category</label>
                  <select className="glass-input w-full py-2 text-xs appearance-none" {...register('categoryId', { required: true })}>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Prep Time (mins)</label>
                  <input type="number" className="glass-input w-full py-2 text-xs" {...register('preparationTime', { required: true })} />
                </div>

                <div className="space-y-1 flex flex-col justify-end">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Availability</label>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="avail-check" className="h-4 w-4 rounded border-slate-300 dark:border-slate-800 text-amber-500 focus:ring-amber-500/50" {...register('isAvailable')} />
                    <label htmlFor="avail-check" className="text-2xs font-semibold text-slate-500 cursor-pointer">In Stock</label>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Image URL</label>
                <input type="text" className="glass-input w-full py-2 text-xs" {...register('imageUrl')} />
              </div>

              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-1 font-semibold text-xs mt-2">
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageMenu;
