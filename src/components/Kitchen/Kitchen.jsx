import React from 'react';
import { useOrder } from '../../context/OrderContext';
import './Kitchen.css';
function Kitchen() {
  const { state, dispatch } = useOrder();
  const { kitchenOrders } = state;

  const updateOrderStatus = (orderId, status) => {
    dispatch({ 
      type: 'UPDATE_ORDER_STATUS', 
      payload: { orderId, status } 
    });
  };

  const getPreparationTime = (order) => {
    return order.items.reduce((maxTime, item) => 
      Math.max(maxTime, item.preparationTime), 0
    );
  };

  const preparingOrders = kitchenOrders.filter(order => order.status === 'preparing');
  const readyOrders = kitchenOrders.filter(order => order.status === 'ready');

  return (
    <div className="kitchen">
      <h2>Kitchen Display</h2>
      
      <div className="orders-section">
        <div className="preparing-orders">
          <h3>🔄 Preparing Orders</h3>
          {preparingOrders.map(order => (
            <div key={order.id} className="kitchen-order">
              <div className="order-header">
                <span className="table-number">Table {order.tableNumber}</span>
                <span className="prep-time">⏱️ {getPreparationTime(order)}min</span>
              </div>
              
              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="kitchen-item">
                    <div className="item-image">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="kitchen-image-fallback">
                        {item.name.charAt(0)}
                      </div>
                    </div>
                    <div className="item-details">
                      <span className="item-name">{item.quantity}x {item.name}</span>
                      <span className="item-time">{item.preparationTime}min</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                className="ready-btn"
                onClick={() => updateOrderStatus(order.id, 'ready')}
              >
                ✅ Mark Ready
              </button>
            </div>
          ))}
        </div>

        <div className="ready-orders">
          <h3>✅ Ready for Serve</h3>
          {readyOrders.map(order => (
            <div key={order.id} className="kitchen-order ready">
              <div className="order-header">
                <span className="table-number">Table {order.tableNumber}</span>
                <span className="status-ready">Ready!</span>
              </div>
              
              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="kitchen-item">
                    <div className="item-image">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      <div className="kitchen-image-fallback">
                        {item.name.charAt(0)}
                      </div>
                    </div>
                    <div className="item-details">
                      <span className="item-name">{item.quantity}x {item.name}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                className="serve-btn"
                onClick={() => updateOrderStatus(order.id, 'served')}
              >
                🎯 Mark Served
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Kitchen;