import React, { createContext, useContext, useState, useEffect, useReducer } from 'react';
import { services as mockServices } from '../data/services';

// Context
const ServiceContext = createContext();

// Initial state
const initialState = {
  services: mockServices,
};

// Reducer
const serviceReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SERVICES':
      return { ...state, services: action.payload };
    case 'ADD_SERVICE':
      return { ...state, services: [...state.services, action.payload] };
    case 'UPDATE_SERVICE':
      return {
        ...state,
        services: state.services.map(s =>
          s.id === action.payload.id ? action.payload : s
        ),
      };
    case 'DELETE_SERVICE':
      return {
        ...state,
        services: state.services.filter(s => s.id !== action.payload),
      };
    case 'LOAD_FROM_STORAGE':
      return { ...state, services: action.payload };
    default:
      return state;
  }
};

// Provider component
export const ServiceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(serviceReducer, initialState);

  // Load services from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('driveway_services');
    if (saved) {
      try {
        const parsedServices = JSON.parse(saved);
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsedServices });
      } catch (error) {
        console.error('Error parsing saved services:', error);
      }
    }
  }, []);

  // Save services to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('driveway_services', JSON.stringify(state.services));
  }, [state.services]);

  // Get all services
  const getServices = () => state.services;

  // Get services by category
  const getServicesByCategory = (category) => {
    return state.services.filter(s => s.category === category);
  };

  // Get service by ID
  const getServiceById = (id) => {
    return state.services.find(s => s.id === id);
  };

  // Add new service
  const addService = (serviceData) => {
    const newService = {
      id: Math.max(...state.services.map(s => s.id), 0) + 1,
      ...serviceData,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_SERVICE', payload: newService });
    return newService;
  };

  // Update service
  const updateService = (id, serviceData) => {
    const updated = {
      ...getServiceById(id),
      ...serviceData,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'UPDATE_SERVICE', payload: updated });
    return updated;
  };

  // Delete service
  const deleteService = (id) => {
    dispatch({ type: 'DELETE_SERVICE', payload: id });
  };

  const value = {
    services: state.services,
    getServices,
    getServicesByCategory,
    getServiceById,
    addService,
    updateService,
    deleteService,
  };

  return (
    <ServiceContext.Provider value={value}>
      {children}
    </ServiceContext.Provider>
  );
};

// Custom hook
export const useService = () => {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useService must be used within a ServiceProvider');
  }
  return context;
};
