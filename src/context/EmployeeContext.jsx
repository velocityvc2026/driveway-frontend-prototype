import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

const initialState = {
  employees: [],
  currentEmployee: null,
  loading: false,
  error: null,
};

const EMPLOYEE_ACTIONS = {
  CREATE_EMPLOYEE: 'CREATE_EMPLOYEE',
  UPDATE_EMPLOYEE: 'UPDATE_EMPLOYEE',
  DELETE_EMPLOYEE: 'DELETE_EMPLOYEE',
  SET_EMPLOYEES: 'SET_EMPLOYEES',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

const employeeReducer = (state, action) => {
  switch (action.type) {
    case EMPLOYEE_ACTIONS.CREATE_EMPLOYEE: {
      const newEmployee = {
        id: `EMP-${Date.now()}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        employees: [newEmployee, ...state.employees],
      };
    }
    case EMPLOYEE_ACTIONS.UPDATE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.map(emp =>
          emp.id === action.payload.id
            ? { ...emp, ...action.payload.data }
            : emp
        ),
      };
    case EMPLOYEE_ACTIONS.DELETE_EMPLOYEE:
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload),
      };
    case EMPLOYEE_ACTIONS.SET_EMPLOYEES:
      return {
        ...state,
        employees: action.payload,
      };
    case EMPLOYEE_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case EMPLOYEE_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(employeeReducer, initialState);

  // Load employees from localStorage
  useEffect(() => {
    const savedEmployees = localStorage.getItem('driveway_employees');
    if (savedEmployees) {
      try {
        dispatch({ type: EMPLOYEE_ACTIONS.SET_EMPLOYEES, payload: JSON.parse(savedEmployees) });
      } catch (error) {
        console.error('Error loading employees:', error);
      }
    }
  }, []);

  // Save employees to localStorage
  useEffect(() => {
    localStorage.setItem('driveway_employees', JSON.stringify(state.employees));
  }, [state.employees]);

  const createEmployee = useCallback((employeeData) => {
    dispatch({ type: EMPLOYEE_ACTIONS.CREATE_EMPLOYEE, payload: employeeData });
  }, []);

  const updateEmployee = useCallback((employeeId, data) => {
    dispatch({ type: EMPLOYEE_ACTIONS.UPDATE_EMPLOYEE, payload: { id: employeeId, data } });
  }, []);

  const deleteEmployee = useCallback((employeeId) => {
    dispatch({ type: EMPLOYEE_ACTIONS.DELETE_EMPLOYEE, payload: employeeId });
  }, []);

  const value = {
    ...state,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployee must be used within EmployeeProvider');
  }
  return context;
};
