import { Link } from "react-router-dom";

function EventCard({ title, date, time, location, image }) {
  return (
    <div className="event-card">
      <img src={image} alt={title} />

      <div className="event-time">
        <span>◷ {time}</span>
        <span>▣ {date}</span>
      </div>

      <div className="event-card-content">
        <h3>{title}</h3>

        <p className="event-location">📍 {location}</p>

        <Link
          to="/tickets"
          state={{ eventTitle: title }}
          className="ticket-button"
        >
          Grab a Ticket
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
