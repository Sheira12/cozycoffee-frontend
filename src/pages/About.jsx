import { useEffect } from "react";
import "./About.css";
import "../App.css"; // ✅ fixed import path

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>About <span>Cozy Coffee</span></h2>
          <p>
            At Cozy Coffee, we believe every cup should feel like home.
            Our journey began with a passion for rich flavors and warm community.
            Whether you’re here for a quiet moment or friendly conversation,
            we’re dedicated to making your day better — one brew at a time.
          </p>
          <p>
            We source our beans sustainably, roast them to perfection,
            and craft every drink with love and care.
          </p>
        </div>

        <div className="about-image">
          <img src="/images/about-coffee.jpg" alt="About Cozy Coffee" />
        </div>
      </div>
    </section>
  );
}
