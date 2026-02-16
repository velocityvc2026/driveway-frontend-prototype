import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Award, Droplets, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data
  const stats = [
    { label: 'Total Bookings', value: 12, icon: TrendingUp, color: 'from-blue-500 to-blue-600' },
    { label: 'Money Saved', value: '₹4,500', icon: Award, color: 'from-green-500 to-green-600' },
    { label: 'Water Saved', value: '840L', icon: Droplets, color: 'from-cyan-500 to-cyan-600' },
    { label: 'Carbon Reduced', value: '15kg CO₂', icon: BarChart3, color: 'from-emerald-500 to-emerald-600' },
  ];

  const bookings = [
    {
      id: 1,
      vehicle: 'BMW X5',
      service: 'Premium Detail',
      date: '15 Jan 2024',
      time: '10:00 AM',
      status: 'completed',
      price: '₹999'
    },
    {
      id: 2,
      vehicle: 'Royal Enfield Classic 350',
      service: 'Standard Clean',
      date: '20 Jan 2024',
      time: '2:00 PM',
      status: 'scheduled',
      price: '₹299'
    }
  ];

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${stat.color}`}></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <Icon className="h-12 w-12 text-gray-200 dark:text-gray-700" />
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <Card className="lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link to="/vehicles">
                <Button className="w-full" variant="primary">
                  Book New Service
                </Button>
              </Link>
              <Button className="w-full" variant="secondary">
                Rebook Last Service
              </Button>
              <Button className="w-full" variant="outline">
                Emergency Wash
              </Button>
              <Button className="w-full" variant="ghost">
                Track Service
              </Button>
            </div>
          </Card>

          {/* Booking History */}
          <Card className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Recent Bookings
            </h3>

            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {booking.vehicle}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {booking.service} • {booking.date} at {booking.time}
                      </p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(booking.status)}`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary-600 mb-2">
                        {booking.price}
                      </p>
                      <Button variant="ghost" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  No bookings yet
                </p>
                <Link to="/vehicles">
                  <Button>Book Your First Service</Button>
                </Link>
              </div>
            )}
          </Card>
        </div>

        {/* Loyalty Program */}
        <Card className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Loyalty Program
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Earn points on every booking and redeem them for exclusive rewards and discounts!
              </p>
              <Button>Redeem Rewards</Button>
            </div>
            <div>
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Current Points: <span className="text-2xl text-primary-600 font-bold">1,250</span>
                </h4>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Progress to Gold Member
                </p>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-full"
                    style={{ width: '62.5%' }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  2,000 points needed for Gold status
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {['Silver', 'Gold', 'Platinum'].map((tier) => (
                  <div key={tier} className="text-center">
                    <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      {tier}
                    </div>
                    <div className="text-2xl">
                      {tier === 'Silver' && '🥈'}
                      {tier === 'Gold' && '🥇'}
                      {tier === 'Platinum' && '💎'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;