
import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import products from "../data/products";
import ProductQuickView from "../components/ProductQuickView";
import "../styles/shop.css";

const categories = [
  "All",
  "Outerwear",
  "Knitwear",
  "Shirts",
  "Accessories",
  "T-Shirts",
  "Trousers",
];

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(250);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        (product.color || "").toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesPrice = Number(product.price) <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;

      default:
        break;
    }

    return result;
  }, [search, category, sort, maxPrice]);

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("featured");
    setMaxPrice(250);
  };

  return (
    <main className="vl-shop-page">

      {/* SHOP HEADER */}
      <section className="vl-shop-header">
        <div className="vl-container">

          <div className="vl-shop-header-top">
            <span className="vl-section-eyebrow">
              VELORA COLLECTION
            </span>

            <span className="vl-shop-header-index">
              01 / SHOP
            </span>
          </div>

          <h1>Shop all</h1>

          <p>
            Discover timeless pieces designed to elevate
            your everyday wardrobe.
          </p>

        </div>
      </section>

      {/* SHOP CONTENT */}
      <section className="vl-shop-content">
        <div className="vl-container">

          {/* TOOLBAR */}
          <div className="vl-shop-toolbar">

            <button
              type="button"
              className="vl-shop-filter-toggle"
              onClick={() => setFilterOpen((prev) => !prev)}
              aria-expanded={filterOpen}
            >
              <SlidersHorizontal size={17} />

              {filterOpen ? "HIDE FILTERS" : "FILTERS"}

              <span>
                {filterOpen && <X size={15} />}
              </span>
            </button>

            <span className="vl-shop-result-count">
              {filteredProducts.length} PRODUCTS
            </span>

            <div className="vl-shop-sort">
              <label htmlFor="vl-shop-sort">
                SORT:
              </label>

              <select
                id="vl-shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>

          </div>

          {/* FILTER PANEL */}
          {filterOpen && (
            <div className="vl-shop-filter-panel">

              {/* SEARCH */}
              <div className="vl-shop-filter-group vl-shop-search-group">
                <label>SEARCH PRODUCTS</label>

                <div className="vl-shop-search-input">
                  <Search size={17} />

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* CATEGORY */}
              <div className="vl-shop-filter-group">
                <label>CATEGORY</label>

                <div className="vl-shop-category-options">
                  {categories.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={
                        category === item
                          ? "vl-shop-category-active"
                          : ""
                      }
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* PRICE */}
              <div className="vl-shop-filter-group vl-shop-price-group">
                <label>MAXIMUM PRICE</label>

                <div className="vl-shop-price-row">
                  <input
                    type="range"
                    min="50"
                    max="250"
                    step="10"
                    value={maxPrice}
                    onChange={(event) =>
                      setMaxPrice(Number(event.target.value))
                    }
                  />

                  <span>${maxPrice}</span>
                </div>
              </div>

              {/* RESET */}
              <button
                type="button"
                className="vl-shop-reset"
                onClick={resetFilters}
              >
                RESET FILTERS
              </button>

            </div>
          )}

          {/* PRODUCT GRID */}
          <div className="vl-shop-grid">

            {filteredProducts.map((product) => (
              <article
                className="vl-shop-card"
                key={product.id}
              >

                {/* PRODUCT IMAGE */}
                <div className="vl-shop-card-image">

                  <Link
                    to={`/product/${product.id}`}
                    className="vl-shop-image-link"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  {product.badge && (
                    <span className="vl-shop-card-badge">
                      {product.badge}
                    </span>
                  )}

                  {/* QUICK VIEW */}
                  <button
                    type="button"
                    className="vl-shop-quickview"
                    onClick={() => setSelectedProduct(product)}
                  >
                    QUICK VIEW
                    <ArrowUpRight size={15} />
                  </button>

                </div>

                {/* PRODUCT INFORMATION */}
                <div className="vl-shop-card-info">

                  <div>
                    <Link
                      to={`/product/${product.id}`}
                      className="vl-shop-name-link"
                    >
                      <h3>{product.name}</h3>
                    </Link>

                    <span>{product.category}</span>
                  </div>

                  <div className="vl-shop-card-price">
                    <span>
                      ${Number(product.price).toFixed(2)}
                    </span>

                    {product.oldPrice && (
                      <del>
                        ${Number(product.oldPrice).toFixed(2)}
                      </del>
                    )}
                  </div>

                </div>

              </article>
            ))}

          </div>

          {/* EMPTY STATE */}
          {filteredProducts.length === 0 && (
            <div className="vl-shop-empty">

              <h2>No products found</h2>

              <p>
                Try adjusting your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
              >
                CLEAR FILTERS
              </button>

            </div>
          )}

        </div>
      </section>

      {/* QUICK VIEW MODAL */}
      {selectedProduct && (
        <ProductQuickView
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

    </main>
  );
}

export default Shop;
