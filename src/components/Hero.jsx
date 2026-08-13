import { useState } from "react";

function Hero() {
  const [step, setStep] = useState("create");

  const [eventName, setEventName] = useState("");

  const [tickets, setTickets] = useState({
    regular: 0,
    gold: 0,
    vip: 0,
    platinum: 0,
  });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [ticketId, setTicketId] = useState("");

  const ticketTypes = {
    regular: {
      name: "Regular",
      price: 10000,
    },
    gold: {
      name: "Gold Table",
      price: 1500000,
    },
    vip: {
      name: "VIP",
      price: 20000,
    },
    platinum: {
      name: "Platinum Table for 10",
      price: 2000000,
    },
  };

  // FIRST SCREEN
  const handleCreateEvent = () => {
    if (!eventName.trim()) {
      alert("Please enter your event name.");
      return;
    }

    setStep("tickets");
  };

  // PLUS / MINUS
  const updateQuantity = (type, amount) => {
    setTickets((current) => ({
      ...current,
      [type]: Math.max(0, current[type] + amount),
    }));
  };

  // TOTAL NUMBER OF TICKETS
  const selectedTickets = Object.keys(tickets).reduce(
    (total, type) => total + tickets[type],
    0,
  );

  // TICKET PRICE
  const ticketTotal = Object.keys(tickets).reduce(
    (total, type) => total + tickets[type] * ticketTypes[type].price,
    0,
  );

  const serviceCharge = selectedTickets > 0 ? 100 : 0;

  const finalTotal = ticketTotal + serviceCharge;

  // BUY NOW
  const handleBuyNow = () => {
    if (selectedTickets === 0) {
      alert("Please select at least one ticket.");
      return;
    }

    setStep("details");
  };

  // CUSTOMER DETAILS
  const handleContinueToPayment = () => {
    if (!firstName || !lastName || !email || !phone) {
      alert("Please fill in all your details.");
      return;
    }

    setStep("payment");
  };

  // PAYMENT
  const handlePayment = () => {
    const newTicketId =
      "RW-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    setTicketId(newTicketId);
    setStep("success");
  };

  // START AGAIN
  const resetTicket = () => {
    setEventName("");

    setTickets({
      regular: 0,
      gold: 0,
      vip: 0,
      platinum: 0,
    });

    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setTicketId("");

    setStep("create");
  };

  return (
    <section className="hero">
      <div className="hero-box">
        {/* =========================
            1. CREATE EVENT SCREEN
        ========================== */}
        {step === "create" && (
          <>
            <h1>Create Event Tickets with few clicks</h1>

            <p>Create and manage tickets for your event with ease.</p>

            <input
              type="text"
              placeholder="What's the name of your event?"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />

            <button onClick={handleCreateEvent}>Create Event Tickets</button>
          </>
        )}

        {/* =========================
            2. SELECT TICKET SCREEN
        ========================== */}
        {step === "tickets" && (
          <>
            <h2>Select Ticket</h2>

            <p>
              Event: <strong>{eventName}</strong>
            </p>

            {Object.keys(ticketTypes).map((type) => (
              <div
                key={type}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px 0",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <div>
                  <strong>{ticketTypes[type].name}</strong>

                  <div>₦{ticketTypes[type].price.toLocaleString()}</div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => updateQuantity(type, -1)}
                  >
                    −
                  </button>

                  <span>{tickets[type]}</span>

                  <button type="button" onClick={() => updateQuantity(type, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))}

            <h3>Total: ₦{ticketTotal.toLocaleString()}</h3>

            <button onClick={handleBuyNow}>Buy Now</button>
          </>
        )}

        {/* =========================
            3. CUSTOMER DETAILS
        ========================== */}
        {step === "details" && (
          <>
            <h2>Ticket Information</h2>

            <p>Your ticket information will be sent to your email address.</p>

            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <h2>Ticket Order</h2>

            {Object.keys(ticketTypes).map(
              (type) =>
                tickets[type] > 0 && (
                  <p key={type}>
                    {tickets[type]} × {ticketTypes[type].name}
                    {" — "}₦
                    {(tickets[type] * ticketTypes[type].price).toLocaleString()}
                  </p>
                ),
            )}

            <p>Service Charge: ₦{serviceCharge.toLocaleString()}</p>

            <p>Discount: ₦0</p>

            <h3>Final Total: ₦{finalTotal.toLocaleString()}</h3>

            <button onClick={handleContinueToPayment}>Make Payment</button>
          </>
        )}

        {/* =========================
            4. PAYMENT
        ========================== */}
        {step === "payment" && (
          <>
            <h2>Payment</h2>

            <p>{email}</p>

            <h2>₦{finalTotal.toLocaleString()}</h2>

            <button onClick={handlePayment}>
              Pay ₦{finalTotal.toLocaleString()}
            </button>

            <button onClick={() => setStep("details")}>Back</button>
          </>
        )}

        {/* =========================
            5. SUCCESS
        ========================== */}
        {step === "success" && (
          <>
            <h2>✓</h2>

            <h2>Payment Successful</h2>

            <p>
              Your ticket for <strong>{eventName}</strong> has been successfully
              created.
            </p>

            <p>
              Ticket ID: <strong>{ticketId}</strong>
            </p>

            <p>Your ticket information will be sent to:</p>

            <p>
              <strong>{email}</strong>
            </p>

            <button onClick={resetTicket}>Create Another Ticket</button>
          </>
        )}
      </div>
    </section>
  );
}

export default Hero;
