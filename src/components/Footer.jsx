import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");
  const [promo, setPromo] = useState(true);
  const [message, setMessage] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("You're subscribed! Thanks for joining.");
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>Reelwood</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore dolore magna aliqua enim ad
            minim veniam.
          </p>

          <div className="social-icons">
            <span>f</span>
            <span>𝕏</span>
            <span>▶</span>
          </div>
        </div>

        <div className="footer-column">
          <h3>Business</h3>
          <p>Sponsorship</p>
          <p>Partnership</p>
          <p>Affiliate Partners</p>
          <p>Advert Placements</p>
        </div>

        <div className="footer-column">
          <h3>Events</h3>
          <p>Free events</p>
          <p>Upcoming events</p>
          <p>This week's events</p>
          <p>Events by cities</p>
        </div>

        <div className="footer-subscribe">
          <h3>Don't miss updates</h3>

          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={promo}
              onChange={(e) => setPromo(e.target.checked)}
            />
            receive promotional updates
          </label>

          <button onClick={handleSubscribe}>Subscribe To Updates</button>

          {message && <p className="subscribe-message">{message}</p>}
        </div>
      </div>

      <div className="footer-bottom">© 2026 Reelwood. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
