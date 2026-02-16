import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  role: null, // 'customer', 'employee', 'admin'
};

// Action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  SIGNUP_START: 'SIGNUP_START',
  SIGNUP_SUCCESS: 'SIGNUP_SUCCESS',
  SIGNUP_FAILURE: 'SIGNUP_FAILURE',
  LOGOUT: 'LOGOUT',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
    case AUTH_ACTIONS.SIGNUP_START:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case AUTH_ACTIONS.LOGIN_SUCCESS:
    case AUTH_ACTIONS.SIGNUP_SUCCESS:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    case AUTH_ACTIONS.LOGIN_FAILURE:
    case AUTH_ACTIONS.SIGNUP_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...initialState,
      };
    case AUTH_ACTIONS.UPDATE_PROFILE:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

// Context
const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('driveway_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: user });
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('homewash_user');
      }
    }
  }, []);

  // Login function
  const login = async (email, password) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock authentication - check against demo accounts
      // Admin Account
      if (email === 'admin@driveway.com' && password === 'admin123') {
        const user = {
          id: 100,
          email: 'admin@driveway.com',
          name: 'Admin User',
          phone: '+91 90000 00000',
          avatar: 'https://ui-avatars.com/api/?name=Admin+User&size=200&background=dc2626&color=fff',
          role: 'admin',
          permissions: ['all'],
        };

        localStorage.setItem('driveway_user', JSON.stringify(user));
        localStorage.setItem('driveway_role', 'admin');
        dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: user });
        return { success: true, role: 'admin' };
      }

      // Employee Account
      if (email === 'employee@driveway.com' && password === 'emp123') {
        const user = {
          id: 101,
          email: 'employee@driveway.com',
          name: 'Car Wash Employee',
          phone: '+91 91111 11111',
          avatar: 'https://ui-avatars.com/api/?name=Employee&size=200&background=2563eb&color=fff',
          role: 'employee',
          permissions: ['view_bookings', 'update_status', 'view_earnings'],
          serviceArea: 'Kochi',
          completedServices: 245,
        };

        localStorage.setItem('driveway_user', JSON.stringify(user));
        localStorage.setItem('driveway_role', 'employee');
        dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: user });
        return { success: true, role: 'employee' };
      }

      // Customer Account (Demo)
      if (email === 'demo@driveway.com' && password === 'demo123') {
        const user = {
          id: 1,
          email: 'demo@driveway.com',
          name: 'John Doe',
          phone: '+91 98765 43210',
          avatar: 'https://ui-avatars.com/api/?name=John+Doe&size=200',
          role: 'customer',
          addresses: [
            {
              id: 1,
              label: 'Home',
              line1: '123 Marine Drive',
              line2: 'Kochi',
              city: 'Kochi',
              state: 'Kerala',
              pincode: '682001',
              isDefault: true,
            },
          ],
          savedVehicles: [1, 5, 12],
        };

        localStorage.setItem('driveway_user', JSON.stringify(user));
        localStorage.setItem('driveway_role', 'customer');
        dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: user });
        return { success: true, role: 'customer' };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.LOGIN_FAILURE, payload: error.message });
      return { success: false, error: error.message };
    }
  };

  // Signup function
  const signup = async (userData) => {
    dispatch({ type: AUTH_ACTIONS.SIGNUP_START });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newUser = {
        id: Date.now(),
        email: userData.email,
        name: userData.name,
        phone: userData.phone,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&size=200`,
        addresses: [],
        savedVehicles: [],
      };

      localStorage.setItem('driveway_user', JSON.stringify(newUser));
      dispatch({ type: AUTH_ACTIONS.SIGNUP_SUCCESS, payload: newUser });
      return { success: true };
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SIGNUP_FAILURE, payload: error.message });
      return { success: false, error: error.message };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('driveway_user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  // Update profile function
  const updateProfile = (data) => {
    const updatedUser = { ...state.user, ...data };
    localStorage.setItem('driveway_user', JSON.stringify(updatedUser));
    dispatch({ type: AUTH_ACTIONS.UPDATE_PROFILE, payload: data });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  const value = {
    ...state,
    login,
    signup,
    logout,
    updateProfile,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};