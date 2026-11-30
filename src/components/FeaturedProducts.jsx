import { ArrowUpRight, Heart } from "lucide-react";
import "../styles/products.css";

const products = [
  {
    id: 1,
    name: "Essential Wool Coat",
    category: "OUTERWEAR",
    price: 189,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Classic Knit Sweater",
    category: "KNITWEAR",
    price: 120,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1762424361926-ddc5ae3f0fa7?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 3,
    name: "Everyday Linen Shirt",
    category: "SHIRTS",
    price: 89,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Minimal Leather Bag",
    category: "ACCESSORIES",
    price: 159,
    badge: "LIMITED",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
  },
];

function FeaturedProducts() {
  return (
    <section className="vl-products-section" id="products">
      <div className="vl-container">

        <div className="vl-section-heading">
          <div>
            <span className="vl-section-eyebrow">
              CURATED FOR YOU
            </span>

            <h2>Featured pieces</h2>
          </div>

          <a href="#collection" className="vl-section-link">
            EXPLORE ALL
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="vl-products-grid">
          {products.map((product) => (
            <article className="vl-product-card" key={product.id}>
              <div className="vl-product-image-wrapper">

                <a href="#product" className="vl-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </a>

                {product.badge && (
                  <span className="vl-product-badge">
                    {product.badge}
                  </span>
                )}

                <button
                  className="vl-product-wishlist"
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <Heart size={17} strokeWidth={1.5} />
                </button>

                <button className="vl-product-quick-add">
                  QUICK ADD
                </button>

              </div>

              <div className="vl-product-info">
                <div className="vl-product-meta">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                  </div>

                  <span className="vl-product-price">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;