import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Bike, ArrowRight } from 'lucide-react';
import Card from '../components/common/Card';

const VehicleCategories = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Select Vehicle Category
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Choose your vehicle type to start booking a washing service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Cars */}
          <Link to="/vehicles/car" className="group cursor-pointer">
            <Card className="h-full hover:shadow-2xl transition-all transform group-hover:scale-105">
              <div className="relative h-64 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <Car className="w-full h-full" />
                </div>
                <Car className="w-32 h-32 text-white relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Cars
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Professional washing services for all types of cars - sedans, SUVs, hatchbacks, and more.
              </p>
              <div className="flex items-center text-primary-600 group-hover:text-primary-700 transition-colors">
                <span className="font-semibold">Browse Cars</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          {/* Bikes */}
          <Link to="/vehicles/bike" className="group cursor-pointer">
            <Card className="h-full hover:shadow-2xl transition-all transform group-hover:scale-105">
              <div className="relative h-64 bg-gradient-to-br from-orange-400 to-red-600 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <Bike className="w-full h-full" />
                </div>
                <Bike className="w-32 h-32 text-white relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Bikes
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Specialized washing for motorcycles - sports bikes, cruisers, commuters, and electric bikes.
              </p>
              <div className="flex items-center text-primary-600 group-hover:text-primary-700 transition-colors">
                <span className="font-semibold">Browse Bikes</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleCategories;