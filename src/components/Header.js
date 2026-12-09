import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../images/logo.svg";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="Little Lemon Home">
          <img src={logo} alt="Little Lemon logo" className="logo-img" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          &#9776;
        </button>

        <nav aria-label="Primary navigation">
          <ul
            id="primary-navigation"
            className={`nav-list ${menuOpen ? "open" : ""}`}
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <a
                href="#specials"
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Menu
              </a>
            </li>
            <li>
              <NavLink
                to="/booking"
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                Reservations
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
