import "./page7.css";
import hero from "./assets/hero.jpg";
import blog1 from "./assets/blog1.jpg";
import blog2 from "./assets/blog2.jpg";
import blog3 from "./assets/blog3.jpg";
import bottomHero from "./assets/image.jpg";

export default function Page7() {
  return (
    <div className="App">
      <section className="hero-section">
        <div className="hero-left">
          <img src={hero} alt="hero" />
        </div>
        <div className="hero-right">
          <h1>
            <span className="highlight">All-in-one</span> Package
          </h1>
          <ul>
            <li>Page Builder Plugin Included ($46 value)</li>
            <li>Slider Plugins Included ($26 value)</li>
            <li>Awesome Content Block Feature</li>
            <li>100+ Pre-made Layouts</li>
            <li>All Graphic Files and Animations Included</li>
          </ul>
          <button className="cta-btn">START NOW</button>
        </div>
      </section>

      <section className="bps-section">
        <h1 className="bps-title">
          Blog, Portfolio & <span className="shop-highlight">Shop</span>
        </h1>
        <p className="bps-subtitle">
          Everything you will ever need to create a mind-blowing website. Not more.
        </p>
        <div className="bps-images">
          <img src={blog1} alt="blog1" />
          <img src={blog2} alt="blog2" />
          <img src={blog3} alt="blog3" />
        </div>
      </section>
      <section className="bottom-section">
        <img src={bottomHero} alt="Milu theme preview" className="bottom-image" />
        <div className="bottom-content">
          <h1>
            Get a Breath-Taking Website <span className="highlight-yellow">Just Now</span>
          </h1>
          <button className="get-milu-btn">GET MILU</button>
        </div>
      </section>
    </div>
  );
}
