
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Tag,
  Truck,
  ShieldCheck,
} from "lucide-react";

import products from "../data/products";
import "../styles/cart.css";

const SHIPPING_COST = 12;
const FREE_SHIPPING_LIMIT = 150;
const DISCOUNT_CODE = "VELORA10";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("velora-cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Cart() {
  const [cart, setCart] = useState(readCart);
  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("velora-cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("velora-cart-updated"));
  }, [cart]);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [cart]
  );

  const discount = discountApplied ? subtotal * 0.1 : 0;
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_LIMIT
      ? 0
      : SHIPPING_COST;

  const total = Math.max(0, subtotal - discount + shipping);

  const updateQuantity = (id, size, change) => {
    setCart((current) =>
      current
        .map((item) => {
          if (item.id === id && item.size === size) {
            return {
              ...item,
              quantity: Math.min(
                10,
                Math.max(1, Number(item.quantity || 1) + change)
              ),
            };
          }
          return item;
        })
    );
  };

  const removeItem = (id, size) => {
    setCart((current) =>
      current.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === DISCOUNT_CODE) {
      setDiscountApplied(true);
      setCouponMessage("10% discount successfully applied.");
    } else {
      setDiscountApplied(false);
      setCouponMessage("Invalid discount code.");
    }
  };

  const removeCoupon = () => {
    setDiscountApplied(false);
    setCoupon("");
    setCouponMessage("");
  };

  const getProductImage = (item) => {
    if (item.image) return item.image;

    const product = products.find(
      (product) => product.id === item.id
    );

    return product?.image || "";
  };

  return (
    <main className="vl-cart-page">
      <div className="vl-container">

        {/* HEADER */}
        <div className="vl-cart-header">
          <div>
            <span className="vl-cart-eyebrow">
              YOUR SELECTION
            </span>
            <h1>Shopping bag</h1>
            <p>
              {cart.length} {cart.length === 1 ? "ITEM" : "ITEMS"} IN YOUR BAG
            </p>
          </div>

          <Link to="/shop" className="vl-cart-continue">
            CONTINUE SHOPPING
            <ArrowRight size={16} />
          </Link>
        </div>

        {cart.length === 0 ? (
          /* EMPTY CART */
          <section className="vl-cart-empty">
            <div className="vl-cart-empty-icon">
              <ShoppingBag size={34} strokeWidth={1.2} />
            </div>

            <span>YOUR BAG IS WAITING</span>
            <h2>It's a little empty here.</h2>
            <p>
              Discover timeless essentials and find something
              you'll love wearing every day.
            </p>

            <Link to="/shop" className="vl-cart-shop-button">
              EXPLORE COLLECTION
              <ArrowRight size={17} />
            </Link>
          </section>
        ) : (
          <section className="vl-cart-layout">

            {/* CART ITEMS */}
            <div className="vl-cart-items">

              <div className="vl-cart-items-heading">
                <span>PRODUCT</span>
                <span>SUBTOTAL</span>
              </div>

              {cart.map((item) => (
                <article
                  className="vl-cart-item"
                  key={`${item.id}-${item.size || "standard"}`}
                >
                  <Link
                    to={`/product/${item.id}`}
                    className="vl-cart-item-image"
                  >
                    <img
                      src={getProductImage(item)}
                      alt={item.name}
                    />
                  </Link>

                  <div className="vl-cart-item-details">
                    <div className="vl-cart-item-top">
                      <div>
                        <span className="vl-cart-item-category">
                          VELORA COLLECTION
                        </span>

                        <Link to={`/product/${item.id}`}>
                          <h3>{item.name}</h3>
                        </Link>

                        {item.size && (
                          <p>Size: {item.size}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        className="vl-cart-remove-mobile"
                        onClick={() => removeItem(item.id, item.size)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="vl-cart-item-bottom">
                      <div className="vl-cart-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.size, -1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.size, 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="vl-cart-mobile-price">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="vl-cart-item-total">
                    <strong>
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </strong>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id, item.size)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={15} />
                      REMOVE
                    </button>
                  </div>
                </article>
              ))}

              <Link to="/shop" className="vl-cart-back">
                <ArrowLeft size={15} />
                CONTINUE SHOPPING
              </Link>

            </div>

            {/* ORDER SUMMARY */}
            <aside className="vl-cart-summary">

              <span className="vl-cart-summary-eyebrow">
                YOUR ORDER
              </span>

              <h2>Order summary</h2>

              <div className="vl-cart-summary-row">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="vl-cart-summary-row">
                <span>Shipping</span>
                <strong>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </strong>
              </div>

              {discount > 0 && (
                <div className="vl-cart-summary-row vl-cart-discount-row">
                  <span>Discount (10%)</span>
                  <strong>-${discount.toFixed(2)}</strong>
                </div>
              )}

              {/* COUPON */}
              <div className="vl-cart-coupon">
                <label htmlFor="vl-cart-coupon-input">
                  <Tag size={15} />
                  DISCOUNT CODE
                </label>

                <div>
                  <input
                    id="vl-cart-coupon-input"
                    type="text"
                    placeholder="Enter code"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    disabled={discountApplied}
                  />

                  {discountApplied ? (
                    <button type="button" onClick={removeCoupon}>
                      REMOVE
                    </button>
                  ) : (
                    <button type="button" onClick={applyCoupon}>
                      APPLY
                    </button>
                  )}
                </div>

                {couponMessage && (
                  <p
                    className={
                      discountApplied
                        ? "vl-cart-coupon-success"
                        : "vl-cart-coupon-error"
                    }
                  >
                    {couponMessage}
                  </p>
                )}
              </div>

              {/* SHIPPING PROGRESS */}
              {subtotal < FREE_SHIPPING_LIMIT && (
                <div className="vl-cart-shipping-progress">
                  <div>
                    <Truck size={17} />
                    <p>
                      Add{" "}
                      <strong>
                        ${(FREE_SHIPPING_LIMIT - subtotal).toFixed(2)}
                      </strong>{" "}
                      more for free shipping.
                    </p>
                  </div>

                  <div className="vl-cart-progress-track">
                    <span
                      style={{
                        width: `${Math.min(
                          100,
                          (subtotal / FREE_SHIPPING_LIMIT) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {subtotal >= FREE_SHIPPING_LIMIT && (
                <div className="vl-cart-free-shipping">
                  <Truck size={17} />
                  You've unlocked free shipping!
                </div>
              )}

              <div className="vl-cart-total">
                <span>TOTAL</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <Link
                to="/checkout"
                className="vl-cart-checkout-button"
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={17} />
              </Link>

              <div className="vl-cart-secure">
                <ShieldCheck size={16} />
                SECURE CHECKOUT
              </div>

              <p className="vl-cart-tax-note">
                Taxes and final delivery details are calculated
                during checkout.
              </p>

            </aside>

          </section>
        )}

      </div>
    </main>
  );
}

export default Cart;
