import { useEffect, useState } from "react";
import { X, ShoppingBag } from "lucide-react";
import "../styles/quickview.css";

function ProductQuickView({ product, onClose }) {
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleAddToBag = () => {
    if (!selectedSize) return;

    const existingCart = JSON.parse(
      localStorage.getItem("velora-cart") || "[]"
    );

    const existingItem = existingCart.find(
      (item) =>
        item.productId === product.id &&
        item.size === selectedSize
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = existingCart.map((item) =>
        item.productId === product.id &&
        item.size === selectedSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: selectedSize,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "velora-cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("velora-cart-updated"));

    onClose();
  };

  return (
    <div
      className="vl-qv-overlay"
      onClick={onClose}
    >

      <div
        className="vl-qv-modal"
        onClick={(event) => event.stopPropagation()}
      >

        <button
          className="vl-qv-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>

        <div className="vl-qv-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="vl-qv-details">

          <span className="vl-qv-category">
            {product.category}
          </span>

          <h2>{product.name}</h2>

          <div className="vl-qv-price">
            ${product.price.toFixed(2)}

            {product.oldPrice && (
              <del>${product.oldPrice.toFixed(2)}</del>
            )}
          </div>

          <p className="vl-qv-description">
            {product.description}
          </p>

          <div className="vl-qv-size-section">

            <div className="vl-qv-size-heading">
              <span>SELECT SIZE</span>
            </div>

            <div className="vl-qv-size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={
                    selectedSize === size
                      ? "vl-qv-size-selected"
                      : ""
                  }
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

          </div>

          <button
            className="vl-qv-add-button"
            disabled={!selectedSize}
            onClick={handleAddToBag}
          >
            <ShoppingBag size={18} />

            {selectedSize
              ? "ADD TO BAG"
              : "SELECT A SIZE"}
          </button>

          <div className="vl-qv-extra">
            <span>FREE SHIPPING OVER $150</span>
            <span>30-DAY RETURNS</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductQuickView;