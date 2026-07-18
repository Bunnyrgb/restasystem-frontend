import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import CustomerLayout from '../layouts/CustomerLayout';
import StaffLayout from '../layouts/StaffLayout';
import AdminLayout from '../layouts/AdminLayout';
import PublicLayout from '../layouts/PublicLayout';

// Public Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import Simulator from '../pages/Simulator';


// Customer Pages
import CustomerDashboard from '../pages/customer/CustomerDashboard';
import BrowseMenu from '../pages/customer/BrowseMenu';
import ReserveTable from '../pages/customer/ReserveTable';
import Checkout from '../pages/customer/Checkout';
import OrderDetails from '../pages/customer/OrderDetails';
import CustomerProfile from '../pages/customer/CustomerProfile';

// Staff Pages
import StaffDashboard from '../pages/staff/StaffDashboard';
import KitchenQueue from '../pages/staff/KitchenQueue';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageMenu from '../pages/admin/ManageMenu';
import ManageTables from '../pages/admin/ManageTables';
import ManageStaff from '../pages/admin/ManageStaff';
import AuditLogs from '../pages/admin/AuditLogs';
import CouponManagement from '../pages/admin/CouponManagement';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their respective dashboards based on role if unauthorized
    if (user.role === 'MANAGER') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'CHIEF') return <Navigate to="/staff/dashboard" replace />;
    return <Navigate to="/customer/dashboard" replace />;
  }

  return children;
};

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/simulator" element={<Simulator />} />
      </Route>


      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['CUSTOMER', 'MANAGER']}>
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="menu" element={<BrowseMenu />} />
        <Route path="reserve" element={<ReserveTable />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders/:id" element={<OrderDetails />} />
        <Route path="profile" element={<CustomerProfile />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Staff Routes */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute allowedRoles={['CHIEF', 'MANAGER']}>
            <StaffLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="kitchen" element={<KitchenQueue />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['MANAGER']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="menu" element={<ManageMenu />} />
        <Route path="tables" element={<ManageTables />} />
        <Route path="staff" element={<ManageStaff />} />
        <Route path="audit" element={<AuditLogs />} />
        <Route path="coupons" element={<CouponManagement />} />
        <Route path="" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
