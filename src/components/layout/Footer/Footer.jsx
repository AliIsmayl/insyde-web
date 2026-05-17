import logoImg from "../../../assets/images/insyde-logo.png";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { AiOutlineTikTok } from "react-icons/ai";
import { FiMail } from "react-icons/fi";
import "./Footer.scss";

const WA_URL = `https://wa.me/994519238018?text=${encodeURIComponent(
  "Salam! Insyde təqdimat kartı sifariş etmək və ya ətraflı məlumat almaq istəyirəm.✨"
)}`;

const XIDMETLER = [
  { label: "Fərdi Kart", href: "http://special.insyde.info" },
  { label: "Biznes Kart", soon: true },
];

const SOCIALS = [
  { icon: <AiOutlineTikTok size={17} />, href: "https://www.tiktok.com/@insyde.az?_r=1&_t=ZS-94WVKROgBAW",          label: "TikTok"    },
  { icon: <FaInstagram    size={17} />, href: "https://www.instagram.com/insyde.card?igsh=cTNqeXFmcGdtdHZ1",       label: "Instagram" },
  { icon: <FaWhatsapp     size={17} />, href: WA_URL,                                                               label: "WhatsApp"  },
  { icon: <FiMail         size={17} />, href: "mailto:insyde.card@gmail.com",                                       label: "Email"     },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">

        <div className="footer__top">

          {/* Brand */}
          <div className="footer__brand">
            <a href="/" className="footer__logo">
              <img src={logoImg} alt="Insyde" className="footer__logo-img" />
            </a>
            <p className="footer__desc">
              Insyde ilə görüşdəki ilk təəssüratı daha yadda qalan edin.
            </p>
            <div className="footer__socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="footer__social"
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Xidmətlər */}
          <div className="footer__col">
            <h4 className="footer__col-heading">Xidmətlər</h4>
            <ul className="footer__col-links">
              {XIDMETLER.map((l) => (
                <li key={l.label}>
                  {l.soon ? (
                    <span className="footer__col-link footer__col-link--disabled">
                      {l.label}
                      <span className="footer__soon-badge">Tezliklə</span>
                    </span>
                  ) : (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__col-link"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">© 2026 Insyde. Bütün hüquqlar qorunur.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
