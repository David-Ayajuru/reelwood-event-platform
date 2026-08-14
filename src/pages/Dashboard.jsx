import { useState } from "react";
import "./Auth.css";

const SAMPLE_ATTENDEES = [
  {
    id: "RW-7X2K9P",
    name: "Helen Chinwike",
    phone: "07065135227",
    email: "helenchinwike@gmail.com",
    datePurchased: "10 Oct 2025",
    checkedIn: false,
  },
  {
    id: "RW-3M8QLA",
    name: "David Aya",
    phone: "08123456789",
    email: "davidaya222@gmail.com",
    datePurchased: "12 Oct 2025",
    checkedIn: false,
  },
  {
    id: "RW-9T4WZB",
    name: "Grace Okon",
    phone: "08034567890",
    email: "graceokon@gmail.com",
    datePurchased: "13 Oct 2025",
    checkedIn: true,
  },
];

function Dashboard() {
  const [attendees, setAttendees] = useState(SAMPLE_ATTENDEES);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState("");

  const totalEvents = 3;
  const ticketsSold = attendees.length;
  const transactions = attendees.length * 10000;

  const filteredAttendees = attendees.filter((attendee) =>
    attendee.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleCheckIn = () => {
    if (!selectedId) {
      setMessage("Please select an attendee to check in.");
      return;
    }

    setAttendees((prev) =>
      prev.map((attendee) =>
        attendee.id === selectedId
          ? { ...attendee, checkedIn: true }
          : attendee,
      ),
    );

    setMessage("Attendee checked in successfully!");
  };

  return (
    <div className="auth-page">
      <div className="auth-card dashboard-card">
        <h1>My Dashboard</h1>

        <div className="dashboard-stats">
          <div className="stat-box">
            <p className="stat-number">{totalEvents}</p>
            <p className="stat-label">Total Events</p>
          </div>

          <div className="stat-box">
            <p className="stat-number">{ticketsSold}</p>
            <p className="stat-label">Tickets sold</p>
          </div>

          <div className="stat-box">
            <p className="stat-number">₦{transactions.toLocaleString()}</p>
            <p className="stat-label">Transactions</p>
          </div>
        </div>

        <input
          type="text"
          className="dashboard-search"
          placeholder="Search ticket ID"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="dashboard-table">
          <div className="dashboard-table-header">
            <span>Event attendee</span>
            <span>Phone number</span>
            <span>Email address</span>
            <span>Date Purchased</span>
          </div>

          {filteredAttendees.length === 0 ? (
            <p className="no-results">No attendees found.</p>
          ) : (
            filteredAttendees.map((attendee) => (
              <label
                className={`dashboard-table-row ${
                  selectedId === attendee.id ? "selected-row" : ""
                }`}
                key={attendee.id}
              >
                <span>
                  <input
                    type="radio"
                    name="selectedAttendee"
                    checked={selectedId === attendee.id}
                    onChange={() => setSelectedId(attendee.id)}
                  />
                  {attendee.name}
                  {attendee.checkedIn && (
                    <span className="checked-in-badge">Checked in</span>
                  )}
                </span>
                <span>{attendee.phone}</span>
                <span>{attendee.email}</span>
                <span>{attendee.datePurchased}</span>
              </label>
            ))
          )}
        </div>

        <button className="auth-button" onClick={handleCheckIn}>
          Check-in
        </button>

        {message && <p className="modal-message">{message}</p>}
      </div>
    </div>
  );
}

export default Dashboard;
