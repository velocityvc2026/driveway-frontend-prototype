import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { useVehicle } from '../context/VehicleContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const VehicleDetail = () => {
  const { category, brand, id } = useParams();
  const navigate = useNavigate();
  const { getVehicleById, saveVehicle, removeSavedVehicle, isVehicleSaved } = useVehicle();

  const decodedBrand = decodeURIComponent(brand);
  const vehicle = getVehicleById(parseInt(id));

  const [isSaved, setIsSaved] = useState(isVehicleSaved(parseInt(id)));

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <p className="text-xl text-gray-600 dark:text-gray-300">Vehicle not found</p>
      </div>
    );
  }

  const handleToggleSaved = () => {
    if (isSaved) {
      removeSavedVehicle(parseInt(id));
    } else {
      saveVehicle(parseInt(id));
    }
    setIsSaved(!isSaved);
  };

  const handleSelectVehicle = () => {
    navigate('/service-selection', {
      state: {
        vehicle: {
          category: vehicle.category,
          brand: vehicle.brand,
          model: vehicle.model,
          type: vehicle.type,
          year: vehicle.year,
          image: vehicle.image
        }
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <button
          onClick={() => navigate(`/vehicles/${category}/${encodeURIComponent(decodedBrand)}`)}
          className="flex items-center text-primary-600 hover:text-primary-700 dark:hover:text-primary-400 mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Models
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Info */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <Card className="mb-8 overflow-hidden">
              <img
                src={vehicle.image}
                alt={`${vehicle.brand} ${vehicle.model}`}
                className="w-full h-96 object-cover"
              />
            </Card>

            {/* Vehicle Info */}
            <Card>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {vehicle.brand} {vehicle.model}
                  </h1>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {vehicle.type} • {vehicle.year}
                    </span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">
                        4.5 (125 reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleToggleSaved}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isSaved
                      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                  }`}
                >
                  {isSaved ? '♥ Saved' : '♡ Save'}
                </button>
              </div>

              {/* Features */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Service Features
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {vehicle.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="h-2 w-2 bg-primary-600 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Action */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Ready to Book?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Select this vehicle to proceed to service selection
                </p>
              </div>

              <div className="p-4 bg-primary-50 dark:bg-primary-900 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Selected Vehicle</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {vehicle.brand} {vehicle.model}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {vehicle.type}
                </p>
              </div>

              <Button
                onClick={handleSelectVehicle}
                className="w-full"
              >
                Select & Choose Services
              </Button>

              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                Next: Browse available services and select what you need
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;