import React, { useState } from 'react';
import { Plus, Trash2, MapPin, Edit2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import useGeolocation from '../hooks/useGeolocation';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { location, loading: geoLoading, getCurrentLocation } = useGeolocation();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });
  const [addresses, setAddresses] = useState(user?.addresses || []);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    label: 'Home',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false,
  });

  const handleSaveProfile = () => {
    updateProfile(formData);
    setEditMode(false);
  };

  const handleAddAddress = () => {
    if (!addressForm.line1 || !addressForm.city || !addressForm.pincode) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingAddressId) {
      // Update existing address
      setAddresses(addresses.map(addr =>
        addr.id === editingAddressId ? { ...addressForm, id: editingAddressId } : addr
      ));
    } else {
      // Add new address
      setAddresses([...addresses, { ...addressForm, id: Date.now() }]);
    }

    setAddressForm({
      label: 'Home',
      line1: '',
      line2: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false,
    });
    setEditingAddressId(null);
    setShowAddressModal(false);
    updateProfile({ addresses });
  };

  const handleDeleteAddress = (id) => {
    if (addresses.length === 1) {
      alert('You must have at least one address');
      return;
    }
    const newAddresses = addresses.filter(addr => addr.id !== id);
    setAddresses(newAddresses);
    updateProfile({ addresses: newAddresses });
  };

  const handleEditAddress = (address) => {
    setAddressForm(address);
    setEditingAddressId(address.id);
    setShowAddressModal(true);
  };

  const handleUseLocation = async () => {
    getCurrentLocation();
  };

  const handleSetAsDefault = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          My Profile
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Avatar and Info */}
          <Card className="lg:col-span-1">
            <div className="text-center">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-24 w-24 rounded-full mx-auto mb-4"
              />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {user?.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {user?.email}
              </p>
              <Button variant="secondary" className="w-full">
                Change Avatar
              </Button>
            </div>
          </Card>

          {/* Personal Information */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Personal Information
              </h3>
              <button
                onClick={() => setEditMode(!editMode)}
                className="flex items-center text-primary-600 hover:text-primary-700"
              >
                <Edit2 className="h-4 w-4 mr-1" />
                {editMode ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {editMode ? (
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  disabled
                  helperText="Email cannot be changed"
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <div className="flex space-x-3 pt-4">
                  <Button onClick={handleSaveProfile} className="flex-1">
                    Save Changes
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setEditMode(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Full Name</p>
                  <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
                </div>
                <div className="py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{user?.email}</p>
                </div>
                <div className="py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{user?.phone}</p>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Addresses Section */}
        <Card className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Saved Addresses
            </h3>
            <Button
              onClick={() => {
                setAddressForm({
                  label: 'Home',
                  line1: '',
                  line2: '',
                  city: '',
                  state: '',
                  pincode: '',
                  isDefault: false,
                });
                setEditingAddressId(null);
                setShowAddressModal(true);
              }}
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Address
            </Button>
          </div>

          {addresses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {address.label}
                    </h4>
                    {address.isDefault && (
                      <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-semibold px-2 py-1 rounded">
                        Default
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {address.line1}
                    {address.line2 && `, ${address.line2}`}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {address.city}, {address.state} {address.pincode}
                  </p>

                  <div className="flex space-x-2">
                    {!address.isDefault && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSetAsDefault(address.id)}
                      >
                        Set as Default
                      </Button>
                    )}
                    <button
                      onClick={() => handleEditAddress(address)}
                      className="flex-1 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteAddress(address.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                No addresses saved yet
              </p>
              <Button
                onClick={() => {
                  setAddressForm({
                    label: 'Home',
                    line1: '',
                    line2: '',
                    city: '',
                    state: '',
                    pincode: '',
                    isDefault: true,
                  });
                  setShowAddressModal(true);
                }}
              >
                Add Your First Address
              </Button>
            </div>
          )}
        </Card>
      </div>

      {/* Address Modal */}
      <Modal
        isOpen={showAddressModal}
        onClose={() => {
          setShowAddressModal(false);
          setEditingAddressId(null);
        }}
        title={editingAddressId ? 'Edit Address' : 'Add New Address'}
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Label
              </label>
              <select
                value={addressForm.label}
                onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                className="input"
              >
                <option>Home</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <Input
            label="Address Line 1 *"
            value={addressForm.line1}
            onChange={(e) => setAddressForm({ ...addressForm, line1: e.target.value })}
            placeholder="Street address"
          />

          <Input
            label="Address Line 2"
            value={addressForm.line2}
            onChange={(e) => setAddressForm({ ...addressForm, line2: e.target.value })}
            placeholder="Apartment, suite, etc."
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="City *"
              value={addressForm.city}
              onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
              placeholder="City"
            />
            <Input
              label="State"
              value={addressForm.state}
              onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
              placeholder="State"
            />
          </div>

          <Input
            label="Pincode *"
            value={addressForm.pincode}
            onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
            placeholder="Postal code"
          />

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={addressForm.isDefault}
              onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
              className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
            />
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              Set as default address
            </span>
          </label>

          {location && (
            <div className="p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <p className="text-sm text-green-700 dark:text-green-300">
                📍 {location.address}
              </p>
            </div>
          )}

          <Button
            onClick={handleUseLocation}
            disabled={geoLoading}
            variant="outline"
            className="w-full"
            loading={geoLoading}
          >
            {geoLoading ? 'Getting location...' : 'Use Current Location'}
          </Button>

          <div className="flex space-x-3">
            <Button
              variant="secondary"
              onClick={() => {
                setShowAddressModal(false);
                setEditingAddressId(null);
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleAddAddress} className="flex-1">
              {editingAddressId ? 'Update Address' : 'Add Address'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;