import React, { createContext, useContext, useState, useEffect } from 'react';
import { vehicles as mockVehicles } from '../data/vehicles';

// Context
const VehicleContext = createContext();

// Provider component
export const VehicleProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState(mockVehicles);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [savedVehicles, setSavedVehicles] = useState([]);

  // Load saved vehicles from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('driveway_saved_vehicles');
    if (saved) {
      try {
        setSavedVehicles(JSON.parse(saved));
      } catch (error) {
        console.error('Error parsing saved vehicles:', error);
        localStorage.removeItem('driveway_saved_vehicles');
      }
    }
  }, []);

  // Save vehicles to localStorage whenever savedVehicles changes
  useEffect(() => {
    localStorage.setItem('driveway_saved_vehicles', JSON.stringify(savedVehicles));
  }, [savedVehicles]);

  // Get vehicles by category
  const getVehiclesByCategory = (category) => {
    return vehicles.filter(vehicle => vehicle.category === category);
  };

  // Get vehicles by brand
  const getVehiclesByBrand = (category, brand) => {
    return vehicles.filter(vehicle =>
      vehicle.category === category && vehicle.brand === brand
    );
  };

  // Get vehicle by ID
  const getVehicleById = (id) => {
    return vehicles.find(vehicle => vehicle.id === id);
  };

  // Get brands by category
  const getBrandsByCategory = (category) => {
    const categoryVehicles = vehicles.filter(vehicle => vehicle.category === category);
    const brands = [...new Set(categoryVehicles.map(vehicle => vehicle.brand))];
    return brands;
  };

  // Save vehicle to user's garage
  const saveVehicle = (vehicleId) => {
    if (!savedVehicles.includes(vehicleId)) {
      setSavedVehicles([...savedVehicles, vehicleId]);
    }
  };

  // Remove vehicle from user's garage
  const removeSavedVehicle = (vehicleId) => {
    setSavedVehicles(savedVehicles.filter(id => id !== vehicleId));
  };

  // Check if vehicle is saved
  const isVehicleSaved = (vehicleId) => {
    return savedVehicles.includes(vehicleId);
  };

  const value = {
    vehicles,
    selectedVehicle,
    savedVehicles,
    setSelectedVehicle,
    getVehiclesByCategory,
    getVehiclesByBrand,
    getVehicleById,
    getBrandsByCategory,
    saveVehicle,
    removeSavedVehicle,
    isVehicleSaved,
  };

  return (
    <VehicleContext.Provider value={value}>
      {children}
    </VehicleContext.Provider>
  );
};

// Custom hook
export const useVehicle = () => {
  const context = useContext(VehicleContext);
  if (!context) {
    throw new Error('useVehicle must be used within a VehicleProvider');
  }
  return context;
};