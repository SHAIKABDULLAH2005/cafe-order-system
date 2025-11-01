import React, { createContext, useContext, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const OrderContext = createContext();

const initialState = {
  orders: [],
  currentOrder: null,
  kitchenOrders: []
};

function orderReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_ORDER':
      const existingItem = state.currentOrder?.items.find(
        item => item.id === action.payload.id
      );
      
      if (existingItem) {
        return {
          ...state,
          currentOrder: {
            ...state.currentOrder,
            items: state.currentOrder.items.map(item =>
              item.id === action.payload.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }
        };
      }
      
      return {
        ...state,
        currentOrder: {
          id: state.currentOrder?.id || uuidv4(),
          tableNumber: state.currentOrder?.tableNumber || 1,
          items: [...(state.currentOrder?.items || []), { ...action.payload, quantity: 1 }],
          status: 'pending',
          createdAt: state.currentOrder?.createdAt || new Date()
        }
      };

    case 'REMOVE_FROM_ORDER':
      return {
        ...state,
        currentOrder: {
          ...state.currentOrder,
          items: state.currentOrder.items.filter(item => item.id !== action.payload)
        }
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        currentOrder: {
          ...state.currentOrder,
          items: state.currentOrder.items.map(item =>
            item.id === action.payload.itemId
              ? { ...item, quantity: action.payload.quantity }
              : item
          )
        }
      };

    case 'SUBMIT_ORDER':
      const newOrder = {
        ...state.currentOrder,
        id: uuidv4(),
        status: 'preparing',
        createdAt: new Date()
      };
      
      return {
        ...state,
        orders: [...state.orders, newOrder],
        kitchenOrders: [...state.kitchenOrders, newOrder],
        currentOrder: null
      };

    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        kitchenOrders: state.kitchenOrders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        ),
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        )
      };

    case 'SET_TABLE_NUMBER':
      return {
        ...state,
        currentOrder: {
          ...state.currentOrder,
          tableNumber: action.payload
        }
      };

    case 'CLEAR_CURRENT_ORDER':
      return {
        ...state,
        currentOrder: null
      };

    default:
      return state;
  }
}

export function OrderProvider({ children }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  return (
    <OrderContext.Provider value={{ state, dispatch }}>
      {children}
    </OrderContext.Provider>
  );
};

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}