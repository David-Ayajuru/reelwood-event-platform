import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Reelwood</div>

      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
        <li>Home</li>
        <li>Upcoming Events</li>
        <li>Contact</li>
        <li>Help</li>
        <li>Login</li>
      </ul>
    </nav>
  );
}

export default Navbar;
