import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';
import { 
  Utensils, Calendar, History, User, LogOut, Bell, 
  Sun, Moon, Menu as MenuIcon, X, Home, HelpCircle 
} from 'lucide-react';
import { toast } from 'react-toastify';

const CustomerLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchNotifications();
    // Poll for notifications every 30 seconds for live updates fallback
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/customer/notifications');
      setNotifications(res.data);
      const countRes = await api.get('/customer/notifications/unread-count');
      setUnreadCount(countRes.data);
    } catch (e) {
      // Ignore
    }
  };

  const markAllRead = async () => {
    try {
      await api.post('/customer/notifications/read-all');
      setUnreadCount(0);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      toast.success("All notifications marked as read");
    } catch (e) {
      // Ignore
    }
  };

  const markSingleRead = async (id) => {
    try {
      await api.post(`/customer/notifications/${id}/read`);
      setUnreadCount(prev => Math.max(0, prev - 1));
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (e) {
      // Ignore
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/customer/dashboard', icon: Home },
    { name: 'Browse Menu', href: '/customer/menu', icon: Utensils },
    { name: 'Book a Table', href: '/customer/reserve', icon: Calendar },
    { name: 'My Profile', href: '/customer/profile', icon: User },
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
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-600">DineFlow</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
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
            <h1 className="text-xl font-bold tracking-tight md:block hidden">
              Welcome, {user?.firstName || 'Guest'}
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

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors relative cursor-pointer"
              >
                <Bell className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-rose-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 glass-card p-4 z-50 max-h-[400px] overflow-y-auto">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/50 dark:border-slate-800/40">
                    <span className="font-semibold text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-amber-500 hover:text-amber-600 font-semibold cursor-pointer">
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="space-y-3">
                    {notifications.length === 0 ? (
                      <div className="text-center py-4 text-xs text-slate-400">No notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => markSingleRead(n.id)}
                          className={`p-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            n.isRead ? 'bg-transparent' : 'bg-slate-100/50 dark:bg-slate-800/30'
                          }`}
                        >
                          <div className="font-medium mb-0.5">{n.title}</div>
                          <div className="text-slate-500 dark:text-slate-400">{n.message}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200/50 dark:border-slate-800/50">
              <img
                src={user?.profileImage || "https://api.dicebear.com/7.x/adventurer/svg?seed=customer"}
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
              <span className="text-lg font-bold tracking-tight">DineFlow</span>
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

export default CustomerLayout;
