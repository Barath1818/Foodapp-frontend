
import React, { useContext, useEffect, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {
  const [payment, setPayment] = useState("cod");
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const {
    getTotalCartAmount,
    food_list,
    cartItems,
    url,
    setCartItems,
    currency,
    deliveryCharge,
    isAuthenticated ,
    token
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const formattedAddress = `${data.street}, ${data.city}, ${data.state}, ${data.zipcode}, ${data.country}, Ph: ${data.phone}`;


  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    const orderItems = food_list
      .filter(item => cartItems[item.foodItemId] > 0)
      .map(item => ({
        foodItemId: item.foodItemId,
        name: item.name,
        quantity: cartItems[item.foodItemId],
        price: item.price
      }));

 const orderData = {
  email: data.email,
  phone: data.phone,
  address: formattedAddress,
  items: orderItems,
  amount: getTotalCartAmount() + deliveryCharge,
  paymentMethod: payment
};



    try {
      if (payment === "stripe") {
        const response = await axios.post(`${url}/api/order/place`, orderData, {
          withCredentials: true
        });

        if (response.data.success) {
          window.location.replace(response.data.session_url);
        } else {
          toast.error("Stripe payment failed.");
        }
      } else {
        const response = await axios.post(`${url}/api/order`, orderData, {
          withCredentials: true
        });

      if (response.status === 200 && response.data.orderId) {
  toast.success("Order placed successfully");
  setCartItems({});
  navigate("/myorders");
} else {
  toast.error("COD order failed.");
}
      }
    } catch (error) {
      console.error("Order error:", error);
      toast.error("Something went wrong while placing the order.");
    }
  };

const [loading, setLoading] = useState(true);

useEffect(() => {
  const cartHasItems = Object.values(cartItems).some(qty => qty > 0);

  if (!isAuthenticated) {
    toast.error("Please sign in to place an order.");
    navigate('/cart');
  } else if (!cartHasItems) {
    toast.error("Please add items to cart.");
    navigate('/cart');
  }
}, [isAuthenticated, cartItems]);

if (loading)return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-field">
          <input type="text" name='firstName' onChange={onChangeHandler} value={data.firstName} placeholder='First name' required />
          <input type="text" name='lastName' onChange={onChangeHandler} value={data.lastName} placeholder='Last name' required />
        </div>
        <input type="email" name='email' onChange={onChangeHandler} value={data.email} placeholder='Email address' required />
        <input type="text" name='street' onChange={onChangeHandler} value={data.street} placeholder='Street' required />
        <div className="multi-field">
          <input type="text" name='city' onChange={onChangeHandler} value={data.city} placeholder='City' required />
          <input type="text" name='state' onChange={onChangeHandler} value={data.state} placeholder='State' required />
        </div>
        <div className="multi-field">
          <input type="text" name='zipcode' onChange={onChangeHandler} value={data.zipcode} placeholder='Zip code' required />
          <input type="text" name='country' onChange={onChangeHandler} value={data.country} placeholder='Country' required />
        </div>
        <input type="text" name='phone' onChange={onChangeHandler} value={data.phone} placeholder='Phone' required />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{currency}{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{currency}{getTotalCartAmount() === 0 ? 0 : deliveryCharge}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{currency}{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + deliveryCharge}</b>
            </div>
          </div>
        </div>

        <div className="payment">
          <h2>Payment Method</h2>
          <div onClick={() => setPayment("cod")} className="payment-option">
            <img src={payment === "cod" ? assets.checked : assets.un_checked} alt="" />
            <p>COD (Cash on Delivery)</p>
          </div>
          <div onClick={() => setPayment("stripe")} className="payment-option">
            <img src={payment === "stripe" ? assets.checked : assets.un_checked} alt="" />
            <p>Stripe (Credit / Debit)</p>
          </div>
        </div>

        <button className='place-order-submit' type='submit'>
          {payment === "cod" ? "Place Order" : "Proceed To Payment"}
        </button>
      </div>
    </form>
  );
};

export default PlaceOrder;


