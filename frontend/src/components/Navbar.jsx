import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import { AuthContext } from "./../context/AuthContext";
import { useSelector } from "react-redux";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems ?? []);

  // logout logic
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img
            src="/Free.png"
            alt="logo"
            className="navbar-logo"
            style={{ height: "36px", width: "36px" }}
          />
          ShopNext
        </Link>
      </div>

      <ul className="navbar-links">
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/cart">Cart ({cartItems.length})</Link>
        </li>
        {user && (
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        )}

        {user ?
          <>
            <li>
              <span>Hi, {user.name}</span>
            </li>
            {user.role === "admin" && (
              <li>
                <Link to="/admin">Admin</Link>
              </li>
            )}
            <li>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        : <li>
            <Link to="/login">Login</Link>
          </li>
        }
      </ul>
    </nav>
  );
}

export default Navbar;
