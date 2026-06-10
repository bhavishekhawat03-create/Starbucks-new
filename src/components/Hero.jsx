
import "../styles/Hero.css";
import heroImage from "../assets/heroimage.png";

function Hero({ onJoinClick }) { // accept prop from App
  return (
    <div className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Starbucks Rewards</h1>
          <p>Free coffee, food, more rewards — it’s easy when you earn Stars.</p>
          <button className="btn-hero" onClick={onJoinClick}>Join now</button> {/* trigger prop */}
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Starbucks Hero" />
        </div>
      </div>
    </div>
  );
}

export default Hero;


