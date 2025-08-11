import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

import nn from "./images/nn.webp";
import villa1 from "./images/Villa1.jpg";
import villa2 from "./images/villa2.jpg";
import villa3 from "./images/villa3.jpg";
import villa4 from "./images/villa4.jpg";
import villa5 from "./images/villa5.jpg";
import villa6 from "./images/villa6.jpg";
import villa7 from "./images/villa7.jpg";
import villa8 from "./images/villa8.jpg";
import villa9 from "./images/villa9.jpg";
import villa10 from "./images/villa10.jpg";
import villa11 from "./images/villa11.jpg";
import villa12 from "./images/villa12.jpg";

const productsData = [
  {
    title: "Modern 2BHK Flat",
    price: "₹45,00,000",
    location: "Pune, Maharashtra",
    image: villa1,
    link: "products.html",
    category: "Apartment",
  },
  {
    title: "Luxury Villa",
    price: "₹1,25,00,000",
    location: "Goa, India",
    image: villa2,
    link: "products.html",
    category: "Villa",
  },
  {
    title: "Residential Plot",
    price: "₹25,00,000",
    location: "Noida, Uttar Pradesh",
    image: villa3,
    link: "products.html",
    category: "Plot",
  },
  {
    title: "3BHK Apartment",
    price: "₹65,00,000",
    location: "Chennai, Tamil Nadu",
    image: villa4,
    link: "products.html",
    category: "Apartment",
  },
  {
    title: "Garden Villa",
    price: "₹1,80,00,000",
    location: "Hyderabad, Telangana",
    image: villa5,
    link: "products.html",
    category: "Villa",
  },
  {
    title: "Modern Duplex",
    price: "₹95,00,000",
    location: "Bangalore, Karnataka",
    image: villa6,
    link: "products.html",
    category: "Duplex",
  },
  {
    title: "Eco Farmhouse",
    price: "₹70,00,000",
    location: "Munnar, Kerala",
    image: villa7,
    link: "products.html",
    category: "Farmhouse",
  },
  {
    title: "Family Bungalow",
    price: "₹88,00,000",
    location: "Bhopal, Madhya Pradesh",
    image: villa8,
    link: "products.html",
    category: "Bungalow",
  },
  {
    title: "2BHK Apartment",
    price: "₹40,00,000",
    location: "Kolkata, West Bengal",
    image: villa9,
    link: "products.html",
    category: "Apartment",
  },
  {
    title: "Studio Apartment",
    price: "₹35,00,000",
    location: "Mumbai, Maharashtra",
    image: villa10,
    link: "products.html",
    category: "Apartment",
  },
  {
    title: "Hill View Cottage",
    price: "₹55,00,000",
    location: "Manali, Himachal Pradesh",
    image: villa11,
    link: "products.html",
    category: "Cottage",
  },
  {
    title: "Spacious Row House",
    price: "₹78,00,000",
    location: "Ahmedabad, Gujarat",
    image: villa12,
    link: "products.html",
    category: "Row House",
  },
];

const carouselImages = [
  { src: nn, alt: "Banner 1" },
  { src: villa2, alt: "Banner 2" },
  { src: villa12, alt: "Banner 3" },
  { src: villa11, alt: "Banner 4" },
];

const testimonials = [
  {
    icon: "🌟",
    text: '“BrickByte made buying our first home so easy and stress-free. Highly recommended!”',
    name: "Siva",
    location: "Chennai, Tamilnadu",
  },
  {
    icon: "🏡",
    text: '“Excellent service and trustworthy agents. Found my dream villa with BrickByte!”',
    name: "Kumar",
    location: "Bangalore, Karnataka",
  },
  {
    icon: "🚀",
    text: '“Fast, reliable, and transparent. I sold my property within a week!”',
    name: "Sekar",
    location: "Delhi",
  },
];

const whyChoose = [
  {
    icon: "🏆",
    title: "Trusted Listings",
    desc: "All properties are verified and regularly updated for your peace of mind.",
  },
  {
    icon: "💡",
    title: "Expert Guidance",
    desc: "Our experienced agents help you every step of the way, from search to settlement.",
  },
  {
    icon: "🔒",
    title: "Secure & Transparent",
    desc: "We ensure a safe, transparent, and hassle-free property transaction experience.",
  },
];

function parsePrice(priceStr) {
  return Number(priceStr.replace(/[^0-9]/g, ""));
}

function getUniqueCategories(products) {
  return Array.from(new Set(products.map((p) => p.category)));
}

