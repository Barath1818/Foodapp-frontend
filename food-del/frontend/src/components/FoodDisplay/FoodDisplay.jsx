import React, { useContext } from 'react';
import './FoodDisplay.css';
import FoodItem from '../FoodItem/FoodItem';
import food1 from '../../assets/food_1.png';
import { StoreContext } from '../../Context/StoreContext';

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
        {food_list.map((item) => {
          console.log("Rendering item:", item); // ✅ Debug log

          // Filter by restaurantId (category) and allow 'All'
          if (
            category === 'All' ||
            item.restaurantId === category
          ) {
            return (
              <FoodItem
                key={item.foodItemId}
                image={item.imageUrl || food1} // Use actual image if available
                name={item.name}
                desc={item.description}
                price={item.price}
                id={item.foodItemId}
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;