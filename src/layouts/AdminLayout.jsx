import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Utensils, LayoutDashboard, Coffee, Grid, Users, 
  Settings, LogOut, Sun, Moon, Menu as MenuIcon, X, Tag, FileText 
} from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = [
    { name: 'Analytics Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Menu', href: '/admin/menu', icon: Coffee },
    { name: 'Manage Tables', href: '/admin/tables', icon: Grid },
    { name: 'Manage Staff', href: '/admin/staff', icon: Users },
    { name: 'Manage Coupons', href: '/admin/coupons', icon: Tag },
    { name: 'Audit Logs', href: '/admin/audit', icon: FileText },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white/70 dark:bg-slate-900/60 border-r border-slate-200/50 dark:border-slate-800/40 backdrop-blur-md">
        <div className="p-6 border-b border-slate-200/40 dark:border-slate-800/30">
          <Link to="/" className="flex items-center gap-2">
            <span className="p-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl text-white">
              <Utensils className="h-6 w-6" />
            </span>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-600">DineFlow Admin</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <div className="px-4 mb-4 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            SuperAdmin Control
          </div>
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10' 
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50'
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200/40 dark:border-slate-800/30">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-300 dark:hover:bg-red-950/20 dark:hover:text-red-400 rounded-xl font-medium transition-all duration-200 cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Top Header */}
        <header className="glass-nav sticky top-0 z-40 flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight">
              Control Panel: {user?.firstName || 'Admin'} ({user?.email})
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
            </button>

            {/* Profile Avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200/50 dark:border-slate-800/50">
              <img
                src={user?.profileImage || "https://api.dicebear.com/7.x/adventurer/svg?seed=admin"}
                alt="Profile"
                className="h-9 w-9 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
              />
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto animate-fade-in-up">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-slate-950/40 backdrop-blur-sm">
          <div className="w-64 bg-white dark:bg-slate-900 h-full flex flex-col p-6 shadow-2xl relative animate-in slide-in-from-left duration-250">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <Link to="/" className="flex items-center gap-2 mb-8" onClick={() => setMobileMenuOpen(false)}>
              <span className="p-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl text-white">
                <Utensils className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">DineFlow Admin</span>
            </Link>

            <nav className="flex-1 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10' 
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-4">
              <button
                onClick={logout}
                className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-300 dark:hover:bg-red-950/20 dark:hover:text-red-400 rounded-xl font-medium transition-all duration-200 cursor-pointer"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
