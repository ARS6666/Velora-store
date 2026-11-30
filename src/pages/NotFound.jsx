
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import "../styles/not-found.css";

function NotFound() {
  return (
    <main className="vl-notfound">
      <div className="vl-notfound-content">
        <span className="vl-notfound-label">VELORA — PAGE NOT FOUND</span>

        <h1>404</h1>

        <div className="vl-notfound-divider" />

        <h2>This page is out of style.</h2>

        <p>
          The page you're looking for may have been moved,
          removed, or never existed.
        </p>

        <div className="vl-notfound-actions">
          <Link to="/" className="vl-notfound-primary">
            <ShoppingBag size={17} />
            Back to Home
          </Link>

          <Link to="/shop" className="vl-notfound-secondary">
            Explore Collection
            <ArrowLeft size={16} />
          </Link>
        </div>

        <span className="vl-notfound-footer">
          DISCOVER YOUR OWN STYLE
        </span>
      </div>
    </main>
  );
}

export default NotFound;
