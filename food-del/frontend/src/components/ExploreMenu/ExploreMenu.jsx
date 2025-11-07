import React, { useContext } from 'react';
import './ExploreMenu.css';
import { StoreContext } from '../../Context/StoreContext';

const ExploreMenu = ({ category, setCategory }) => {
  const { restaurant_list } = useContext(StoreContext);

  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore Restaurants</h1>
      <p className='explore-menu-text'>
        Choose from popular restaurants near you. Tap to view their dishes.
      </p>
      <div className="explore-menu-list">
        {restaurant_list.map((restaurant) => (
          <div
            key={restaurant.restaurantId}
            onClick={() =>
              setCategory((prev) =>
                prev === restaurant.restaurantId ? 'All' : restaurant.restaurantId
              )
            }
            className='explore-menu-list-item'
          >
           <img
  src={`http://localhost:8082${restaurant.mainImageUrl}`}
  className={category === restaurant.restaurantId ? 'active' : ''}
  alt={restaurant.name}
/>
            <p>{restaurant.name}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;