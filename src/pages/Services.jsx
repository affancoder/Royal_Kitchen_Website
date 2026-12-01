import { Link } from "react-router-dom";
import "../css/services.css";

function Services() {
  return (
    <main>
      {/* SERVICES HERO SECTION */}
      <section className="royal-services-hero">

        <div className="royal-services-hero-overlay"></div>

        <div className="royal-services-hero-content">

          <span className="royal-services-hero-subtitle">
            THE ROYAL KITCHEN &amp; CATERER
          </span>

          <h1>
            Experience Our <span>Royal Services</span>
          </h1>

          <p>
            From elegant dining to grand celebrations, discover
            exceptional catering and hospitality crafted for every occasion.
          </p>

          <Link
            to="/services#our-services"
            className="royal-services-hero-button"
          >
            Explore Our Services
          </Link>

        </div>

      </section>
    </main>
  );
}

export default Services;
