import { Link } from "react-router-dom";
import "../css/about.css";

function About() {
  return (
    <main>
      {/* ABOUT US HERO SECTION */}
      <section className="royal-about-hero">

        <div className="royal-about-hero-overlay"></div>

        <div className="royal-about-hero-content">

          <span className="royal-about-hero-subtitle">
            THE ROYAL KITCHEN &amp; CATERER
          </span>

          <h1>
            Discover Our <span>Royal Story</span>
          </h1>

          <p>
            A passion for exceptional cuisine, timeless hospitality
            and unforgettable dining experiences.
          </p>

          <Link
            to="/about#our-story"
            className="royal-about-hero-button"
          >
            Explore Our Story
          </Link>

        </div>

      </section>
    </main>
  );
}

export default About;