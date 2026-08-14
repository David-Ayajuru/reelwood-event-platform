import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedBanner from "../components/FeaturedBanner";
import FeaturedEvents from "../components/FeaturedEvents";
import Categories from "../components/Categories";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedBanner />
      <FeaturedEvents />
      <Categories />
      <Footer />
    </>
  );
}

export default Home;
