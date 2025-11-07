import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../Context/StoreContext';
import { useNavigate } from 'react-router-dom';


const Cart = () => {
  const {
    cartItems,
    food_list,
    removeFromCart,
    getTotalCartAmount,
    url,
    currency,
    deliveryCharge
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const cartHasItems = Object.values(cartItems).some(qty => qty > 0);

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
        </div>
        <br />
        <hr />
     {cartHasItems ? (
  food_list.map((item, index) => {
    const quantity = cartItems[item.foodItemId]; // ✅ use correct key
    if (quantity > 0) {
      return (
        <div key={index}>
          <div className="cart-items-title cart-items-item">
            <img src={`${url}/images/${item.image}`} alt={item.name} />
            <p>{item.name}</p>
            <p>{currency}{item.price}</p>
            <div>{quantity}</div>
            <p>{currency}{item.price * quantity}</p>
            <p className='cart-items-remove-icon' onClick={() => removeFromCart(item.foodItemId)}>x</p>
          </div>
          <hr />
        </div>
      );
    }
    return null;
  })
) : (
  <p className="empty-cart">Your cart is empty.</p>
)}
      </div>

      <div className="cart-bottom">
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
        
<button onClick={() => navigate('/order')}
            disabled={!cartHasItems}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" placeholder='Promo code' />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;