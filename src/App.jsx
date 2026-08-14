import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import Tickets from "./pages/Tickets";
import Login from "./pages/login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Help from "./pages/Help";
import UpcomingEvents from "./pages/UpcomingEvents";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/upcoming-events" element={<UpcomingEvents />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
