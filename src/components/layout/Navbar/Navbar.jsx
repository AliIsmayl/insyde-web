import { useState, useEffect, useRef } from "react";
import { FiArrowUpRight, FiX, FiUser, FiBriefcase } from "react-icons/fi";
import logoImg from "../../../assets/images/insyde-logo.png";
import "./Navbar.scss";

const WA_URL = `https://wa.me/994519238018?text=${encodeURIComponent(
  "Salam! Insyde təqdimat kartı sifariş etmək və ya ətraflı məlumat almaq istəyirəm.✨"
)}`;

const NAV_LINKS = [
  { label: "Özəlliklər",  href: "#use"   },
  { label: "Kartlar",     href: "#cards" },
  { label: "Əlaqəyə keç", href: WA_URL, external: true },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen,  setModalOpen]  = useState(false);
  const [atTop,      setAtTop]      = useState(true);
  const [navHidden,  setNavHidden]  = useState(false);
  const navRef   = useRef(null);
  const modalRef = useRef(null);

  /* close mobile on outside click */
  useEffect(() => {
    const h = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMobileOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  /* close modal on outside click */
  useEffect(() => {
    if (!modalOpen) return;
    const h = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) setModalOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [modalOpen]);

  /* lock scroll */
  useEffect(() => {
    document.body.style.overflow = mobileOpen || modalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, modalOpen]);

  /* ESC */
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") { setModalOpen(false); setMobileOpen(false); } };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  /* scroll: transparent at top → hide on down → glass on up */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const top = y < 60;
      setAtTop(top);
      if (top) {
        setNavHidden(false);
      } else if (y > lastY + 6) {
        setNavHidden(true);
        setMobileOpen(false);
      } else if (y < lastY - 6) {
        setNavHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
    setMobileOpen(false);
  };

  const openModal = () => { setMobileOpen(false); setModalOpen(true); };

  return (
    <>
      <nav
        ref={navRef}
        className={[
          "navbar",
          !atTop      ? "navbar--glass"  : "",
          navHidden   ? "navbar--hidden"  : "",
          mobileOpen  ? "navbar--open"    : "",
        ].filter(Boolean).join(" ")}
      >
        <div className="navbar__inner">

          {/* Logo – left */}
          <a href="/" className="navbar__logo">
            <img src={logoImg} alt="Insyde" className="navbar__logo-img" />
          </a>

          {/* Right: links + cta + burger */}
          <div className="navbar__right">
            <ul className="navbar__links">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={l.external ? undefined : (e) => handleNavClick(e, l.href)}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noopener noreferrer" : undefined}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <button className="navbar__cta" onClick={openModal}>Daxil ol</button>

            <button
              className={`navbar__burger${mobileOpen ? " navbar__burger--open" : ""}`}
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Menyu"
              aria-expanded={mobileOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div className={`navbar__mobile${mobileOpen ? " navbar__mobile--open" : ""}`}>
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={l.external ? undefined : (e) => handleNavClick(e, l.href)}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noopener noreferrer" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="navbar__cta navbar__cta--full" onClick={openModal}>Daxil ol</button>
        </div>
      </nav>

      {mobileOpen && <div className="navbar__backdrop" onClick={() => setMobileOpen(false)} />}

      {/* Login Modal */}
      {modalOpen && (
        <div className="nm-backdrop">
          <div className="nm" ref={modalRef}>
            <button className="nm__close" onClick={() => setModalOpen(false)} aria-label="Bağla">
              <FiX size={14} />
            </button>

            <div className="nm__header">
              <span className="nm__brand">Insyde</span>
              <h2 className="nm__title">Hesabınıza daxil olun</h2>
              <p className="nm__sub">Hesab növünü seçərək davam edin</p>
            </div>

            <div className="nm__opts">
              <a href="http://special.insyde.info" className="nm__opt" target="_blank" rel="noopener noreferrer">
                <div className="nm__opt-icon"><FiUser size={20} /></div>
                <div className="nm__opt-body">
                  <p className="nm__opt-label">Fərdi Hesab</p>
                  <p className="nm__opt-desc">Şəxsi kart yaradın</p>
                </div>
                <FiArrowUpRight size={14} className="nm__opt-arrow" />
              </a>

              <a href="http://business.insyde.info" className="nm__opt" target="_blank" rel="noopener noreferrer">
                <div className="nm__opt-icon"><FiBriefcase size={20} /></div>
                <div className="nm__opt-body">
                  <div className="nm__opt-top">
                    <p className="nm__opt-label">Biznes Hesab</p>
                    <span className="nm__opt-tag">Korporativ</span>
                  </div>
                  <p className="nm__opt-desc">Şirkət kartı yaradın</p>
                </div>
                <FiArrowUpRight size={14} className="nm__opt-arrow" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
