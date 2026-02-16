import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useVehicle } from '../context/VehicleContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loader from '../components/common/Loader';

const VehicleBrands = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { getBrandsByCategory } = useVehicle();
  const [selectedSegment, setSelectedSegment] = useState(null);

  const brands = getBrandsByCategory(category);
  const categoryLabel = category === 'car' ? 'Cars' : 'Bikes';

  const segments = category === 'car'
    ? { luxury: ['BMW', 'Mercedes-Benz', 'Audi'], premium: ['Honda', 'Toyota', 'Hyundai', 'Volkswagen'], economy: ['Maruti Suzuki', 'Tata'] }
    : { sports: ['Kawasaki', 'Suzuki', 'Yamaha', 'Honda', 'Bajaj'], cruiser: ['Royal Enfield'], commuter: ['Hero'], electric: ['Ather', 'Ola Electric'] };

  const filteredBrands = selectedSegment
    ? segments[selectedSegment] || []
    : brands;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => navigate('/vehicles')}
            className="flex items-center text-primary-600 hover:text-primary-700 dark:hover:text-primary-400 mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Categories
          </button>

          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Select {categoryLabel} Brand
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Choose a brand to see available models
          </p>
        </div>

        {/* Segment Filter */}
        {Object.keys(segments).length > 0 && (
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Filter by Segment:
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSegment(null)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedSegment === null
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                All
              </button>
              {Object.keys(segments).map((segment) => (
                <button
                  key={segment}
                  onClick={() => setSelectedSegment(segment)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                    selectedSegment === segment
                      ? 'bg-primary-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {segment}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Brands Grid */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredBrands.map((brand) => (
              <button
                key={brand}
                onClick={() => navigate(`/vehicles/${category}/${encodeURIComponent(brand)}`)}
                className="group"
              >
                <Card className="h-full text-center hover:scale-105 transition-transform">
                  <div className="flex items-center justify-center h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg mb-4 group-hover:from-primary-100 group-hover:to-primary-200 dark:group-hover:from-primary-900 dark:group-hover:to-primary-800 transition-colors">
                    <span className="text-2xl font-bold text-primary-600">
                      {brand.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {brand}
                  </h3>
                </Card>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600 dark:text-gray-300">
              No brands found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleBrands;