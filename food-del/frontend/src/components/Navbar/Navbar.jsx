import React, { useContext, useState } from 'react';
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import { FaShoppingBag } from 'react-icons/fa'; // ✅ My Orders icon
import { FaSearch, FaShoppingCart } from 'react-icons/fa'; // Optional icons

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const {
    getTotalCartAmount,
    token,
    setToken,
    userName,
    setUserName,
    isAuthenticated,
    setIsAuthenticated,
    url
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const logout = async () => {
    try {
      await axios.post(`${url}/api/auth/logout`, {}, {
        withCredentials: true
      });
      setToken("");
      setUserName("");
      setIsAuthenticated(false);
      toast.success("Logged out successfully");
      navigate('/');
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed");
    }
  };

  return (
    <div className='navbar'>
      <Link to='/'><img className='logo' src={assets.logo} alt="Logo" /></Link>
      <ul className="navbar-menu">
        <Link to="/" onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
        <Link to="/menu" onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</Link>
        <Link to="/mobile-app" onClick={() => setMenu("mob-app")} className={menu === "mob-app" ? "active" : ""}>Mobile App</Link>
        <Link to="/contact" onClick={() => setMenu("contact")} className={menu === "contact" ? "active" : ""}>Contact Us</Link>
      </ul>

      <div className="navbar-right">
        {/* <FaSearch className="icon" /> */}

        <Link to='/cart' className='navbar-search-icon'>
          <FaShoppingCart className="icon" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>

        {isAuthenticated && (
          <Link to='/myorders' className='navbar-orders-icon'>
            <FaShoppingBag className="icon" title="My Orders" />
          </Link>
        )}

        {!isAuthenticated ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <>
            <span className='navbar-username'>Hi, {userName}</span>
            <button onClick={logout}>Sign Out</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;