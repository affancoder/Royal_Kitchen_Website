import { Link } from "react-router-dom";
import "../css/contact.css";

function Contact() {
  return (
    <main>
      {/* CONTACT HERO SECTION */}
      <section className="royal-contact-hero">

        <div className="royal-contact-hero-overlay"></div>

        <div className="royal-contact-hero-content">

          <span className="royal-contact-hero-subtitle">
            THE ROYAL KITCHEN &amp; CATERER
          </span>

          <h1>
            Get In <span>Touch With Us</span>
          </h1>

          <p>
            Have an event to celebrate or a special dining experience in mind?
            We'd love to hear from you and make it extraordinary.
          </p>

          <Link
            to="/contact#contact-details"
            className="royal-contact-hero-button"
          >
            Contact Us
          </Link>

        </div>

      </section>
    </main>
  );
}

export default Contact;