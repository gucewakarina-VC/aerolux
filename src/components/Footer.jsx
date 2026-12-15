import {
  hasMaxBlog,
  hasMaxLink,
  hasTelegramBlog,
  MAX_BLOG_URL,
  MAX_URL,
  PHONES,
  TELEGRAM_BLOG_URL,
} from "../data/contacts.js";
import { asset, homePath } from "../utils/asset.js";
import MaxIcon from "./MaxIcon.jsx";
import TelegramIcon from "./TelegramIcon.jsx";
import "./Footer.css";

const NAV_ITEMS = [
  { id: "solutions", label: "Решения" },
  { id: "projects", label: "Проекты" },
  { id: "team", label: "О команде" },
  { id: "contacts", label: "Контакты" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <a
            className="site-footer__logo"
            href={homePath}
            aria-label="AeroLux — на главную"
          >
            <img
              src={asset("/images/aerolux-logo-transparent.webp")}
              alt="AeroLux"
              width={218}
              height={192}
              loading="lazy"
              decoding="async"
            />
          </a>
          <p className="site-footer__tagline">Натяжные потолки и освещение</p>
          <p className="site-footer__location">Москва и Московская область</p>
        </div>

        <nav className="site-footer__nav" aria-label="Разделы сайта">
          <ul className="site-footer__nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a className="site-footer__nav-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contacts">
          <p className="site-footer__contacts-title">Связаться с нами</p>
          <ul className="site-footer__phones">
            {PHONES.map((person) => (
              <li key={person.id} className="site-footer__phone-item">
                <span className="site-footer__phone-name">{person.name}</span>
                <a className="site-footer__phone" href={person.href}>
                  {person.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="site-footer__actions">
            {hasMaxLink ? (
              <a
                className="site-footer__max"
                href={MAX_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в MAX
              </a>
            ) : null}
            {hasTelegramBlog || hasMaxBlog ? (
              <div className="site-footer__blogs">
                {hasTelegramBlog ? (
                  <a
                    className="site-footer__telegram"
                    href={TELEGRAM_BLOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TelegramIcon className="site-footer__telegram-icon" />
                    <span>Наш блог в Telegram</span>
                  </a>
                ) : null}
                {hasMaxBlog ? (
                  <a
                    className="site-footer__max-blog"
                    href={MAX_BLOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MaxIcon className="site-footer__max-blog-icon" />
                    <span>Наш блог в MAX</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copy">© AeroLux, 2026</p>
      </div>
    </footer>
  );
}

export default Footer;
