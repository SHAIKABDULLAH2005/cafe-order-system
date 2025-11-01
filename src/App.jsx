import React, { useState } from 'react';
import { OrderProvider } from './context/OrderContext';
import Menu from './components/Menu/Menu';
import Order from './components/Order/Order';
import Kitchen from './components/Kitchen/Kitchen';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState ('menu');

  return (
    <OrderProvider>
      <div className="app">
        <header className="app-header">
          <h1>BR☕'s Ca🧃e</h1>
          <nav className="nav-tabs">
            <button 
              className={activeTab === 'menu' ? 'active' : ''}
              onClick={() => setActiveTab('menu')}
            >
              Menu
            </button>
            <button 
              className={activeTab === 'order' ? 'active' : ''}
              onClick={() => setActiveTab('order')}
            >
              Current Order
            </button>
            <button 
              className={activeTab === 'kitchen' ? 'active' : ''}
              onClick={() => setActiveTab('kitchen')}
            >
              Kitchen
            </button>
          </nav>
        </header>

        <main className="main-content">
          {activeTab === 'menu' && <Menu />}
          {activeTab === 'order' && <Order />}
          {activeTab === 'kitchen' && <Kitchen />}
        </main>
      </div>
    </OrderProvider>
  );
}

export default App;