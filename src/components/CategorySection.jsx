import { ArrowUpRight } from "lucide-react";
import "../styles/category.css";

const categories = [
  {
    id: 1,
    name: "WOMEN",
    description: "Elevated everyday wear",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    link: "#products",
  },
  {
    id: 2,
    name: "MEN",
    description: "Modern wardrobe essentials",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1000&q=85",
    link: "#products",
  },
  {
    id: 3,
    name: "ACCESSORIES",
    description: "The finishing touches",
    image:
      "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=1000&q=85",
    link: "#products",
  },
];

function CategorySection() {
  return (
    <section className="vl-category-section" id="collection">
      <div className="vl-container">

        <div className="vl-section-heading">
          <div>
            <span className="vl-section-eyebrow">
              EXPLORE OUR WORLD
            </span>

            <h2>Shop by category</h2>
          </div>

          <a href="#products" className="vl-section-link">
            VIEW ALL
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="vl-category-grid">
          {categories.map((category) => (
            <a
              href={category.link}
              className="vl-category-card"
              key={category.id}
            >
              <div className="vl-category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />

                <div className="vl-category-overlay" />

                <div className="vl-category-content">
                  <div>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>

                  <span className="vl-category-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategorySection;