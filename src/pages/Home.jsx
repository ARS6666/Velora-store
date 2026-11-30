import { ArrowUpRight } from "lucide-react";

import AnnouncementBar from "../components/AnnouncementBar";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import EditorialBanner from "../components/EditorialBanner";
import Newsletter from "../components/Newsletter";

import "../styles/home.css";

function Home() {
  return (
    <main className="vl-home">

      <AnnouncementBar />

      {/* HERO */}
      <section className="vl-hero">

        <div className="vl-hero-image">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=85"
            alt="Modern fashion collection"
          />
        </div>

        <div className="vl-hero-content">

          <span className="vl-hero-label">
            THE NEW COLLECTION — 2026
          </span>

          <h1>
            LESS.
            <br />
            BUT BETTER.
          </h1>

          <p>
            Thoughtfully designed essentials.
            <br />
            Made to become part of your everyday.
          </p>

          <a href="#collection" className="vl-hero-cta">
            DISCOVER COLLECTION
            <ArrowUpRight size={17} />
          </a>

        </div>

        <div className="vl-hero-bottom">
          <span>01 — 03</span>
          <span className="vl-hero-bottom-center">
            MODERN ESSENTIALS
          </span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>

      {/* CATEGORIES */}
      <CategorySection />

      {/* PRODUCTS */}
      <FeaturedProducts />

      {/* EDITORIAL */}
      <EditorialBanner />

      {/* NEWSLETTER */}
      <Newsletter />

    </main>
  );
}

export default Home;