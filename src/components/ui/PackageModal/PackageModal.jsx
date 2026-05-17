import { useEffect } from "react";
import "./PackageModal.scss";

function PackageModal({ pkg, onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!pkg) return null;
  const { modal } = pkg;

  return (
    <div className="pkg-modal__overlay" onClick={onClose}>
      <div className="pkg-modal__panel" onClick={(e) => e.stopPropagation()}>
        <div className="pkg-modal__right">
          <div className="pkg-modal__img-tall">
            {modal.imgTallLabel && (
              <img src={modal.imgTallLabel} alt="" className="pkg-modal__img-tall-src" />
            )}
          </div>
        </div>

        <div className="pkg-modal__left">
          <div className="pkg-modal__left-header">
            <div className="pkg-modal__left-header-text">
              <span className="pkg-modal__eyebrow">{modal.eyebrow}</span>
              <h3 className="pkg-modal__heading">{modal.heading}</h3>
            </div>
            <button className="pkg-modal__close" onClick={onClose} aria-label="Bağla">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <ul className="pkg-modal__points">
            {modal.points.map((p, i) => (
              <li key={i} className="pkg-modal__point">
                <span className="pkg-modal__point-dot" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="pkg-modal__img-pair">
            <div className="pkg-modal__img-box">
              {modal.imgSmLabel1 && (
                <img src={modal.imgSmLabel1} alt="" className="pkg-modal__img-sm-src" />
              )}
            </div>
            <div className="pkg-modal__img-box">
              {modal.imgSmLabel2 && (
                <img src={modal.imgSmLabel2} alt="" className="pkg-modal__img-sm-src" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageModal;
