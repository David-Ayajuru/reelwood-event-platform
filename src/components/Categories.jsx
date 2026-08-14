import { Link } from "react-router-dom";

function Categories() {
  const categories = [
    {
      icon: "😂",
      title: "Comedy",
    },
    {
      icon: "💻",
      title: "TechTalk",
    },
    {
      icon: "👗",
      title: "Fashion",
    },
    {
      icon: "🎵",
      title: "Music",
    },
    {
      icon: "🎉",
      title: "Party",
    },
    {
      icon: "🤝",
      title: "Social",
    },
    {
      icon: "💼",
      title: "Business",
    },
    {
      icon: "🎤",
      title: "Live Show",
    },
  ];

  return (
    <section className="categories">
      <h2>Event Categories</h2>

      <div className="category-container">
        {categories.map((category, index) => (
          <Link to="/upcoming-events" className="card" key={index}>
            <div className="category-icon">{category.icon}</div>

            <h3>{category.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
