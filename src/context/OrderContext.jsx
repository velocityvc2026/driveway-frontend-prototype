import React, { createContext, useContext, useReducer, useCallback } from 'react';

const initialState = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

const ORDER_ACTIONS = {
  CREATE_ORDER: 'CREATE_ORDER',
  UPDATE_ORDER: 'UPDATE_ORDER',
  SET_ORDERS: 'SET_ORDERS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_CURRENT: 'SET_CURRENT',
};

const orderReducer = (state, action) => {
  switch (action.type) {
    case ORDER_ACTIONS.CREATE_ORDER: {
      // Support both pre-built order objects (created in createOrder)
      // and raw payloads (older callers). If payload already contains
      // an orderId or id, use it as-is; otherwise construct a new order.
      const payload = action.payload || {};
      const isPrebuilt = Boolean(payload.orderId || payload.id);
      const newOrder = isPrebuilt
        ? { ...payload, createdAt: payload.createdAt || new Date().toISOString() }
        : {
            id: `ORD-${Date.now()}`,
            orderId: `ORD-${Date.now()}`,
            ...payload,
            createdAt: new Date().toISOString(),
            status: 'pending',
            invoiceId: `INV-${Date.now()}`,
          };

      return {
        ...state,
        orders: [newOrder, ...state.orders],
        currentOrder: newOrder,
      };
    }
    case ORDER_ACTIONS.UPDATE_ORDER:
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...order, ...action.payload.data }
            : order
        ),
        currentOrder: state.currentOrder?.id === action.payload.id
          ? { ...state.currentOrder, ...action.payload.data }
          : state.currentOrder,
      };
    case ORDER_ACTIONS.SET_ORDERS:
      return {
        ...state,
        orders: action.payload,
      };
    case ORDER_ACTIONS.SET_CURRENT:
      return {
        ...state,
        currentOrder: action.payload,
      };
    case ORDER_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case ORDER_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  const createOrder = useCallback((orderData) => {
    // Build the complete order object here so callers receive the created
    // order (with orderId/invoiceId) immediately.
    const now = Date.now();
    const orderId = `ORD-${now}`;
    const invoiceId = `INV-${now}`;
    const newOrder = {
      id: orderId,
      orderId,
      ...orderData,
      createdAt: new Date().toISOString(),
      status: orderData.status || 'pending',
      invoiceId,
    };

    dispatch({ type: ORDER_ACTIONS.CREATE_ORDER, payload: newOrder });
    return newOrder;
  }, []);

  const updateOrder = useCallback((orderId, data) => {
    dispatch({ type: ORDER_ACTIONS.UPDATE_ORDER, payload: { id: orderId, data } });
  }, []);

  const setOrders = useCallback((orders) => {
    dispatch({ type: ORDER_ACTIONS.SET_ORDERS, payload: orders });
  }, []);

  const setCurrentOrder = useCallback((order) => {
    dispatch({ type: ORDER_ACTIONS.SET_CURRENT, payload: order });
  }, []);

  const value = {
    ...state,
    createOrder,
    updateOrder,
    setOrders,
    setCurrentOrder,
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return context;
};
