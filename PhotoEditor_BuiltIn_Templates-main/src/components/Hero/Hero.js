import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Transform Your Space With Custom Signs
            </h1>
            <p className="hero-subtitle">
              Elevate your brand with eye-catching displays that leave a lasting impression
            </p>
          </div>

          <div className="hero-grid">
            <div className="hero-column">
              <div className="hero-box tall"></div>
              <div className="hero-box short"></div>
            </div>
            <div className="hero-column second">
              <div className="hero-box short"></div>
              <div className="hero-box tall"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;