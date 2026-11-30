import { ArrowUpRight } from "lucide-react";
import "../styles/editorial.css";

function EditorialBanner() {
  return (
    <section className="vl-editorial">

      <div className="vl-editorial-image">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=85"
          alt="VELORA seasonal editorial"
          loading="lazy"
        />
      </div>

      <div className="vl-editorial-content">

        <span className="vl-section-eyebrow">
          THE ART OF SIMPLICITY
        </span>

        <h2>
          Designed to
          <br />
          live in.
        </h2>

        <p>
          Pieces that go beyond seasons.
          <br />
          A thoughtful approach to everyday style.
        </p>

        <a href="#collection" className="vl-editorial-link">
          DISCOVER OUR STORY
          <ArrowUpRight size={17} />
        </a>

      </div>

    </section>
  );
}

export default EditorialBanner;