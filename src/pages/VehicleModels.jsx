import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { useVehicle } from '../context/VehicleContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import ImageWithFallback from '../components/common/ImageWithFallback';

const VehicleModels = () => {
  const { category, brand } = useParams();
  const navigate = useNavigate();
  const decodedBrand = decodeURIComponent(brand);
  const { getVehiclesByBrand } = useVehicle();
  
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [selectedType, setSelectedType] = useState(null);
  const [sortBy, setSortBy] = useState('popularity');

  const vehicles = getVehiclesByBrand(category, decodedBrand);
  const categoryLabel = category === 'car' ? 'Car' : 'Bike';

  // Filter and sort vehicles
  let filtered = vehicles.filter((v) => {
    const inPriceRange = v.basePrice >= priceRange[0] && v.basePrice <= priceRange[1];
    const matchesType = !selectedType || v.type === selectedType;
    return inPriceRange && matchesType;
  });

  // Sort
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.basePrice - a.basePrice);
  }

  const types = [...new Set(vehicles.map(v => v.type))];
  const maxPrice = Math.max(...vehicles.map(v => v.basePrice));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(`/vehicles/${category}`)}
            className="flex items-center text-primary-600 hover:text-primary-700 dark:hover:text-primary-400 mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Brands
          </button>

          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {decodedBrand} {categoryLabel}s
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {filtered.length} model{filtered.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Filters
              </h3>

              {/* Price Range */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                </label>
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
              </div>

              {/* Type Filter */}
              {types.length > 0 && (
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                    Vehicle Type
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedType === null}
                        onChange={() => setSelectedType(null)}
                        className="w-4 h-4 text-primary-600 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">All Types</span>
                    </label>
                    {types.map((type) => (
                      <label key={type} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedType === type}
                          onChange={() => setSelectedType(selectedType === type ? null : type)}
                          className="w-4 h-4 text-primary-600 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Sort */}
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                </select>
              </div>
            </Card>
          </div>

          {/* Main Content - Vehicle Grid */}
          <div className="lg:col-span-3">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {filtered.map((vehicle) => (
                  <button
                    key={vehicle.id}
                    onClick={() => navigate(`/vehicles/${category}/${encodeURIComponent(decodedBrand)}/${vehicle.id}`)}
                    className="group text-left"
                  >
                    <Card className="h-full hover:scale-102 transition-transform">
                      {/* Image */}
                      <div className="relative h-32 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden mb-3">
                        <ImageWithFallback
                          src={vehicle.image}
                          alt={`${vehicle.brand} ${vehicle.model}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Details */}
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                        {vehicle.model}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {vehicle.type} • {vehicle.year}
                      </p>

                      {/* Features */}
                      <div className="mb-3">
                        <div className="flex flex-wrap gap-1">
                          {vehicle.features.slice(0, 2).map((feature, idx) => (
                            <span key={idx} className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-1.5 py-0.5 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Starting from</p>
                          <p className="text-xl font-bold text-primary-600">₹{vehicle.basePrice}</p>
                        </div>
                        <Button size="sm" className="text-xs px-2 py-1">View</Button>
                      </div>
                    </Card>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  No vehicles found matching your filters
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPriceRange([0, maxPrice]);
                    setSelectedType(null);
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleModels;