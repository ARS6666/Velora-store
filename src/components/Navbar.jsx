import { Search, ShoppingBag, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import { useEffect, useState } from "react";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("velora-cart") || "[]");

        const count = Array.isArray(cart)
          ? cart.reduce((total, item) => total + Number(item.quantity || 0), 0)
          : 0;

        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("velora-cart-updated", updateCartCount);

    return () => {
      window.removeEventListener("velora-cart-updated", updateCartCount);
    };
  }, []);
  return (
    <header className="vl-navbar">
      <div className="vl-navbar-inner">
        <button className="vl-mobile-menu" aria-label="Open menu">
          <Menu size={21} />
        </button>

        <nav className="vl-navbar-links">
          <Link to="/shop">Shop</Link>
          <Link to="/shop">Women</Link>
          <Link to="/shop">Men</Link>
          <Link to="/shop">Collections</Link>
        </nav>

        <Link to="/" className="vl-logo">
          VELORA
        </Link>

        <div className="vl-navbar-actions">
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
            className="vl-bag-button"
          >
            <ShoppingBag size={19} strokeWidth={1.6} />

            <span className="vl-bag-count">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
