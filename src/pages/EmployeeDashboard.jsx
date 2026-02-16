import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  MapPin,
  DollarSign,
  Star,
  LogOut,
  Check,
  AlertCircle,
  Briefcase,
  TrendingUp,
  Phone,
  Camera,
  MessageCircle,
} from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import EmployeeWorkStatus from '../components/EmployeeWorkStatus';
import { useAuth } from '../context/AuthContext';
import { useActivity } from '../context/ActivityContext';

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addLoginLog } = useActivity();
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Mock data
  const stats = {
    todayEarnings: '₹3,200',
    totalEarnings: '₹52,450',
    completedServices: 245,
    rating: 4.8,
  };

  const pendingBookings = [
    {
      id: 'JOB-001',
      customer: 'Rajesh Kumar',
      customerName: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      customerPhone: '+91 98765 43210',
      vehicle: 'BMW X5',
      vehicleType: 'Car',
      vehicleModel: 'BMW X5',
      service: 'Premium Wash',
      serviceName: 'Premium Wash',
      location: 'Marine Drive, Kochi',
      address: 'Marine Drive, Kochi',
      time: '10:00 AM',
      amount: '₹999',
      status: 'pending',
    },
    {
      id: 'JOB-002',
      customer: 'Priya Singh',
      customerName: 'Priya Singh',
      phone: '+91 97654 32109',
      customerPhone: '+91 97654 32109',
      vehicle: 'Honda City',
      vehicleType: 'Car',
      vehicleModel: 'Honda City',
      service: 'Basic Wash',
      serviceName: 'Basic Wash',
      location: 'Infopark, Kochi',
      address: 'Infopark, Kochi',
      time: '2:00 PM',
      amount: '₹399',
      status: 'pending',
    },
  ];

  const completedBookings = [
    {
      id: 'JOB-003',
      customer: 'Amit Patel',
      customerName: 'Amit Patel',
      vehicle: 'Royal Enfield',
      vehicleType: 'Bike',
      vehicleModel: 'Royal Enfield',
      service: 'Bike Wash',
      serviceName: 'Bike Wash',
      amount: '₹249',
      completedAt: '9:30 AM',
      rating: 5,
      workStatus: 'completed',
    },
    {
      id: 'JOB-004',
      customer: 'Neha Sharma',
      customerName: 'Neha Sharma',
      vehicle: 'Maruti Swift',
      vehicleType: 'Car',
      vehicleModel: 'Maruti Swift',
      service: 'Standard Wash',
      serviceName: 'Standard Wash',
      amount: '₹599',
      completedAt: '8:15 AM',
      rating: 4.5,
      workStatus: 'completed',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                E
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Employee Dashboard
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Today's Earnings
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.todayEarnings}
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Total Earnings
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.totalEarnings}
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Services Completed
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {stats.completedServices}
                </p>
              </div>
              <Briefcase className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                  Your Rating
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  ⭐ {stats.rating}
                </p>
              </div>
              <Star className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'pending'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Pending Jobs
          </button>
          <button
            onClick={() => setActiveTab('update-status')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'update-status'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Update Work Status
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'completed'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Completed Today
          </button>
          <button
            onClick={() => setActiveTab('earnings')}
            className={`px-4 py-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'earnings'
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            Earnings
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'update-status' && selectedOrder ? (
          <div className="space-y-6">
            <Button 
              variant="outline" 
              onClick={() => setSelectedOrder(null)}
              className="mb-4"
            >
              ← Back to Jobs
            </Button>
            <EmployeeWorkStatus
              order={selectedOrder}
              onStatusChange={(update) => {
                console.log('Work status updated:', update);
                setSelectedOrder(null);
              }}
              onPhotoUpload={(update) => {
                console.log('Photos uploaded:', update);
              }}
            />
          </div>
        ) : activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingBookings.length > 0 ? (
              pendingBookings.map(booking => (
                <Card key={booking.id} className="border-l-4 border-l-blue-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {booking.customer}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {booking.vehicle} • {booking.service}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.location}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.phone}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4 flex flex-col gap-2">
                      <p className="text-2xl font-bold text-primary-600">
                        {booking.amount}
                      </p>
                      <Button 
                        size="sm" 
                        className="flex items-center gap-2"
                        onClick={() => setSelectedOrder(booking)}
                      >
                        <Check size={16} />
                        Start Job
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="flex items-center gap-2 bg-green-50 hover:bg-green-100 dark:bg-green-900/20"
                        onClick={() => {
                          const message = `Hi ${booking.customer}, I'm starting your ${booking.service} now. I'll complete it by ${booking.time}.`;
                          window.open(`https://wa.me/${booking.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
                        }}
                      >
                        <MessageCircle size={16} />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-400">
                  No pending jobs right now
                </p>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="space-y-4">
            {completedBookings.map(booking => (
              <Card key={booking.id} className="border-l-4 border-l-green-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {booking.customer}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {booking.vehicle} • {booking.service}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Completed at {booking.completedAt}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={
                              i < Math.floor(booking.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-green-600">
                      {booking.amount}
                    </p>
                    <span className="inline-block mt-2 px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 text-sm rounded-full">
                      Completed
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'earnings' && (
          <Card>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Earnings Summary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-gray-600 dark:text-gray-400 mb-2">This Week</p>
                <p className="text-3xl font-bold text-green-600">₹14,200</p>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-gray-600 dark:text-gray-400 mb-2">This Month</p>
                <p className="text-3xl font-bold text-blue-600">₹52,450</p>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Recent Transactions
              </h3>
              <div className="space-y-2">
                {completedBookings.map(booking => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                  >
                    <span className="text-gray-700 dark:text-gray-300">
                      {booking.customer} - {booking.service}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      +{booking.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
