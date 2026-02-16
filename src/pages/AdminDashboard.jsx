import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Briefcase,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Eye,
  Download,
  Wrench,
} from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import EmployeeManagement from '../components/EmployeeManagement';
import ServiceManagement from '../components/ServiceManagement';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { useActivity } from '../context/ActivityContext';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { orders } = useOrder();
  const { loginLogs, activityLogs } = useActivity();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Mock data
  const stats = {
    totalUsers: 1245,
    totalBookings: orders?.length || 3847,
    totalRevenue: '₹24,53,750',
    activeEmployees: 45,
    completedToday: 128,
    pendingApprovals: 8,
  };

  const recentBookings = orders?.slice(0, 5) || [
    {
      id: 'ORD-1',
      customer: 'Rajesh Kumar',
      vehicle: 'BMW X5',
      service: 'Premium Wash',
      amount: '₹999',
      status: 'completed',
      date: '2024-01-24',
    },
    {
      id: 'ORD-2',
      customer: 'Priya Singh',
      vehicle: 'Honda City',
      service: 'Basic Wash',
      amount: '₹399',
      status: 'in-progress',
      date: '2024-01-24',
    },
  ];

  const employees = [
    { id: 1, name: 'Ravi Kumar', area: 'Kochi', services: 245, rating: 4.8 },
    { id: 2, name: 'Suresh Singh', area: 'Ernakulam', services: 198, rating: 4.6 },
    { id: 3, name: 'Vikram Nair', area: 'Kalkaji', services: 187, rating: 4.7 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Welcome, {user?.name}
                </p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <LogOut size={20} />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Total Users
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.totalUsers}
                </p>
              </div>
              <Users className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Total Bookings
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.totalBookings}
                </p>
              </div>
              <Briefcase className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Total Revenue
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.totalRevenue}
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-purple-600 dark:text-purple-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Active Employees
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.activeEmployees}
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Completed Today
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.completedToday}
                </p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Pending Approvals
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.pendingApprovals}
                </p>
              </div>
              <AlertCircle className="w-12 h-12 text-orange-600 dark:text-orange-400" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'bookings'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('employees')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'employees'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Employees
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'activity'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Activity & Logs
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'services'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <Wrench className="h-4 w-4" />
            Services
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'settings'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Recent Bookings
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-3 font-semibold">Customer</th>
                      <th className="text-left py-2 px-3 font-semibold">Vehicle</th>
                      <th className="text-left py-2 px-3 font-semibold">Service</th>
                      <th className="text-left py-2 px-3 font-semibold">Amount</th>
                      <th className="text-left py-2 px-3 font-semibold">Status</th>
                      <th className="text-left py-2 px-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(booking => (
                      <tr
                        key={booking.id}
                        className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <td className="py-3 px-3">{booking.customer}</td>
                        <td className="py-3 px-3">{booking.vehicle}</td>
                        <td className="py-3 px-3">{booking.service}</td>
                        <td className="py-3 px-3 font-semibold">{booking.amount}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'completed'
                                ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                                : 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">{booking.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'bookings' && (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                All Orders
              </h2>
              <Button size="sm" className="flex items-center gap-2">
                <Download size={16} />
                Export
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold">Order ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings?.length > 0 ? (
                    recentBookings.map(booking => (
                      <tr key={booking.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-semibold">{booking.id}</td>
                        <td className="py-3 px-4">{booking.customer}</td>
                        <td className="py-3 px-4">{booking.amount}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'completed'
                              ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200'
                              : 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{booking.date}</td>
                        <td className="py-3 px-4">
                          <Button size="sm" variant="outline">View</Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-8 text-center text-gray-500">No orders yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Login Logs
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold">User</th>
                      <th className="text-left py-3 px-4 font-semibold">Role</th>
                      <th className="text-left py-3 px-4 font-semibold">Login Time</th>
                      <th className="text-left py-3 px-4 font-semibold">Device</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loginLogs?.slice(0, 10).map(log => (
                      <tr key={log.id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-3 px-4">{log.user}</td>
                        <td className="py-3 px-4 capitalize">{log.role}</td>
                        <td className="py-3 px-4">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="py-3 px-4">{log.device || 'Web'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Activity Logs
              </h2>
              <div className="space-y-3">
                {activityLogs?.slice(0, 10).map(log => (
                  <div key={log.id} className="flex items-start gap-4 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">{log.action}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{log.details}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'employees' && (
          <EmployeeManagement />
        )}

        {activeTab === 'services' && (
          <ServiceManagement />
        )}

        {activeTab === 'settings' && (
          <Card>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Admin Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Manage Users
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Add, edit, or remove user accounts
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Manage
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    System Settings
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Configure system parameters and pricing
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Configure
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Reports
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    View analytics and generate reports
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
