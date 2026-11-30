import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Truck,
  CreditCard,
  PackageCheck,
} from "lucide-react";

import "../styles/checkout.css";

const SHIPPING_COST = 12;
const FREE_SHIPPING_LIMIT = 150;

function getCart() {
  try {
    const data = JSON.parse(localStorage.getItem("velora-cart") || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function Checkout() {
  const [cart, setCart] = useState(getCart);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [order, setOrder] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("velora-last-order") || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const updateCart = () => setCart(getCart());

    window.addEventListener("velora-cart-updated", updateCart);

    return () => {
      window.removeEventListener("velora-cart-updated", updateCart);
    };
  }, []);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 1),
        0,
      ),
    [cart],
  );

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;

    if (shippingMethod === "express") {
      return 25;
    }

    return subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
  }, [subtotal, shippingMethod]);

  const total = subtotal + shipping;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    const formData = new FormData(event.currentTarget);

    const customer = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      apartment: formData.get("apartment"),
      city: formData.get("city"),
      postalCode: formData.get("postalCode"),
      country: formData.get("country"),
      notes: formData.get("notes"),
    };

    const newOrder = {
      id: `VL-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      customer,
      items: cart,
      subtotal,
      shipping,
      total,
      paymentMethod,
      shippingMethod,
      status: "pending",
    };

    localStorage.setItem("velora-last-order", JSON.stringify(newOrder));
    localStorage.setItem("velora-cart", JSON.stringify([]));

    window.dispatchEvent(new Event("velora-cart-updated"));

    setCart([]);
    setOrder(newOrder);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (order) {
    return (
      <main className="vl-checkout-page">
        <section className="vl-checkout-success vl-container">
          <div className="vl-checkout-success-icon">
            <CheckCircle2 size={42} strokeWidth={1.3} />
          </div>

          <span>ORDER RECEIVED</span>
          <h1>Thank you for your order.</h1>

          <p>
            Your demo order has been saved successfully. No real payment has
            been processed.
          </p>

          <div className="vl-checkout-order-number">
            <span>ORDER REFERENCE</span>
            <strong>{order.id}</strong>
          </div>

          <div className="vl-checkout-success-summary">
            <div>
              <span>Order total</span>
              <strong>${Number(order.total).toFixed(2)}</strong>
            </div>
            <div>
              <span>Payment method</span>
              <strong>
                {order.paymentMethod === "card"
                  ? "Test card"
                  : "Pay on delivery"}
              </strong>
            </div>
            <div>
              <span>Order status</span>
              <strong>Pending</strong>
            </div>
          </div>

          <Link to="/shop" className="vl-checkout-primary-button">
            CONTINUE SHOPPING
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="vl-checkout-page">
        <section className="vl-checkout-empty vl-container">
          <PackageCheck size={42} strokeWidth={1.2} />
          <h1>Your bag is empty.</h1>
          <p>Add some pieces to your bag before checking out.</p>
          <Link to="/shop" className="vl-checkout-primary-button">
            EXPLORE COLLECTION
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="vl-checkout-page">
      <div className="vl-container">
        <div className="vl-checkout-header">
          <div>
            <span>VELORA / SECURE CHECKOUT</span>
            <h1>Checkout</h1>
            <p>Complete your details to place your order.</p>
          </div>

          <div className="vl-checkout-secure-label">
            <LockKeyhole size={15} />
            SECURE CHECKOUT
          </div>
        </div>

        <form className="vl-checkout-layout" onSubmit={handleSubmit}>
          <div className="vl-checkout-form-column">
            {/* CONTACT */}
            <section className="vl-checkout-section">
              <div className="vl-checkout-section-heading">
                <span>01</span>
                <div>
                  <h2>Contact information</h2>
                  <p>Where can we reach you?</p>
                </div>
              </div>

              <div className="vl-checkout-fields">
                <label className="vl-checkout-field vl-field-full">
                  EMAIL ADDRESS *
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>

                <label className="vl-checkout-field">
                  FIRST NAME *
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                  />
                </label>

                <label className="vl-checkout-field">
                  LAST NAME *
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    autoComplete="family-name"
                    required
                  />
                </label>

                <label className="vl-checkout-field vl-field-full">
                  PHONE NUMBER *
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 000 000 0000"
                    autoComplete="tel"
                    required
                  />
                </label>
              </div>
            </section>

            {/* SHIPPING ADDRESS */}
            <section className="vl-checkout-section">
              <div className="vl-checkout-section-heading">
                <span>02</span>
                <div>
                  <h2>Shipping address</h2>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="vl-checkout-fields">
                <label className="vl-checkout-field vl-field-full">
                  COUNTRY / REGION *
                  <select name="country" defaultValue="" required>
                    <option value="" disabled>
                      Select country
                    </option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Netherlands">Netherlands</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="vl-checkout-field vl-field-full">
                  STREET ADDRESS *
                  <input
                    type="text"
                    name="address"
                    placeholder="House number and street name"
                    autoComplete="street-address"
                    required
                  />
                </label>

                <label className="vl-checkout-field vl-field-full">
                  APARTMENT, SUITE, ETC. (OPTIONAL)
                  <input
                    type="text"
                    name="apartment"
                    placeholder="Apartment, suite, unit..."
                    autoComplete="address-line2"
                  />
                </label>

                <label className="vl-checkout-field">
                  CITY *
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    autoComplete="address-level2"
                    required
                  />
                </label>

                <label className="vl-checkout-field">
                  POSTAL CODE *
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal code"
                    autoComplete="postal-code"
                    required
                  />
                </label>

                <label className="vl-checkout-field vl-field-full">
                  ORDER NOTES (OPTIONAL)
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Special instructions for your delivery..."
                  />
                </label>
              </div>
            </section>

            {/* SHIPPING METHOD */}
            <section className="vl-checkout-section">
              <div className="vl-checkout-section-heading">
                <span>03</span>
                <div>
                  <h2>Shipping method</h2>
                  <p>Choose your preferred delivery option.</p>
                </div>
              </div>

              <div className="vl-checkout-options">
                <label
                  className={shippingMethod === "standard" ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                  />
                  <Truck size={20} />
                  <span>
                    <strong>Standard delivery</strong>
                    <small>5–7 business days</small>
                  </span>
                  <b>{subtotal >= FREE_SHIPPING_LIMIT ? "FREE" : "$12.00"}</b>
                </label>

                <label
                  className={shippingMethod === "express" ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                  />
                  <PackageCheck size={20} />
                  <span>
                    <strong>Express delivery</strong>
                    <small>2–3 business days</small>
                  </span>
                  <b>$25.00</b>
                </label>
              </div>
            </section>

            {/* PAYMENT */}
            <section className="vl-checkout-section">
              <div className="vl-checkout-section-heading">
                <span>04</span>
                <div>
                  <h2>Payment method</h2>
                  <p>Choose how you would like to pay.</p>
                </div>
              </div>

              <div className="vl-checkout-options">
                <label className={paymentMethod === "card" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <CreditCard size={20} />
                  <span>
                    <strong>Credit / Debit Card</strong>
                    <small>Test mode — no real payment</small>
                  </span>
                </label>

                <label
                  className={paymentMethod === "delivery" ? "selected" : ""}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "delivery"}
                    onChange={() => setPaymentMethod("delivery")}
                  />
                  <Truck size={20} />
                  <span>
                    <strong>Cash on delivery</strong>
                    <small>Demo option only</small>
                  </span>
                </label>
              </div>

              <p className="vl-checkout-demo-notice">
                This is a frontend demonstration. No card details are collected
                and no actual payment will be made.
              </p>
            </section>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="vl-checkout-summary">
            <span className="vl-checkout-summary-eyebrow">YOUR SELECTION</span>
            <h2>Order summary</h2>

            <div className="vl-checkout-summary-items">
              {cart.map((item) => (
                <div
                  className="vl-checkout-summary-item"
                  key={`${item.id}-${item.size || "standard"}`}
                >
                  <div className="vl-checkout-summary-image">
                    <img src={item.image} alt={item.name} />
                    <span>{item.quantity}</span>
                  </div>

                  <div>
                    <strong>{item.name}</strong>
                    {item.size && <small>Size: {item.size}</small>}
                    <small>${Number(item.price).toFixed(2)} each</small>
                  </div>

                  <b>${(Number(item.price) * item.quantity).toFixed(2)}</b>
                </div>
              ))}
            </div>

            <div className="vl-checkout-totals">
              <div>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div>
                <span>Shipping</span>
                <strong>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </strong>
              </div>

              <div className="vl-checkout-grand-total">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
            </div>

            <button type="submit" className="vl-checkout-place-order">
              PLACE DEMO ORDER
              <ArrowRight size={17} />
            </button>

            <div className="vl-checkout-security">
              <LockKeyhole size={15} />
              YOUR INFORMATION IS PROTECTED
            </div>

            <Link to="/cart" className="vl-checkout-edit-cart">
              <ArrowLeft size={14} />
              RETURN TO BAG
            </Link>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
