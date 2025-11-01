import React from 'react';
import { useOrder } from '../../context/OrderContext';
import './Order.css';

function Order() {
  const { state, dispatch } = useOrder();
  const { currentOrder } = state;

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      dispatch({ type: 'REMOVE_FROM_ORDER', payload: itemId });
    } else {
      dispatch({ 
        type: 'UPDATE_QUANTITY', 
        payload: { itemId, quantity: newQuantity } 
      });
    }
  };

  const removeItem = (itemId) => {
    dispatch({ type: 'REMOVE_FROM_ORDER', payload: itemId });
  };

  const submitOrder = () => {
    if (currentOrder && currentOrder.items.length > 0) {
      dispatch({ type: 'SUBMIT_ORDER' });
      alert('Order submitted to kitchen!');
    }
  };

  const totalAmount = currentOrder?.items.reduce(
    (total, item) => total + (item.price * item.quantity), 0
  ) || 0;

  if (!currentOrder || currentOrder.items.length === 0) {
    return (
      <div className="order">
        <h2>Current Order</h2>
        <div className="empty-order">
          <div className="empty-order-icon">🛒</div>
          <p>No items in order</p>
          <p>Select items from the menu to start an order</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order">
      <h2>Current Order</h2>
      
      <div className="table-selection">
        <label>Table Number:</label>
        <select 
          value={currentOrder.tableNumber}
          onChange={(e) => dispatch({ 
            type: 'SET_TABLE_NUMBER', 
            payload: parseInt(e.target.value) 
          })}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <option key={num} value={num}>Table {num}</option>
          ))}
        </select>
      </div>

      <div className="order-items">
        {currentOrder.items.map(item => (
          <div key={item.id} className="order-item">
            <div className="order-item-image">
              <img 
                src={item.image} 
                alt={item.name}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="order-image-fallback">
                {item.name.charAt(0)}
              </div>
            </div>
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-price">{item.price.toFixed(2)}</span>
            </div>
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                −
              </button>
              <span className="quantity">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
              <button 
                className="remove-btn"
                onClick={() => removeItem(item.id)}
                title="Remove item"
              >
                🗑️
              </button>
            </div>
            <div className="item-total">
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="order-summary">
        <div className="order-total">
          <h3>Total: ₹{totalAmount.toFixed(2)}</h3>
        </div>
        
        <div className="order-actions">
          <button 
            className="clear-order"
            onClick={() => dispatch({ type: 'CLEAR_CURRENT_ORDER' })}
          >
            Clear Order
          </button>
          <button 
            className="submit-order"
            onClick={submitOrder}
          >
            Submit Order to Kitchen
          </button>
        </div>
      </div>
    </div>
  );
}

export default Order;