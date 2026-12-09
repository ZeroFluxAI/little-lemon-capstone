import { Link } from "react-router-dom";
import heroFood from "../images/hero-food.svg";

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <h1 id="hero-heading" className="hero-title">
            Little Lemon
          </h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-text">
            We are a family-owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist.
          </p>
          <Link to="/booking" className="btn-primary">
            Reserve a Table
          </Link>
        </div>
        <img
          src={heroFood}
          alt="Assortment of fresh Mediterranean dishes at Little Lemon"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;
