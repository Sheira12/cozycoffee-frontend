import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-container">
      <nav className="navbar">
        <h1 className="logo">☕ Cozy Coffee</h1>

        <div className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? "✖" : "☰"}
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {["/", "/menu", "/reservation", "/feedback", "/contact"].map((path, i) => (
            <li key={i}>
              <Link
                to={path}
                onClick={closeMenu}
                className={location.pathname === path ? "active" : ""}
              >
                {path === "/"
                  ? "Home"
                  : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
