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

      {/* SECTION 2: ROYAL HERITAGE */}
      <section className="heritage-section">
        <div className="heritage-container">
          {/* IMAGE */}
          <div className="heritage-image">
            <img src="/images/banner/chef.png" alt="Royal dining experience" />
          </div>

          {/* CONTENT */}
          <div className="heritage-content">
            <span className="heritage-label">OUR STORY</span>

            <h2>
              A Legacy of
              <br />
              <span>Royal Hospitality</span>
            </h2>

            <div className="heritage-divider"></div>

            <p>
              At The Royal Kitchen & Caterer, we believe every meal should be an
              extraordinary experience. Inspired by timeless traditions and a
              passion for exceptional food, we bring together authentic
              flavours, elegant presentation and warm hospitality.
            </p>

            <p>
              From intimate dining to grand celebrations, every detail is
              thoughtfully crafted to make your moments memorable.
            </p>

            <Link to="/about" className="heritage-button">
              Discover Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE SPECIALTIES */}
      <section className="specialties-section">
        <div className="specialties-heading">
          <span className="specialties-label">OUR SPECIALTIES</span>

          <h2>
            A Taste of <span>Royalty</span>
          </h2>

          <p>
            Discover our chef's selection of delicious creations, prepared with
            passion and the finest ingredients.
          </p>
        </div>

        <div className="specialties-grid">
          {/* FOOD CARD 1 */}
          <div className="specialty-card">
            <div className="specialty-image">
              <img src="/images/food/paneer-tikka.jpg" alt="Paneer Tikka" />
            </div>

            <div className="specialty-info">
              <h3>Paneer Tikka</h3>
              <p>Perfectly marinated paneer grilled with aromatic spices.</p>
              <div className="Link"></div>
              <Link to="/menu">Explore Menu →</Link>
              <Link to="/menu">Explore Menu →</Link>
            </div>
          </div>

          {/* FOOD CARD 2 */}
          <div className="specialty-card">
            <div className="specialty-image">
              <img
                src="/images/food/chickenbiryani.jpg"
                alt="Chicken Biryani"
              />
            </div>

            <div className="specialty-info">
              <h3>Chicken Biryani</h3>
              <p>Fragrant basmati rice layered with flavorful chicken.</p>
              <Link to="/menu">Explore Menu →</Link>
            </div>
          </div>

          {/* FOOD CARD 3 */}
          <div className="specialty-card">
            <div className="specialty-image">
              <img src="/images/food/butterChicken.jpg" alt="Butter Chicken" />
            </div>

            <div className="specialty-info">
              <h3>Butter Chicken</h3>
              <p>Rich, creamy and deliciously spiced North Indian curry.</p>
              <Link to="/menu">Explore Menu →</Link>
            </div>
          </div>
        </div>

        <div className="specialties-action">
          <Link to="/menu" className="specialties-button">
            View Full Menu
          </Link>
        </div>
      </section>

      {/* SECTION 4: OUR SERVICES */}
      <section className="home-services-section">
        <div className="home-services-heading">
          <span>WHAT WE OFFER</span>
          <h2>
            Exceptional <strong>Services</strong>
          </h2>
          <p>
            From memorable dining experiences to grand celebrations, we bring
            exceptional hospitality to every occasion.
          </p>
        </div>

        <div className="home-services-grid">
          {/* SERVICE 1 */}
          <div className="home-service-card">
            <div className="home-service-image">
              <img
                src="/images/banner/restaurant-dining.jpg"
                alt="Restaurant dining"
              />
            </div>

            <div className="home-service-content">
              <h3>Restaurant Dining</h3>
              <p>
                Enjoy delicious food, elegant ambience and warm hospitality with
                every visit.
              </p>
              <Link to="/services">Explore Service →</Link>
            </div>
          </div>

          {/* SERVICE 2 */}
          <div className="home-service-card">
            <div className="home-service-image">
              <img
                src="/images/banner/catering-service.jpg"
                alt="Catering service"
              />
            </div>

            <div className="home-service-content">
              <h3>Premium Catering</h3>
              <p>
                Make your celebrations special with curated menus and
                professional catering services.
              </p>
              <Link to="/services">Explore Service →</Link>
            </div>
          </div>

          {/* SERVICE 3 */}
          <div className="home-service-card">
            <div className="home-service-image">
              <img
                src="/images/banner/event-celebration.jpg"
                alt="Event celebration"
              />
            </div>

            <div className="home-service-content">
              <h3>Event Celebrations</h3>
              <p>
                Celebrate your special moments with beautiful arrangements and
                unforgettable food.
              </p>
              <Link to="/services">Explore Service →</Link>
            </div>
          </div>
        </div>

        <div className="home-services-action">
          <Link to="/services" className="home-services-button">
            View All Services
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
