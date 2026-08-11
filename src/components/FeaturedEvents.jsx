import EventCard from "./EventCard";

function FeaturedEvents() {
  const events = [
    {
      title: "TechUp Portharcourt",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel3.jpg",
    },
    {
      title: "Singles Hangout",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel6.jpg",
    },
    {
      title: "Singles Hangout",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel5.jpg",
    },
    {
      title: "Business Conference",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel1.jpg",
    },
    {
      title: "TechUp Portharcourt",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel3.jpg",
    },
    {
      title: "Comedy Show",
      date: "03 June 2026",
      time: "06:00pm",
      location: "Opposite Port Harcourt Pleasure Park",
      image: "/reel7.jpg",
    },
  ];

  return (
    <section className="featured-events">
      <h2>Upcoming Events</h2>

      <div className="events-container">
        {events.map((event, index) => (
          <EventCard
            key={index}
            title={event.title}
            date={event.date}
            time={event.time}
            location={event.location}
            image={event.image}
          />
        ))}
      </div>

      <div className="see-more-container">
        <button className="see-more-button">See more events</button>
      </div>
    </section>
  );
}

export default FeaturedEvents;
