import { Link } from "react-router-dom";
import "../css/home.css";

const Home = () => {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1>
            Indulge in a <span>Royal Dining</span>
            <br />
            Experience
          </h1>

          <p>
            Where culinary mastery meets majestic hospitality
            <br />
            Savor chef-curated gourmet meals crafted for true royalty.
          </p>

          <Link to="/menu" className="hero-button">
            Order Online
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Home;