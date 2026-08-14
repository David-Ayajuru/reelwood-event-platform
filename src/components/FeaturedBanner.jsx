import { Link } from "react-router-dom";

function FeaturedBanner() {
  return (
    <section className="featured-banner">
      <div className="featured-content">
        <div className="featured-info">
          <h2>TechUp Portharcourt</h2>

          <div className="featured-details">
            <span>🕐 06:00PM</span>
            <span>📅 03 June 2026</span>
          </div>

          <p className="featured-location">
            📍 Opposite Portharcourt Pleasure Park
            <br />
            behind bori camp, portharcourt, Rivers state
          </p>

          <Link
            to="/tickets"
            state={{ eventTitle: "TechUp Portharcourt" }}
            className="book-btn"
          >
            Book A Spot
          </Link>
        </div>

        <div className="countdown">
          <div className="time-box">
            <strong>03</strong>
          </div>

          <span className="colon">:</span>

          <div className="time-box">
            <strong>32</strong>
          </div>

          <span className="colon">:</span>

          <div className="time-box">
            <strong>10</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedBanner;
