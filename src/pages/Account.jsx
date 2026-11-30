import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Package,
  ShoppingBag,
  UserRound,
  MapPin,
  Pencil,
  Check,
  X,
  Heart,
} from "lucide-react";

import AccountSidebar from "../components/AccountSidebar";
import "../styles/account.css";

const demoOrders = [
  {
    id: "VL-2026-001",
    date: "November 18, 2026",
    status: "Delivered",
    total: 189,
    items: 2,
  },
  {
    id: "VL-2026-002",
    date: "November 24, 2026",
    status: "Processing",
    total: 124,
    items: 1,
  },
];

function Account() {
  const location = useLocation();

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("velora-user") || "null")
  );

  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const [address, setAddress] = useState(() =>
    JSON.parse(localStorage.getItem("velora-address") || "null")
  );

  const [addressForm, setAddressForm] = useState({
    fullName: address?.fullName || "",
    street: address?.street || "",
    city: address?.city || "",
    postalCode: address?.postalCode || "",
    country: address?.country || "",
  });

  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setProfileForm({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
    });
  }, [user]);

  if (localStorage.getItem("velora-auth") !== "true") {
    return <Navigate to="/login" replace />;
  }

  const currentPath = location.pathname;

  const getPageTitle = () => {
    if (currentPath.endsWith("/orders")) return "My Orders";
    if (currentPath.endsWith("/profile")) return "Personal Details";
    if (currentPath.endsWith("/addresses")) return "My Addresses";
    if (currentPath.endsWith("/wishlist")) return "Wishlist";
    return "My Account";
  };

  const saveProfile = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      ...profileForm,
    };

    localStorage.setItem("velora-user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
    setSavedMessage("Your profile has been updated.");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const saveAddress = (e) => {
    e.preventDefault();

    localStorage.setItem("velora-address", JSON.stringify(addressForm));
    setAddress(addressForm);
    setSavedMessage("Your address has been saved.");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const renderOverview = () => (
    <>
      <div className="vl-account-welcome">
        <div>
          <span className="vl-account-eyebrow">YOUR PERSONAL SPACE</span>
          <h2>
            Hello, {user?.firstName || "there"}.
          </h2>
          <p>Manage your orders, details and shopping preferences.</p>
        </div>

        <Link to="/shop" className="vl-account-shop-link">
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>

      <div className="vl-account-stat-grid">
        <div className="vl-account-stat">
          <div className="vl-account-stat-icon">
            <Package size={20} />
          </div>
          <span>Total Orders</span>
          <strong>{demoOrders.length}</strong>
        </div>

        <div className="vl-account-stat">
          <div className="vl-account-stat-icon">
            <ShoppingBag size={20} />
          </div>
          <span>In Progress</span>
          <strong>1</strong>
        </div>

        <div className="vl-account-stat">
          <div className="vl-account-stat-icon">
            <Heart size={20} />
          </div>
          <span>Wishlist Items</span>
          <strong>0</strong>
        </div>
      </div>

      <section className="vl-account-section">
        <div className="vl-account-section-heading">
          <div>
            <span className="vl-account-eyebrow">RECENT ACTIVITY</span>
            <h3>Recent Orders</h3>
          </div>
          <Link to="/account/orders">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="vl-account-orders">
          {demoOrders.slice(0, 2).map((order) => (
            <div className="vl-account-order" key={order.id}>
              <div className="vl-account-order-icon">
                <Package size={20} />
              </div>

              <div className="vl-account-order-info">
                <strong>{order.id}</strong>
                <span>{order.date} · {order.items} item(s)</span>
              </div>

              <div className="vl-account-order-right">
                <strong>${order.total.toFixed(2)}</strong>
                <span
                  className={`vl-account-status ${
                    order.status === "Delivered" ? "delivered" : "processing"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="vl-account-bottom-grid">
        <div className="vl-account-info-card">
          <div className="vl-account-card-heading">
            <UserRound size={19} />
            <h3>Personal Details</h3>
          </div>
          <p>{user?.firstName} {user?.lastName}</p>
          <span>{user?.email}</span>
          <Link to="/account/profile">Edit Details <ArrowRight size={14} /></Link>
        </div>

        <div className="vl-account-info-card">
          <div className="vl-account-card-heading">
            <MapPin size={19} />
            <h3>Default Address</h3>
          </div>
          {address ? (
            <>
              <p>{address.fullName}</p>
              <span>{address.street}, {address.city}</span>
            </>
          ) : (
            <>
              <p>No saved address</p>
              <span>Add an address for a faster checkout.</span>
            </>
          )}
          <Link to="/account/addresses">
            Manage Addresses <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </>
  );

  const renderOrders = () => (
    <section className="vl-account-section vl-account-page-section">
      <div className="vl-account-section-heading">
        <div>
          <span className="vl-account-eyebrow">YOUR PURCHASES</span>
          <h3>Order History</h3>
        </div>
        <span className="vl-account-count">{demoOrders.length} Orders</span>
      </div>

      <div className="vl-account-orders">
        {demoOrders.map((order) => (
          <div className="vl-account-order" key={order.id}>
            <div className="vl-account-order-icon">
              <Package size={20} />
            </div>

            <div className="vl-account-order-info">
              <strong>{order.id}</strong>
              <span>{order.date} · {order.items} item(s)</span>
            </div>

            <div className="vl-account-order-right">
              <strong>${order.total.toFixed(2)}</strong>
              <span
                className={`vl-account-status ${
                  order.status === "Delivered" ? "delivered" : "processing"
                }`}
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="vl-account-demo-disclaimer">
        These are sample orders displayed for the VELORA demo.
      </p>
    </section>
  );

  const renderProfile = () => (
    <section className="vl-account-section vl-account-page-section">
      <div className="vl-account-section-heading">
        <div>
          <span className="vl-account-eyebrow">YOUR INFORMATION</span>
          <h3>Personal Information</h3>
        </div>

        {!editing && (
          <button
            className="vl-account-edit-button"
            onClick={() => setEditing(true)}
          >
            <Pencil size={15} /> Edit Details
          </button>
        )}
      </div>

      <form className="vl-account-form" onSubmit={saveProfile}>
        <div className="vl-account-form-grid">
          {[
            ["firstName", "First Name"],
            ["lastName", "Last Name"],
            ["email", "Email Address"],
            ["phone", "Phone Number"],
          ].map(([name, label]) => (
            <div className="vl-account-field" key={name}>
              <label htmlFor={`profile-${name}`}>{label}</label>
              <input
                id={`profile-${name}`}
                type={name === "email" ? "email" : "text"}
                value={profileForm[name]}
                disabled={!editing}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, [name]: e.target.value })
                }
                required={name !== "phone"}
              />
            </div>
          ))}
        </div>

        {editing && (
          <div className="vl-account-form-actions">
            <button type="button" className="vl-account-cancel" onClick={() => {
              setProfileForm({
                firstName: user?.firstName || "",
                lastName: user?.lastName || "",
                email: user?.email || "",
                phone: user?.phone || "",
              });
              setEditing(false);
            }}>
              <X size={16} /> Cancel
            </button>
            <button type="submit" className="vl-account-save">
              <Check size={16} /> Save Changes
            </button>
          </div>
        )}
      </form>
    </section>
  );

  const renderAddresses = () => (
    <section className="vl-account-section vl-account-page-section">
      <div className="vl-account-section-heading">
        <div>
          <span className="vl-account-eyebrow">DELIVERY INFORMATION</span>
          <h3>Shipping Address</h3>
        </div>
      </div>

      <form className="vl-account-form" onSubmit={saveAddress}>
        <div className="vl-account-form-grid">
          {[
            ["fullName", "Full Name"],
            ["street", "Street Address"],
            ["city", "City"],
            ["postalCode", "Postal Code"],
            ["country", "Country"],
          ].map(([name, label]) => (
            <div className="vl-account-field" key={name}>
              <label htmlFor={`address-${name}`}>{label}</label>
              <input
                id={`address-${name}`}
                value={addressForm[name]}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, [name]: e.target.value })
                }
                placeholder={label}
                required
              />
            </div>
          ))}
        </div>

        <div className="vl-account-form-actions">
          <button type="submit" className="vl-account-save">
            <Check size={16} /> Save Address
          </button>
        </div>
      </form>

      {address && (
        <div className="vl-account-saved-address">
          <MapPin size={19} />
          <div>
            <strong>{address.fullName}</strong>
            <span>{address.street}, {address.city}, {address.postalCode}, {address.country}</span>
          </div>
        </div>
      )}
    </section>
  );

  const renderWishlist = () => (
    <section className="vl-account-section vl-account-page-section">
      <div className="vl-account-section-heading">
        <div>
          <span className="vl-account-eyebrow">SAVED FOR LATER</span>
          <h3>Your Wishlist</h3>
        </div>
      </div>

      <div className="vl-account-empty">
        <Heart size={30} strokeWidth={1.3} />
        <h3>Your wishlist is waiting.</h3>
        <p>Save the pieces you love and find them here anytime.</p>
        <Link to="/shop" className="vl-account-save">
          Explore Collection <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );

  const renderContent = () => {
    if (currentPath.endsWith("/orders")) return renderOrders();
    if (currentPath.endsWith("/profile")) return renderProfile();
    if (currentPath.endsWith("/addresses")) return renderAddresses();
    if (currentPath.endsWith("/wishlist")) return renderWishlist();
    return renderOverview();
  };

  return (
    <main className="vl-account-page">
      <div className="vl-account-container">
        <div className="vl-account-page-header">
          <div>
            <span className="vl-account-eyebrow">VELORA / ACCOUNT</span>
            <h1>{getPageTitle()}</h1>
          </div>
          <Link to="/shop" className="vl-account-back-shop">
            Back to Shop <ArrowRight size={16} />
          </Link>
        </div>

        <div className="vl-account-layout">
          <AccountSidebar user={user} />

          <div className="vl-account-main">
            {savedMessage && (
              <div className="vl-account-toast">
                <Check size={17} /> {savedMessage}
              </div>
            )}
            {renderContent()}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Account;