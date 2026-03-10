import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNavigation from '../components/layout/BottomNavigation';
import ProtectedRoute from './ProtectedRoute';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import VehicleCategories from '../pages/VehicleCategories';
import VehicleBrands from '../pages/VehicleBrands';
import VehicleModels from '../pages/VehicleModels';
import VehicleDetail from '../pages/VehicleDetail';
import ServiceSelection from '../pages/ServiceSelection';
import Shop from '../pages/Shop';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import AdminDashboard from '../pages/AdminDashboard';
import EmployeeDashboard from '../pages/EmployeeDashboard';
import NotFound from '../pages/NotFound';

const AppRouter = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pb-16 md:pb-0">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Vehicle Selection Routes */}
            <Route path="/vehicles" element={<VehicleCategories />} />
            <Route path="/vehicles/:category" element={<VehicleBrands />} />
            <Route path="/vehicles/:category/:brand" element={<VehicleModels />} />
            <Route path="/vehicles/:category/:brand/:id" element={<VehicleDetail />} />
            <Route path="/service-selection" element={<ServiceSelection />} />

            {/* Shop Routes */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />

            {/* Protected Routes - Customer */}
            <Route
              path="/dashboard"
              element={<ProtectedRoute requiredRole="customer"><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/profile"
              element={<ProtectedRoute requiredRole="customer"><Profile /></ProtectedRoute>}
            />

            {/* Protected Routes - Admin */}
            <Route
              path="/admin"
              element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>}
            />

            {/* Protected Routes - Employee */}
            <Route
              path="/employee"
              element={<ProtectedRoute requiredRole="employee"><EmployeeDashboard /></ProtectedRoute>}
            />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BottomNavigation />
      </div>
    </Router>
  );
};

export default AppRouter;