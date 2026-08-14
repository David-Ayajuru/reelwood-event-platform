import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        Reelwood
      </Link>

      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/create-event" onClick={closeMenu}>
            Create Event
          </Link>
        </li>

        <li>
          <Link to="/upcoming-events" onClick={closeMenu}>
            Upcoming Events
          </Link>
        </li>

        <li>
          <Link to="/dashboard" onClick={closeMenu}>
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>
        </li>

        <li>
          <Link to="/help" onClick={closeMenu}>
            Help
          </Link>
        </li>

        <li>
          <Link to="/login" onClick={closeMenu}>
            Login
          </Link>
        </li>

        <li>
          <Link to="/register" onClick={closeMenu}>
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
