import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Auth.css";

const TICKET_TYPES = [
  { name: "Regular", price: 10000 },
  { name: "Gold Table", price: 1500000 },
  { name: "VIP", price: 20000 },
  { name: "Platinum Table for 10", price: 2000000 },
];

function Tickets() {
  const location = useLocation();
  const eventTitle = location.state?.eventTitle || "Selected Event";

  const [counts, setCounts] = useState(
    TICKET_TYPES.reduce((acc, ticket) => {
      acc[ticket.name] = 0;
      return acc;
    }, {}),
  );

  const updateCount = (name, delta) => {
    setCounts((prev) => ({
      ...prev,
      [name]: Math.max(0, prev[name] + delta),
    }));
  };

  const total = TICKET_TYPES.reduce(
    (sum, ticket) => sum + ticket.price * counts[ticket.name],
    0,
  );

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Select Ticket</h1>
        <p className="auth-subtitle">Event: {eventTitle}</p>

        {TICKET_TYPES.map((ticket) => (
          <div key={ticket.name} className="ticket-row">
            <div>
              <p className="ticket-name">{ticket.name}</p>
              <p className="ticket-price">₦{ticket.price.toLocaleString()}</p>
            </div>

            <div className="ticket-counter">
              <button
                type="button"
                onClick={() => updateCount(ticket.name, -1)}
              >
                −
              </button>
              <span>{counts[ticket.name]}</span>
              <button type="button" onClick={() => updateCount(ticket.name, 1)}>
                +
              </button>
            </div>
          </div>
        ))}

        <p className="ticket-total">Total: ₦{total.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default Tickets;
