import coffeeImg from "/coffee-bg.jpg"; // make sure the image is in /public or adjust path
// src/pages/Home.jsx
import "../App.css";   // if global styles are in App.css
export default function Home() {
  return (
    <section className="hero-grid">
      <div className="hero-text">
        <h1>Welcome to Cozy Coffee</h1>
        <p>
          Discover a place where every cup tells a story. 
          Enjoy handcrafted brews, a warm atmosphere, and the comforting aroma of freshly roasted beans.
        </p>
        <a href="/menu" className="btn">Explore Our Menu</a>
      </div>

      <div className="hero-image">
        <img src={coffeeImg} alt="Coffee cup" />
      </div>
    </section>
  );
}
