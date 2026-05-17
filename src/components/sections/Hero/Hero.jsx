import heroImage       from "../../../assets/images/header-hero.png";
import heroImageMobile from "../../../assets/images/hero-mobile.png";
import "./Hero.scss";

const WA_URL = `https://wa.me/994519238018?text=${encodeURIComponent(
  "Salam! Insyde təqdimat kartı sifariş etmək və ya ətraflı məlumat almaq istəyirəm.✨"
)}`;

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <picture>
          <source media="(max-width: 768px)" srcSet={heroImageMobile} />
          <img src={heroImage} alt="Insyde" />
        </picture>
      </div>
      <div className="hero__overlay" />

      <div className="hero__content">
        <h1 className="hero__title">
          İlk <em>təəssürat</em><br />önəmlidir.
        </h1>
        <p className="hero__sub">
          İnsyde ilə rəqəmsal profilinizi bir toxunuşla<br />
          sürətli və gözoxşayan təqdim edin.
        </p>
        <div className="hero__actions">
          <a
            href={WA_URL}
            className="hero__btn hero__btn--primary"
            target="_blank"
            rel="noopener noreferrer" 
          >
            İndi əldə et
          </a>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}

export default Hero;
