
import { Link } from "react-router-dom";
import "../css/menu.css";

function Menu() {
  return (
    <main>

      {/* MENU HERO SECTION */}
      <section className="royal-menu-hero">

        <div className="royal-menu-hero-overlay"></div>

        <div className="royal-menu-hero-content">

          <span className="royal-menu-hero-subtitle">
            THE ROYAL KITCHEN &amp; CATERER
          </span>

          <h1>
            Explore Our <span>Royal Menu</span>
          </h1>

          <p>
            Discover exquisite flavours, signature dishes
            and culinary creations crafted for every occasion.
          </p>

          <Link to="/reservation" className="royal-menu-hero-button">
            Reserve Your Table
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Menu;