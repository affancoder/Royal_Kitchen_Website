import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  ChefHat,
  Heart,
  Building2,
  Utensils,
  Star,
  Martini,
  CalendarDays,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import "../css/home.css";

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("All Dishes");

  const services = [
    {
      icon: <Utensils />,
      label: "In-Home Fine Dining",
      title: "Private Chef & Table Reservations",
      description:
        "Exclusive dining in our VIP private chambers or your estate. Features custom multi-course menus crafted by our master chefs paired with vintage wines by our sommeliers.",
      button: "Reserve Private Suite",
      path: "/reservation",
    },
    {
      icon: <Heart />,
      label: "Grand Celebrations",
      title: "Grand Wedding & Event Catering",
      description:
        "Turn your dream wedding into a regal feast. Custom multi-cuisine menus, live interactive cooking stations, curated ice sculptures, and silver banquet plating.",
      button: "Planning Wedding Feast",
      path: "/services",
    },
    {
      icon: <Building2 />,
      label: "VIP Corporate",
      title: "Corporate Banquets & Galas",
      description:
        "High-profile executive dinners, product launches, and gala award nights. Impeccable timing, branded gourmet platters, and discreet executive service.",
      button: "Request Corporate Quote",
      path: "/services",
    },
  ];

  const experiences = [
    {
      icon: <Star />,
      title: "Imperial Ambiance",
      description:
        "Step into a realm of regal elegance accented with crystal chandeliers, hand-carved furnishings, and opulent lighting.",
    },
    {
      icon: <ChefHat />,
      title: "Chef-Curated Dishes",
      description:
        "Experience exclusive culinary artistry, where handcrafted exquisite recipes bring heritage recipes to your table.",
    },
    {
      icon: <Crown />,
      title: "Bespoke Royal Catering",
      description:
        "Our bespoke and collaborative royal banquets will let the silver service and custom cuisine feel more exclusive.",
    },
    {
      icon: <Martini />,
      title: "Handpicked Reserve Cellar",
      description:
        "Discover premium selections, rare wines and handcrafted beverages curated by our master mixologists.",
    },
  ];

  const dishes = [
    {
      name: "Dum Biryani",
      category: "Royal Biryani",
      image: "/images/food/dum-biryani.jpg",
      description:
        "Aged basmati rice slow-cooked with aromatic spices, tender meat, and a swirl of the finest hand-picked herbs.",
    },
    {
      name: "Veg Momo",
      category: "All Dishes",
      image: "/images/food/veg-momo.jpg",
      description:
        "Veg Momos are steamed dumplings of Nepali and Tibetan origin, featuring a soft all-purpose flour dough and a savory filling.",
    },
  ];

  const categories = [
    "All Dishes",
    "Chef Specials",
    "Royal Biryani",
    "Imperial Dessert",
    "Spicy Curries",
    "Exquisite Catering & Platters",
  ];

  const filteredDishes =
    activeCategory === "All Dishes" || activeCategory === "Chef Specials"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  return (
    <div className="home-page">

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

          <Link to="/menu" className="gold-button hero-button">
            Order Online
          </Link>
        </div>
      </section>

      {/* ROYAL HERITAGE */}
      <section className="heritage-section section-container">
        <div className="heritage-content">
          <span className="section-badge">
            <Crown size={13} /> Royal Heritage
          </span>

          <h2 className="script-heading">
            Crafting Culinary
            <br />
            <span>Royalty Since 2012</span>
          </h2>

          <p>
            Where culinary history meets majestic hospitality. Our story is
            one of a single vision to redefine fine dining heritage and a
            royal taste. Season chef-curated gourmet meals crafted for true
            royalty.
          </p>

          <p>
            High-cal chef card tendering floating stats
            Bouquets (25% Exclusive, 50,000+ Regal Guests
            Served, 100% Organic Sourcing exclusive director
            tours and 50+ golden Chefs
          </p>

          <Link to="/about" className="gold-button small-button">
            The Royal Journey <ArrowRight size={13} />
          </Link>
        </div>

        <div className="heritage-image">
          <img
            src="/images/gallery/chef-cooking.jpg"
            alt="Royal Kitchen master chef preparing a gourmet dish"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-container">
        <div className="section-heading">
          <span className="gold-subtitle">Unrivaled Hospitality</span>
          <h2>
            Tailored Culinary Royalty
            <br />
            For Your Grand Events
          </h2>
          <p>
            Whether an intimate private dining experience or a lavish wedding
            banquet of 1,000+ guests, our master chefs and silver staff
            curate unforgettable moments.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="card-icon">{service.icon}</div>

              <span className="card-label">{service.label}</span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link to={service.path} className="outline-gold-button">
                {service.button}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* STATISTICS */}
      <section className="stats-section section-container">
        <div className="stat-item">
          <h2>4.9 <Star size={17} fill="currentColor" /></h2>
          <p>2,400+ Royal Guests</p>
        </div>

        <div className="stat-item">
          <h2>35+</h2>
          <p>Master Chefs</p>
        </div>

        <div className="stat-item">
          <h2>100%</h2>
          <p>Organic & Artisanal</p>
        </div>
      </section>

      {/* LUXURY EXPERIENCES */}
      <section className="experience-section section-container">
        <div className="experience-grid">
          {experiences.map((item, index) => (
            <div className="experience-card" key={index}>
              <div className="card-icon">{item.icon}</div>
              <h3 className="script-heading">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="signature-section section-container">
        <div className="section-heading">
          <span className="section-badge">
            <Star size={12} /> A Feast Fit For Royalty
          </span>

          <h2>
            Our Signature Culinary
            <br />
            Delights
          </h2>

          <p>
            Handcrafted using golden-brown selections, saffron infusions,
            timeless cuts, and organic heritage spices.
          </p>
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "category-active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {filteredDishes.length > 0 ? (
            filteredDishes.map((dish, index) => (
              <div className="dish-card" key={index}>
                <div className="dish-image">
                  <img src={dish.image} alt={dish.name} />
                  <span className="dish-star">
                    <Star size={15} />
                  </span>
                </div>

                <div className="dish-info">
                  <div className="dish-title-row">
                    <h3 className="script-heading">{dish.name}</h3>
                    <Link to="/menu" className="view-more">
                      View More
                    </Link>
                  </div>

                  <p>{dish.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-dishes">
              More royal delicacies coming soon.
            </p>
          )}
        </div>
      </section>

      {/* ROYAL LEGACY */}
      <section className="legacy-section section-container">
        <div className="section-heading">
          <span className="section-badge">
            <Crown size={12} /> Our Heritage & Craft
          </span>

          <h2 className="script-heading">
            A Legacy of Royal Dining &
            <br />
            <span>Culinary Excellence</span>
          </h2>

          <div className="heading-underline"></div>
        </div>

        <div className="legacy-grid">
          <div className="legacy-card">
            <span>Pillar I</span>
            <h3>Imperial History</h3>
            <p>
              Our tradition of exceptional hospitality and
              culinary excellence defines our heritage.
            </p>
          </div>

          <div className="legacy-card">
            <span>Pillar II</span>
            <h3>Master Chefs</h3>
            <p>
              Highly skilled chefs bring decades of experience
              and passion to every dish.
            </p>
          </div>

          <div className="legacy-card">
            <span>Pillar III</span>
            <h3>Uncompromised Royalty</h3>
            <p>
              An uncompromising commitment to quality,
              elegance, and exceptional service.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
