import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Cozy Coffee</h2>
        <p>Brewing happiness, one cup at a time.</p>
        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Cozy Coffee | All Rights Reserved</p>
      </div>
    </footer>
  );
}
