import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import axios from 'axios';
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const { url, currency } = useContext(StoreContext);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/userOrder`, {
        withCredentials: true // Required if JWT is stored in cookies
      });
      setOrders(response.data);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map((order, index) => (
            <div key={index} className='my-orders-order'>
              <img src={assets.parcel_icon} alt="Parcel Icon" />
              <p><b>Order ID:</b> {order.orderId}</p>
              <p><b>Date:</b> {order.orderDate}</p>
              <p><b>Amount:</b> {currency}{order.totalAmount}</p>
              <p><b>Status:</b> {order.orderStatus}</p>
              <p><b>Address:</b> {order.address}</p>
              <button onClick={fetchOrders}>Track Order</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyOrders;