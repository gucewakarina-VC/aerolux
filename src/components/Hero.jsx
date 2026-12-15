import { asset } from "../utils/asset.js";
import "./Hero.css";

const HERO_SRC = asset("/images/aerolux-hero-1280.webp");
const HERO_SRCSET = [
  `${asset("/images/aerolux-hero-768.webp")} 768w`,
  `${asset("/images/aerolux-hero-1280.webp")} 1280w`,
  `${asset("/images/aerolux-hero-1920.webp")} 1875w`,
].join(", ");

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          className="hero__photo"
          src={HERO_SRC}
          srcSet={HERO_SRCSET}
          sizes="100vw"
          alt="Интерьер с натяжным потолком, световыми линиями и трековым освещением"
          width="1280"
          height="573"
          decoding="async"
          fetchPriority="high"
          loading="eager"
        />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          AEROLUX / НАТЯЖНЫЕ ПОТОЛКИ
          <br />
          И ОСВЕЩЕНИЕ
        </p>

        <h1 id="hero-title" className="hero__title">
          Потолки и свет.
          <br />
          В гармонии
          <br />
          с интерьером.
        </h1>

        <p className="hero__location">Москва и Московская область</p>

        <a className="btn btn--primary hero__cta" href="tel:+79772560473">
          Обсудить проект
        </a>
      </div>
    </section>
  );
}

export default Hero;
