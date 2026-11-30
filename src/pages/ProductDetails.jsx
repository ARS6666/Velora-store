
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import products from "../data/products";
import "../styles/product-details.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => String(item.id) === String(id));

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState("description");
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <main className="vl-product-not-found">
        <h1>PRODUCT NOT FOUND</h1>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/shop">BACK TO SHOP <ArrowRight size={16} /></Link>
      </main>
    );
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.id !== product.id &&
        item.category === product.category
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selectedSize) return;

    try {
      const currentCart = JSON.parse(
        localStorage.getItem("velora-cart") || "[]"
      );

      const existingItem = currentCart.find(
        (item) =>
          item.id === product.id &&
          item.size === selectedSize
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        currentCart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: selectedSize,
          quantity,
        });
      }

      localStorage.setItem("velora-cart", JSON.stringify(currentCart));
      window.dispatchEvent(new Event("velora-cart-updated"));

      setAdded(true);
      window.setTimeout(() => setAdded(false), 2200);
    } catch (error) {
      console.error("Could not update cart:", error);
    }
  };

  const toggleAccordion = (name) => {
    setActiveAccordion((current) =>
      current === name ? "" : name
    );
  };

  return (
    <main className="vl-product-details">
      <div className="vl-product-breadcrumb vl-container">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="vl-product-layout vl-container">
        <div className="vl-product-gallery">
          <div className="vl-product-main-image">
            <img src={product.image} alt={product.name} />
            {product.badge && (
              <span className="vl-product-image-badge">
                {product.badge}
              </span>
            )}
          </div>

          <div className="vl-product-gallery-note">
            <span>VELORA — MODERN ESSENTIALS</span>
            <span>01 / 01</span>
          </div>
        </div>

        <div className="vl-product-information">
          <div className="vl-product-topline">
            <span>{product.category}</span>
            <span>REF. VL-{product.id}</span>
          </div>

          <h1>{product.name}</h1>

          <div className="vl-product-price">
            <span>${Number(product.price).toFixed(2)}</span>
            {product.oldPrice && (
              <del>${Number(product.oldPrice).toFixed(2)}</del>
            )}
          </div>

          <p className="vl-product-description">
            {product.description ||
              "Thoughtfully designed with a focus on quality, comfort and timeless style."}
          </p>

          <div className="vl-product-option">
            <div className="vl-product-option-heading">
              <span>COLOR</span>
              <strong>{product.color || "Classic"}</strong>
            </div>

            <div className="vl-product-color">
              <span className="vl-product-color-dot">
                <Check size={13} />
              </span>
              <span>{product.color || "Classic"}</span>
            </div>
          </div>

          {product.sizes?.length > 0 && (
            <div className="vl-product-option">
              <div className="vl-product-option-heading">
                <span>SELECT SIZE</span>
                <button type="button" className="vl-size-guide">
                  SIZE GUIDE
                </button>
              </div>

              <div className="vl-product-sizes">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    className={
                      selectedSize === size ? "active" : ""
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="vl-product-option">
            <div className="vl-product-option-heading">
              <span>QUANTITY</span>
              <strong>{quantity}</strong>
            </div>

            <div className="vl-product-quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
              >
                <Minus size={15} />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() =>
                  setQuantity((current) => Math.min(10, current + 1))
                }
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`vl-product-add-button ${added ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <Check size={18} />
                ADDED TO BAG
              </>
            ) : (
              <>
                <ShoppingBag size={18} />
                ADD TO BAG — ${(product.price * quantity).toFixed(2)}
              </>
            )}
          </button>

          <div className="vl-product-benefits">
            <div>
              <Truck size={19} />
              <span>Complimentary shipping on orders over $150</span>
            </div>
            <div>
              <RefreshCw size={19} />
              <span>Easy returns within 30 days</span>
            </div>
            <div>
              <ShieldCheck size={19} />
              <span>Secure checkout</span>
            </div>
          </div>

          <div className="vl-product-accordions">
            <div className="vl-product-accordion">
              <button
                type="button"
                onClick={() => toggleAccordion("description")}
              >
                PRODUCT DETAILS
                <ChevronDown
                  size={17}
                  className={activeAccordion === "description" ? "rotated" : ""}
                />
              </button>
              {activeAccordion === "description" && (
                <p>
                  {product.description ||
                    "A timeless piece designed for everyday wear. Carefully selected materials and considered details make this an essential addition to your wardrobe."}
                </p>
              )}
            </div>

            <div className="vl-product-accordion">
              <button
                type="button"
                onClick={() => toggleAccordion("materials")}
              >
                MATERIALS & CARE
                <ChevronDown
                  size={17}
                  className={activeAccordion === "materials" ? "rotated" : ""}
                />
              </button>
              {activeAccordion === "materials" && (
                <p>
                  Made with carefully selected materials. Follow the
                  care instructions on the garment label to preserve
                  its quality and finish.
                </p>
              )}
            </div>

            <div className="vl-product-accordion">
              <button
                type="button"
                onClick={() => toggleAccordion("shipping")}
              >
                SHIPPING & RETURNS
                <ChevronDown
                  size={17}
                  className={activeAccordion === "shipping" ? "rotated" : ""}
                />
              </button>
              {activeAccordion === "shipping" && (
                <p>
                  Orders are prepared with care. Returns are accepted
                  within 30 days, subject to the store's return policy.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="vl-related-products vl-container">
          <div className="vl-related-heading">
            <div>
              <span>CURATED FOR YOU</span>
              <h2>YOU MAY ALSO LIKE</h2>
            </div>
            <Link to="/shop">
              VIEW ALL <ArrowRight size={16} />
            </Link>
          </div>

          <div className="vl-related-grid">
            {relatedProducts.map((item) => (
              <Link
                to={`/product/${item.id}`}
                className="vl-related-card"
                key={item.id}
              >
                <div className="vl-related-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>${Number(item.price).toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetails;
