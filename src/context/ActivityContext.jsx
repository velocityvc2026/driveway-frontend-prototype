import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

const initialState = {
  activityLogs: [],
  loginLogs: [],
  loading: false,
  error: null,
};

const ACTIVITY_ACTIONS = {
  ADD_ACTIVITY: 'ADD_ACTIVITY',
  ADD_LOGIN_LOG: 'ADD_LOGIN_LOG',
  SET_ACTIVITY: 'SET_ACTIVITY',
  SET_LOGIN_LOGS: 'SET_LOGIN_LOGS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

const activityReducer = (state, action) => {
  switch (action.type) {
    case ACTIVITY_ACTIONS.ADD_ACTIVITY: {
      const newActivity = {
        id: `ACT-${Date.now()}`,
        ...action.payload,
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        activityLogs: [newActivity, ...state.activityLogs],
      };
    }
    case ACTIVITY_ACTIONS.ADD_LOGIN_LOG: {
      const newLoginLog = {
        id: `LOGIN-${Date.now()}`,
        ...action.payload,
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        loginLogs: [newLoginLog, ...state.loginLogs],
      };
    }
    case ACTIVITY_ACTIONS.SET_ACTIVITY:
      return {
        ...state,
        activityLogs: action.payload,
      };
    case ACTIVITY_ACTIONS.SET_LOGIN_LOGS:
      return {
        ...state,
        loginLogs: action.payload,
      };
    case ACTIVITY_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case ACTIVITY_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

const ActivityContext = createContext();

export const ActivityProvider = ({ children }) => {
  const [state, dispatch] = useReducer(activityReducer, initialState);

  // Load logs from localStorage
  useEffect(() => {
    const savedActivityLogs = localStorage.getItem('driveway_activity_logs');
    const savedLoginLogs = localStorage.getItem('driveway_login_logs');
    
    if (savedActivityLogs) {
      try {
        dispatch({ type: ACTIVITY_ACTIONS.SET_ACTIVITY, payload: JSON.parse(savedActivityLogs) });
      } catch (error) {
        console.error('Error loading activity logs:', error);
      }
    }
    
    if (savedLoginLogs) {
      try {
        dispatch({ type: ACTIVITY_ACTIONS.SET_LOGIN_LOGS, payload: JSON.parse(savedLoginLogs) });
      } catch (error) {
        console.error('Error loading login logs:', error);
      }
    }
  }, []);

  // Save logs to localStorage
  useEffect(() => {
    localStorage.setItem('driveway_activity_logs', JSON.stringify(state.activityLogs));
  }, [state.activityLogs]);

  useEffect(() => {
    localStorage.setItem('driveway_login_logs', JSON.stringify(state.loginLogs));
  }, [state.loginLogs]);

  const addActivity = useCallback((activity) => {
    dispatch({ type: ACTIVITY_ACTIONS.ADD_ACTIVITY, payload: activity });
  }, []);

  const addLoginLog = useCallback((loginData) => {
    dispatch({ type: ACTIVITY_ACTIONS.ADD_LOGIN_LOG, payload: loginData });
  }, []);

  const value = {
    ...state,
    addActivity,
    addLoginLog,
  };

  return (
    <ActivityContext.Provider value={value}>
      {children}
    </ActivityContext.Provider>
  );
};

export const useActivity = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error('useActivity must be used within ActivityProvider');
  }
  return context;
};
