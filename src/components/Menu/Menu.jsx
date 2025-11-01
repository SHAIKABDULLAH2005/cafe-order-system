import React from 'react';
import { menuCategories, menuItems } from '../../data/menuData';
import { useOrder } from '../../context/OrderContext';
import './Menu.css';

function Menu() {
  const { dispatch } = useOrder();
  const [selectedCategory, setSelectedCategory] = React.useState('All');


  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => {
        if (selectedCategory === 'Hot Beverages' && item.id <= 3) return true;
        if (selectedCategory === 'Cold Beverages' && item.id >= 4 && item.id <= 6) return true;
        if (selectedCategory === 'Snacks' && item.id >= 7 && item.id <= 12) return true;
        if (selectedCategory === 'Milk Shakes' && item.id >= 13) return true;
        return false;
      });

  const addToOrder = (item) => {
    dispatch({ type: 'ADD_TO_ORDER', payload: item });
  };

  const getCategoryName = (itemId) => {
    if (itemId <= 3) return 'Hot Beverages';
    if (itemId <= 6) return 'Cold Beverages';
    if (itemId <= 12) return 'Snacks';
    return 'Milk Shakes';
  };

  return (
    <div className="menu">
      <h2>Our Menu</h2>
      
      {/* Category Filter */}
      <div className="category-filter">
        <button
          className={selectedCategory === 'All' ? 'active' : ''}
          onClick={() => setSelectedCategory('All')}
        >
          All
        </button>
        {menuCategories.map(category => (
          <button
            key={category.id}
            className={selectedCategory === category.name ? 'active' : ''}
            onClick={() => setSelectedCategory(category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="menu-items">
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            className="menu-item"
            data-category={getCategoryName(item.id)}
          >
            <div className="item-image">

              <img 
                src={item.image} 
                alt={item.name}
                loading="lazy"
                className="menu-item-image"
                onError={(e) => {
                  // Fallback if image doesn't load
                  e.target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'image-fallback';
                  fallback.textContent = item.name.charAt(0);
                  e.target.parentNode.appendChild(fallback);
                }} />
              
            </div>
            
            <div className="price-tag">{item.price}</div>
            
            <div className="item-details">
              <h3>{item.name}</h3>
              <div className="item-description">
                {item.description}
              </div>
            </div>
            
            <button 
              className="add-button"
              onClick={() => addToOrder(item)}
            >
              Add to Order - ₹{item.price}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;