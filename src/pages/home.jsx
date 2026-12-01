import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/home.css";

import { foodData } from "../data/foodData";

// Banner Images
import chef from "../assets/banner/chef.png";
import restaurantDining from "../assets/banner/restaurant-dining.jpg";
import cateringService from "../assets/banner/catering-service.jpg";
import eventCelebration from "../assets/banner/event-celebration.jpg";

const Home = () => {
  const [activeFoodCategory, setActiveFoodCategory] = useState("All Dishes");

  const foodCategories = [
    "All Dishes",
    "Chef Specials",
    "Royale Biryani",
    "Imperial Dessert",
    "Spicy Curries",
    "Exquisite Catering & Platters",
  ];

  const filteredFoods = foodData.filter((food) => {
    if (activeFoodCategory === "All Dishes") {
      return food.type === "veg" || food.type === "non-veg";
    }

    return food.category === activeFoodCategory;
  });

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
          <div className="heritage-image">
            <img src={chef} alt="Royal dining experience" />
          </div>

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

      {/* SECTION 3: UNRIVALED HOSPITALITY */}
      <section className="hospitality-section">
        <div className="hospitality-heading">
          <span className="hospitality-eyebrow">Unrivaled Hospitality</span>

          <h2>
            Tailored Culinary Royalty
            <br />
            For Your Grand Events
          </h2>

          <div className="hospitality-divider"></div>

          <p>
            Whether an intimate private dining experience or a lavish wedding
            banquet of 1000+ guests, our master chefs and globe-trotter staff
            curate unforgettable moments.
          </p>
        </div>

        <div className="hospitality-grid">
          {/* CARD 1 */}
          <div className="hospitality-card">
            <div className="hospitality-icon">
              <span>⚒</span>
            </div>

            <span className="hospitality-category">In-House Fine Dining</span>

            <h3>
              Private Chef &amp;
              <br />
              Table Reservations
            </h3>

            <p>
              Exclusive dining in our VIP private chambers or your estate.
              Features custom multi-course menus crafted by our master chef
              paired with vintage wines by expert sommeliers.
            </p>

            <Link to="/reservation" className="hospitality-button">
              Reserve Private Suite
            </Link>
          </div>

          {/* CARD 2 */}
          <div className="hospitality-card">
            <div className="hospitality-icon">
              <span>♥</span>
            </div>

            <span className="hospitality-category">Grand Celebrations</span>

            <h3>
              Grand Wedding &amp;
              <br />
              Event Catering
            </h3>

            <p>
              Turn your dream wedding into a royal feast. Custom multi-cuisine
              menus, live interactive cooking stations, carved ice sculptures,
              and silver banquet plating.
            </p>

            <Link to="/services" className="hospitality-button featured">
              Planning Wedding Feast
            </Link>
          </div>

          {/* CARD 3 */}
          <div className="hospitality-card">
            <div className="hospitality-icon">
              <span>▤</span>
            </div>

            <span className="hospitality-category">VIP Corporate</span>

            <h3>
              Corporate Banquets
              <br />
              &amp; Galas
            </h3>

            <p>
              High-profile executive dinners, product launches, and gala award
              nights. Impeccable timing, branded gourmet platters, and discreet
              executive service.
            </p>

            <Link to="/contact" className="hospitality-button">
              Request Corporate Quest
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: ROYAL KITCHEN STATISTICS */}
      <section className="royal-stats-section">
        <div className="royal-stats-grid">
          <div className="royal-stat">
            <h2>
              4.9 <span>★</span>
            </h2>
            <p>2,400+ Royal Guests</p>
          </div>

          <div className="royal-stat">
            <h2>
              35 <span>+</span>
            </h2>
            <p>MasterChefs</p>
          </div>

          <div className="royal-stat">
            <h2>
              100<span>%</span>
            </h2>
            <p>Organic &amp; Artisanal</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: ROYAL EXPERIENCE HIGHLIGHTS */}
      <section className="royal-highlights-section">
        <div className="royal-highlights-grid">
          {/* CARD 1 */}
          <div className="royal-highlight-card">
            <div className="royal-highlight-icon">★</div>
            <h3>Imperial Ambiance</h3>
            <p>
              Step into a realm of timeless elegance with crystal chandeliers,
              hand-carved furnishings, and exquisite design.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="royal-highlight-card">
            <div className="royal-highlight-icon">▤</div>
            <h3>Chef-Curated Dishes</h3>
            <p>
              Experience exquisite culinary artistry, using select ingredients
              and recipes that blend heritage recipes with modern culinary art.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="royal-highlight-card">
            <div className="royal-highlight-icon">♛</div>
            <h3>Bespoke Royal Catering</h3>
            <p>
              Transform your grand celebrations into regal spectacles with
              attentive service and custom-crafted lavish menus.
            </p>
          </div>

          {/* CARD 4 */}
          <div className="royal-highlight-card">
            <div className="royal-highlight-icon">♜</div>
            <h3>Handpicked Reserve Cellar</h3>
            <p>
              Complement your meal with rare vintage wines and hand-selected
              premium collections curated by master sommeliers.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: SIGNATURE CULINARY DELIGHTS */}
      <section className="signature-section">
        <div className="signature-heading">
          <span className="signature-badge">★ A Feast Fit For Royalty</span>

          <h2>
            Our Signature Culinary
            <br />
            Delights
          </h2>

          <div className="signature-divider"></div>

          <p>
            Handcrafted using gold-leaf accents, saffron infusions, artisanal
            cuts, and organic heritage spices.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="signature-categories">
          {foodCategories.map((category) => (
            <button
              key={category}
              className={`signature-category ${
                activeFoodCategory === category ? "active" : ""
              } ${
                category === "Exquisite Catering & Platters"
                  ? "signature-category-wide"
                  : ""
              }`}
              onClick={() => setActiveFoodCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* DYNAMIC FOOD CARDS */}
        <div className="signature-food-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div className="signature-food-card" key={food.id}>
                <div className="signature-food-image">
                  <img src={food.image} alt={food.name} />

                  {food.featured && (
                    <span className="signature-food-star">★</span>
                  )}
                </div>

                <div className="signature-food-content">
                  <div className="signature-food-title">
                    <h3>{food.name}</h3>

                    <Link to="/menu">View More</Link>
                  </div>

                  <p>{food.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="signature-empty">
              No items available in this category.
            </p>
          )}
        </div>
      </section>

      {/* SECTION 7: ROYAL KITCHEN STATISTICS */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-heading">
            <span>OUR LEGACY IN NUMBERS</span>
            <h2>
              Excellence Beyond <span>Numbers</span>
            </h2>
            <p>A tradition of quality, passion and royal hospitality.</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">
                10<span>+</span>
              </div>
              <h3>Years of Excellence</h3>
              <p>Dedicated to exceptional culinary experiences</p>
            </div>

            <div className="stat-card">
              <div className="stat-number">
                500<span>+</span>
              </div>
              <h3>Events Catered</h3>
              <p>Making every celebration truly memorable</p>
            </div>

            <div className="stat-card">
              <div className="stat-number">
                1000<span>+</span>
              </div>
              <h3>Happy Customers</h3>
              <p>Building lasting relationships through food</p>
            </div>

            <div className="stat-card">
              <div className="stat-number">
                50<span>+</span>
              </div>
              <h3>Signature Dishes</h3>
              <p>Crafted with passion and finest ingredients</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: OUR SERVICES */}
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
              <img src={restaurantDining} alt="Restaurant dining" />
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
              <img src={cateringService} alt="Catering service" />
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
              <img src={eventCelebration} alt="Event celebration" />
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

      {/* OUR HERITAGE & CRAFT */}
      <section className="royal-heritage-section" id="royal-heritage">
        <div className="royal-heritage-container">
          <div className="royal-heritage-heading">
            <span className="royal-heritage-eyebrow">
              OUR HERITAGE &amp; CRAFT
            </span>

            <h2 className="royal-heritage-title">
              Crafting Culinary Royalty
              <span> Since 2012</span>
            </h2>

            <div className="royal-heritage-divider">
              <span>✦</span>
            </div>

            <p className="royal-heritage-tagline">
              Creating Memorable Culinary Experiences
            </p>
          </div>

          <div className="royal-heritage-content">
            <div className="royal-heritage-item">
              <span className="royal-heritage-number">01</span>

              <h3>The Art of Fine Dining</h3>

              <p>
                Discover the perfect blend of culinary creativity, authentic
                flavours and elegant presentation. Every experience is
                thoughtfully crafted to make every occasion memorable.
              </p>
            </div>

            <div className="royal-heritage-item">
              <span className="royal-heritage-number">02</span>

              <h3>Our Commitment to Culinary Excellence</h3>

              <p>
                From carefully selected ingredients to exceptional preparation,
                we believe every detail matters. Our passion for quality and
                hospitality defines everything we create.
              </p>
            </div>
          </div>

          <div className="royal-heritage-bottom">
            <span>YOUR TABLE AWAITS</span>

            <Link to="/reservation" className="royal-heritage-link">
              Experience Royal Dining <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
