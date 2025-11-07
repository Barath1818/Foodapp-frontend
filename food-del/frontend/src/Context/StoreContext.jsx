import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const url = "http://localhost:8082";
  const [food_list, setFoodList] = useState([]);
  const [restaurant_list, setRestaurantList] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [token, setToken] = useState("");
  const currency = "₹";
  const deliveryCharge = 50;

  // ✅ Fetch food items
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(`${url}/api/food-items`);
      setFoodList(response.data || []);
    } catch (error) {
      console.error("Error fetching food list:", error);
    }
  };

  // ✅ Fetch restaurant list
  const fetchRestaurantList = async () => {
    try {
      const response = await axios.get(`${url}/api/restaurants`);
      setRestaurantList(response.data || []);
    } catch (error) {
      console.error("Error fetching restaurant list:", error);
    }
  };

  // ✅ Load cart data and detect login
  const loadCartData = async () => {
    try {
      const response = await axios.get(`${url}/api/cart/view`, {
        withCredentials: true
      });

      if (response.data.cartData) {
        setCartItems(response.data.cartData);
        setIsAuthenticated(true);
        setUserName(response.data.userName || "User"); // optional: backend should return userName
      } else {
        setCartItems({});
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error loading cart data:", error);
      setIsAuthenticated(false);
    }
  };

  // ✅ Add to cart
  const addToCart = async (itemId) => {
    const newQuantity = (cartItems[itemId] || 0) + 1;
    setCartItems(prev => ({ ...prev, [itemId]: newQuantity }));

    try {
      await axios.post(`${url}/api/cart/add`, {
        foodItemId: itemId,
        quantity: newQuantity
      }, {
        withCredentials: true
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  // ✅ Remove from cart
  const removeFromCart = async (itemId) => {
    const newQuantity = cartItems[itemId] > 1 ? cartItems[itemId] - 1 : 0;
    setCartItems(prev => ({ ...prev, [itemId]: newQuantity }));

    try {
      await axios.post(`${url}/api/cart/add`, {
        foodItemId: itemId,
        quantity: newQuantity
      }, {
        withCredentials: true
      });
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  // ✅ Calculate total cart amount
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const foodItemId in cartItems) {
      const quantity = cartItems[foodItemId];
      if (quantity > 0) {
        const itemInfo = food_list.find(item => item.foodItemId === parseInt(foodItemId));
        if (itemInfo) {
          totalAmount += itemInfo.price * quantity;
        }
      }
    }
    return totalAmount;
  };

  // ✅ Load all data on mount
  useEffect(() => {
    const loadData = async () => {
      await fetchFoodList();
      await fetchRestaurantList();
      await loadCartData();
    };
    loadData();
  }, []);

  // ✅ Context value
  const contextValue = {
    url,
    food_list,
    restaurant_list,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    isAuthenticated,
    setIsAuthenticated,
    loadCartData,
    setCartItems,
    currency,
    deliveryCharge,
    userName,
    setUserName,
    token,
    setToken
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;