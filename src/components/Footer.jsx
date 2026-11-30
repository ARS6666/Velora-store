import "../styles/footer.css";

function Footer() {
  return (
    <footer className="vl-footer">

      <div className="vl-footer-main">

        <div className="vl-footer-brand">
          <h2>VELORA</h2>
          <p>Modern essentials. Timeless style.</p>
        </div>

        <div className="vl-footer-links">
          <div>
            <h4>SHOP</h4>
            <a href="#">New Arrivals</a>
            <a href="#">Women</a>
            <a href="#">Men</a>
          </div>

          <div>
            <h4>INFORMATION</h4>
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Shipping & Returns</a>
          </div>

          <div>
            <h4>FOLLOW</h4>
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
          </div>
        </div>

      </div>

      <div className="vl-footer-bottom">
        <span>© 2026 VELORA. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED FOR EVERYDAY LIVING.</span>
      </div>

    </footer>
  );
}

export default Footer;