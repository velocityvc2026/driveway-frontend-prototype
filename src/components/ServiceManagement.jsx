import React, { useState } from 'react';
import { Edit2, Trash2, Plus, Search } from 'lucide-react';
import { useService } from '../context/ServiceContext';
import Button from './common/Button';
import Card from './common/Card';
import Modal from './common/Modal';
import ServiceForm from './ServiceForm';

const ServiceManagement = () => {
  const { services, addService, updateService, deleteService, getServicesByCategory } = useService();
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredServices = services.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleAddService = (formData) => {
    addService(formData);
    setShowForm(false);
  };

  const handleUpdateService = (formData) => {
    updateService(editingService.id, formData);
    setEditingService(null);
  };

  const handleDeleteService = (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      deleteService(id);
    }
  };

  const handleEditClick = (service) => {
    setEditingService(service);
    setShowForm(true);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingService(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Service Management
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Add, edit, or remove services available for booking
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingService(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Search Services
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or description..."
              className="input pl-10"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Filter by Category
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Categories</option>
            <option value="car">Car Services</option>
            <option value="bike">Bike Services</option>
          </select>
        </div>
      </div>

      {/* Services Table */}
      <Card className="overflow-x-auto">
        {filteredServices.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Service Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Features
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service) => (
                <tr
                  key={service.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-10 w-10 rounded object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {service.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                      {service.category.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ₹{service.price}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 dark:text-gray-400">
                      {service.duration}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {service.features.length} features
                      </p>
                      <ul className="text-xs text-gray-500 dark:text-gray-400 mt-1 space-y-1">
                        {service.features.slice(0, 2).map((f, idx) => (
                          <li key={idx}>• {f}</li>
                        ))}
                        {service.features.length > 2 && (
                          <li>• +{service.features.length - 2} more</li>
                        )}
                      </ul>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEditClick(service)}
                        className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                        title="Edit service"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                        title="Delete service"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {services.length === 0
                ? 'No services available. Create your first service!'
                : 'No services match your search.'}
            </p>
            {searchTerm && (
              <Button
                variant="secondary"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Service Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredServices.length} of {services.length} services
      </div>

      {/* Service Form Modal */}
      <Modal
        isOpen={showForm}
        onClose={handleFormCancel}
        title={editingService ? 'Edit Service' : 'Add New Service'}
        size="lg"
      >
        <ServiceForm
          service={editingService}
          onSubmit={editingService ? handleUpdateService : handleAddService}
          onCancel={handleFormCancel}
        />
      </Modal>
    </div>
  );
};

export default ServiceManagement;