function App() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const goTo = (idx) => setCarouselIdx(idx);
  const prev = () =>
    setCarouselIdx((prevIdx) =>
      prevIdx === 0 ? carouselImages.length - 1 : prevIdx - 1
    );
  const next = () =>
    setCarouselIdx((prevIdx) =>
      prevIdx === carouselImages.length - 1 ? 0 : prevIdx + 1
    );

  const filteredProducts = productsData
    .filter((p) => category === "all" || p.category === category)
    .sort((a, b) => {
      if (sortBy === "name") return a.title.localeCompare(b.title);
      if (sortBy === "price") return parsePrice(a.price) - parsePrice(b.price);
      return 0;
    });

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-lg">
        <div className="container">
          <a className="navbar-brand" href="#">
            BrickByte
          </a>
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a href="index.html" className="nav-link active">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a href="products.html" className="nav-link">
                  Products
                </a>
              </li>
              <li className="nav-item">
                <a href="contact.html" className="nav-link">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a href="login.html" className="nav-link">
                  Login
                </a>
              </li>
            </ul>
            <form className="d-flex ms-3" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Carousel */}
      <div
        className="carousel slide"
        style={{ marginTop: "56px", position: "relative" }}
      >
        <div className="carousel-indicators">
          {carouselImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={idx === carouselIdx ? "active" : ""}
              aria-current={idx === carouselIdx ? "true" : undefined}
              onClick={() => goTo(idx)}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                margin: "0 4px",
                border: "none",
                background: idx === carouselIdx ? "#333" : "#ccc",
              }}
            ></button>
          ))}
        </div>
        <div className="carousel-inner">
          {carouselImages.map((img, idx) => (
            <div
              className={`carousel-item${idx === carouselIdx ? " active" : ""}`}
              key={img.src}
              style={{ display: idx === carouselIdx ? "block" : "none" }}
            >
              <img
                src={img.src}
                className="d-block w-100 img-fluid"
                alt={img.alt}
              />
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          onClick={prev}
          style={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
          }}
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          onClick={next}
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
          }}
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Why Choose Us */}
      <section className="why-choose-us py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Why Choose BrickByte?</h2>
          <div className="row text-center">
            {whyChoose.map((item) => (
              <div className="col-md-4 mb-4" key={item.title}>
                <div className="p-4 shadow-sm rounded bg-white h-100 why-card">
                  <span
                    className="why-icon mb-3 d-block text-primary"
                    style={{ fontSize: "2rem" }}
                  >
                    {item.icon}
                  </span>
                  <h5 className="mb-2">{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Featured Properties</h2>
        <div className="row mb-4">
          <div className="col-md-6">
            <label htmlFor="categoryFilter" className="me-2">
              Filter by Category:
            </label>
            <select
              id="categoryFilter"
              className="form-select d-inline-block w-auto"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All</option>
              {getUniqueCategories(productsData).map((cat) => (
                <option value={cat} key={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6 text-end">
            <label htmlFor="sortSelect" className="me-2">
              Sort by:
            </label>
            <select
              id="sortSelect"
              className="form-select d-inline-block w-auto"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>
        <div id="category-list">
          <div className="row">
            {filteredProducts.map((product) => (
              <div className="col-md-4 mb-3" key={product.title}>
                <div className="card">
                  <img
                    src={product.image}
                    className="card-img-top img-fluid"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">
                      {product.price} - {product.location}
                    </p>
                    <a href={product.link} className="btn btn-primary">
                      View Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center">
          <li className="page-item active">
            <a className="page-link" href="#">
              1
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="page2.html">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="page3.html">
              3
            </a>
          </li>
        </ul>
      </nav>

      {/* Testimonials */}
      <section className="testimonials py-5">
        <div className="container">
          <h2 className="text-center mb-4">What Our Clients Say</h2>
          <div className="row justify-content-center">
            {testimonials.map((t) => (
              <div className="col-md-4 mb-4" key={t.name}>
                <div className="testimonial-card p-4 shadow-sm rounded bg-white h-100 text-center">
                  <span
                    style={{ fontSize: "2.5rem" }}
                    className="mb-3 d-block"
                  >
                    {t.icon}
                  </span>
                  <p className="mb-2">{t.text}</p>
                  <h6 className="mb-0">{t.name}</h6>
                  <small className="text-muted">{t.location}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center p-3">
        &copy; 2025 BrickByte
      </footer>
    </div>
  );
}

export default App;
