
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import "../css/footer.css";

const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();

    alert("Thank you for subscribing to Royal News Letter!");

    e.target.reset();
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            <img
              src="/images/logo/logo.png"
              alt="Royal Kitchen & Caterer"
              className="footer-logo"
            />
          </Link>

          <p>
            Elevate your senses with impeccable hospitality,
            exclusive private dining, and masterful catering.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Catering Services</Link>
          <Link to="/menu">Dining</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* EXPLORE */}
        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#location">Location</a>
          <Link to="/menu">Online</Link>
          <span>Licensed</span>
          <Link to="/terms">Terms & Policy</Link>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">
          <h4>Royal News Letter</h4>

          <form
            className="newsletter-form"
            onSubmit={handleSubscribe}
          >
            <input
              type="email"
              placeholder="Subscribe"
              aria-label="Email address"
              required
            />

            <button type="submit">Join</button>
          </form>

          {/* SOCIAL PLATFORMS */}
          <h4 className="social-title">Social Platforms</h4>

          <div className="footer-socials">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © 2026 The Royal Kitchen & Caterer.
          All Rights Reserved.
          Crafted for Regal Dining Experiences.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
