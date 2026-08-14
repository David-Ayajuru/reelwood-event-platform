import { useState } from "react";
import "./Auth.css";

function CreateEvent() {
  const [formData, setFormData] = useState({
    title: "",
    host: "",
    description: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    location: "",
    locationUrl: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  const [tickets, setTickets] = useState([
    { category: "Regular", price: "", maxQuantity: "" },
    { category: "VIP", price: "", maxQuantity: "" },
    { category: "Gold table", price: "", maxQuantity: "" },
    { category: "VVIP", price: "", maxQuantity: "" },
  ]);

  const [newTicketCategory, setNewTicketCategory] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0] || null);
  };

  const handleTicketChange = (index, field, value) => {
    setTickets((prev) =>
      prev.map((ticket, i) =>
        i === index ? { ...ticket, [field]: value } : ticket,
      ),
    );
  };

  const removeTicketRow = (index) => {
    setTickets((prev) => prev.filter((_, i) => i !== index));
  };

  const addTicketRow = () => {
    if (!newTicketCategory.trim()) return;

    setTickets((prev) => [
      ...prev,
      { category: newTicketCategory.trim(), price: "", maxQuantity: "" },
    ]);

    setNewTicketCategory("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.host || !formData.description) {
      setMessage("Please fill in the event title, host, and description.");
      return;
    }

    if (!formData.startDate || !formData.startTime) {
      setMessage("Please set a start date and time.");
      return;
    }

    if (!formData.location) {
      setMessage("Please enter the event location.");
      return;
    }

    if (!agreed) {
      setMessage("Please accept the terms and conditions to continue.");
      return;
    }

    setMessage("Event posted successfully!");
  };

  return (
    <div className="auth-page">
      <div className="auth-card create-event-card">
        <h1>Create Event</h1>
        <p className="auth-subtitle">
          Create your event and start selling tickets.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="create-event-grid">
            <div className="event-image-upload">
              <label htmlFor="eventImage" className="image-upload-box">
                {image ? (
                  <span>{image.name}</span>
                ) : (
                  <span>Choose file — no file chosen</span>
                )}
              </label>
              <input
                id="eventImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
              <p className="image-hint">1400px x 400px, not larger than 5mb</p>
            </div>

            <div className="event-basic-fields">
              <div className="form-group">
                <label htmlFor="title">Event title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="host">Event Host</label>
                <input
                  id="host"
                  name="host"
                  type="text"
                  value={formData.host}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Event Description</label>
                <textarea
                  id="description"
                  name="description"
                  maxLength={200}
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                />
                <p className="char-count">{formData.description.length}/200</p>
              </div>
            </div>
          </div>

          <h3 className="section-heading">Time &amp; Date</h3>

          <div className="form-row four-col">
            <div className="form-group">
              <label htmlFor="startDate">Start date</label>
              <input
                id="startDate"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="startTime">Start time</label>
              <input
                id="startTime"
                name="startTime"
                type="time"
                value={formData.startTime}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End date</label>
              <input
                id="endDate"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="endTime">End time</label>
              <input
                id="endTime"
                name="endTime"
                type="time"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row two-col">
            <div className="form-group">
              <label htmlFor="location">Event Location</label>
              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="locationUrl">Enter location url</label>
              <input
                id="locationUrl"
                name="locationUrl"
                type="text"
                value={formData.locationUrl}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row two-col">
            <div className="form-group">
              <label htmlFor="category">Event category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="Party">Party</option>
                <option value="Social">Social</option>
                <option value="Business">Business</option>
                <option value="Live Show">Live Show</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="newTicketCategory">Add ticket type</label>
              <div className="add-ticket-row">
                <input
                  id="newTicketCategory"
                  type="text"
                  placeholder="e.g. Table for 4"
                  value={newTicketCategory}
                  onChange={(e) => setNewTicketCategory(e.target.value)}
                />
                <button
                  type="button"
                  className="add-ticket-button"
                  onClick={addTicketRow}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <h3 className="section-heading">Tickets</h3>

          <div className="ticket-table">
            <div className="ticket-table-header">
              <span>Tickets category</span>
              <span>Ticket price</span>
              <span>Ticket maximum quantity</span>
              <span></span>
            </div>

            {tickets.map((ticket, index) => (
              <div className="ticket-table-row" key={index}>
                <input
                  type="text"
                  value={ticket.category}
                  onChange={(e) =>
                    handleTicketChange(index, "category", e.target.value)
                  }
                />

                <input
                  type="number"
                  placeholder="₦0"
                  value={ticket.price}
                  onChange={(e) =>
                    handleTicketChange(index, "price", e.target.value)
                  }
                />

                <input
                  type="number"
                  placeholder="0"
                  value={ticket.maxQuantity}
                  onChange={(e) =>
                    handleTicketChange(index, "maxQuantity", e.target.value)
                  }
                />

                <button
                  type="button"
                  className="remove-ticket-button"
                  onClick={() => removeTicketRow(index)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <label className="terms-row">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            I accept the terms and conditions for using this service, and hereby
            confirm I have read the Agreement.
          </label>

          <button type="submit" className="auth-button">
            Post Event
          </button>

          {message && <p className="modal-message">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
