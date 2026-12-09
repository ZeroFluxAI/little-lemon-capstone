import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-heading">Little Lemon</h3>
          <p>Authentic Mediterranean dining in the heart of Chicago.</p>
        </div>

        <div>
          <h3 className="footer-heading">Navigation</h3>
          <ul className="footer-list">
            <li><Link to="/">Home</Link></li>
            <li><a href="#specials">Menu</a></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-list">
            <li>123 Lemon Grove Ave, Chicago, IL</li>
            <li>(312) 555-0199</li>
            <li>reservations@littlelemon.example</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
