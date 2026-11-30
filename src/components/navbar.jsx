
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "../css/navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img
            src="/images/logo/logo.png"
            alt="Royal Kitchen & Caterer"
          />
        </Link>

        {/* NAVIGATION */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active-link" : ""}`
              }
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}

          {/* MOBILE RESERVATION BUTTON */}
          <Link
            to="/reservation"
            className="navbar-reserve mobile-reserve"
            onClick={closeMenu}
          >
            Reserve Table
          </Link>
        </nav>

        {/* DESKTOP RESERVATION BUTTON */}
        <Link
          to="/reservation"
          className="navbar-reserve desktop-reserve"
        >
          Reserve Table
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          type="button"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
