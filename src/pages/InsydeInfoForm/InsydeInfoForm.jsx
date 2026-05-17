import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FiCheck, FiUpload, FiX, FiArrowRight } from "react-icons/fi";
import "./InsydeInfoForm.scss";

const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const RECAPTCHA_SITE_KEY  = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

const INSYDE_SLOGAN = "İlk təəssürat önəmlidir.";
const INSYDE_DOMAIN = "insyde.info";

const TEXT_COLORS = [
  { hex: "#d4af37", name: "Qızılı" },
  { hex: "#ffffff", name: "Ağ" },
  { hex: "#c0c0c0", name: "Gümüşü" },
  { hex: "#f5e6c8", name: "Krem" },
  { hex: "#60a5fa", name: "Mavi" },
  { hex: "#34d399", name: "Yaşıl" },
  { hex: "#f472b6", name: "Çəhrayı" },
  { hex: "#fb923c", name: "Narıncı" },
  { hex: "#a78bfa", name: "Bənövşəyi" },
  { hex: "#f87171", name: "Qırmızı" },
];

function NfcIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 2a10 10 0 0 1 0 20" opacity="0.3" />
      <path d="M12 6a6 6 0 0 1 0 12" opacity="0.6" />
      <path d="M12 10a2 2 0 0 1 0 4" opacity="0.9" />
    </svg>
  );
}

function QrPlaceholder({ color }) {
  const c = color || "#d4af37";
  return (
    <svg width="62" height="62" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top-left finder pattern */}
      <rect x="2" y="2" width="15" height="15" rx="1.5" stroke={c} strokeWidth="1.4" fill="none" />
      <rect x="5.5" y="5.5" width="8" height="8" rx="0.8" fill={c} />
      {/* Top-right finder pattern */}
      <rect x="29" y="2" width="15" height="15" rx="1.5" stroke={c} strokeWidth="1.4" fill="none" />
      <rect x="32.5" y="5.5" width="8" height="8" rx="0.8" fill={c} />
      {/* Bottom-left finder pattern */}
      <rect x="2" y="29" width="15" height="15" rx="1.5" stroke={c} strokeWidth="1.4" fill="none" />
      <rect x="5.5" y="32.5" width="8" height="8" rx="0.8" fill={c} />
      {/* Timing + data modules */}
      <rect x="19" y="2" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="23" y="2" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="6" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="23" y="10" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="14" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="23" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="27" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="31" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="35" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="39" y="19" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="23" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="27" y="23" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="35" y="23" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="39" y="23" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="23" y="27" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="31" y="27" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="31" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="27" y="31" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="35" y="31" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="23" y="35" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="31" y="35" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="39" y="35" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="19" y="39" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="27" y="39" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="35" y="39" width="2.5" height="2.5" rx="0.3" fill={c} />
      <rect x="39" y="43" width="2.5" height="2.5" rx="0.3" fill={c} />
    </svg>
  );
}

function useAutoFit(text, active) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const fit = () => {
      const container = containerRef.current;
      const textEl = textRef.current;
      if (!container || !textEl) return;

      if (!active || !text) {
        textEl.style.fontSize = "";
        return;
      }

      const MAX = 96;
      const MIN = 12;
      textEl.style.fontSize = MAX + "px";

      const cw = container.offsetWidth;
      const tw = textEl.scrollWidth;

      if (tw > 0 && cw > 0) {
        const size = Math.min(MAX, Math.max(MIN, MAX * cw / tw));
        textEl.style.fontSize = size + "px";
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [text, active]);

  return { containerRef, textRef };
}

function CardPreview({ activeSide, cardColor, textColor, logoType, brandName, slogan, logoPreview, fullName, profession }) {
  const effectiveSlogan = slogan || (logoType === "insyde" ? INSYDE_SLOGAN : "Brendinizin şüarı...");
  const domainText = logoType === "insyde"
    ? INSYDE_DOMAIN
    : brandName
      ? brandName.toLowerCase().replace(/\s+/g, "") + ".az"
      : "brend.az";
  const mainText = logoType === "insyde" ? "Insyde" : (brandName || "Brendiniz");

  const tc = textColor || "#d4af37";
  const { containerRef, textRef } = useAutoFit(mainText, logoType === "brand");

  return (
    <div className="iif-scene">
      <div className={`iif-flipper${activeSide === "back" ? " iif-flipper--back" : ""}`}>

        {/* ── Front face ── */}
        <div className={`iif-card iif-card--front iif-card--${cardColor}`}>
          <div className="iif-card__inner">
            <div className="iif-card__top">
              <span className="iif-card__slogan" style={{ color: tc }}>{effectiveSlogan}</span>
              {logoType === "brand" && logoPreview ? (
                <img src={logoPreview} alt={brandName} className="iif-card__top-logo" />
              ) : logoType === "insyde" ? (
                <span className="iif-card__domain" style={{ color: tc }}>{domainText}</span>
              ) : null}
            </div>
            <div className="iif-card__body" ref={containerRef}>
              <span className="iif-card__wordmark" ref={textRef} style={{ color: tc }}>
                {mainText}
              </span>
            </div>
          </div>
        </div>

        {/* ── Back face ── */}
        <div className={`iif-card iif-card--back iif-card--${cardColor}`}>
          <div className="iif-card__inner">
            {/* Brand mark — top left (always text, no logo image on back) */}
            <div className="iif-card__back-brand">
              <span className="iif-card__back-mark" style={{ color: tc }}>
                {logoType === "insyde" ? "Insyde" : (brandName || "")}
              </span>
            </div>

            {/* QR code — top right */}
            <div className="iif-card__back-qr">
              <QrPlaceholder color={tc} />
            </div>

            {/* Person info — bottom left */}
            <div className="iif-card__back-person">
              <span className="iif-card__back-name" style={{ color: tc }}>{fullName || "Ad Soyad"}</span>
              <span className="iif-card__back-role" style={{ color: tc, opacity: 0.55 }}>{profession || "Peşə"}</span>
            </div>

            {/* Faint watermark — bottom right */}
            <div className="iif-card__back-watermark" style={{ color: tc }}>Insyde</div>
          </div>
        </div>

      </div>
    </div>
  );
}

function SuccessScreen() {
  return (
    <div className="iif-success">
      <div className="iif-success__box">
        <div className="iif-success__icon"><FiCheck /></div>
        <h2 className="iif-success__title">Sifarişiniz qəbul edildi!</h2>
        <p className="iif-success__text">
          Məlumatlarınız alındı. Qısa zamanda sizinlə əlaqə saxlayacağıq.
        </p>
        <p className="iif-success__text">
          Məhsulunuzun dizaynı ən qısa müddətdə sizə yönləndiriləcək.
        </p>
        <a href="/" className="iif-success__cta">Ana səhifəyə qayıt</a>
      </div>
    </div>
  );
}

export default function InsydeInfoForm() {
  const [activeSide, setActiveSide] = useState("front");
  const [cardColor, setCardColor]   = useState("dark");
  const [textColor, setTextColor]   = useState("#d4af37");
  const [customColor, setCustomColor] = useState("");
  const [logoType, setLogoType]     = useState("insyde");
  const [customSlogan, setCustomSlogan] = useState("");
  const [brandName, setBrandName]   = useState("");
  const [logoFile, setLogoFile]     = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [fullName, setFullName]     = useState("");
  const [profession, setProfession] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [errors, setErrors]         = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const fileInputRef      = useRef(null);
  const recaptchaRef      = useRef(null);
  const captchaWrapperRef = useRef(null);

  useEffect(() => {
    const scale = () => {
      const wrap = captchaWrapperRef.current;
      if (!wrap) return;
      const s = Math.min(1, wrap.offsetWidth / 304);
      wrap.style.transform = `scale(${s})`;
      wrap.style.transformOrigin = "left top";
      wrap.style.height = s < 1 ? `${78 * s}px` : "";
    };
    scale();
    window.addEventListener("resize", scale);
    return () => window.removeEventListener("resize", scale);
  }, []);

  const effectiveSlogan = logoType === "insyde" ? INSYDE_SLOGAN : customSlogan;

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setLogoPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const clearError = (key) => setErrors((p) => { const n = { ...p }; delete n[key]; return n; });

  const canSubmit =
    !!textColor &&
    !!fullName.trim() &&
    !!profession.trim() &&
    !!contactEmail.trim() &&
    !!contactPhone.trim() &&
    !!captchaToken &&
    (logoType !== "brand" || !!brandName.trim());

  const handleCustomColor = (val) => {
    const clean = val.replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
    setCustomColor(clean);
    if (clean.length === 6) setTextColor("#" + clean);
  };

  const pickPresetColor = (hex) => {
    setTextColor(hex);
    setCustomColor("");
  };

  const validate = () => {
    const errs = {};
    if (logoType === "brand" && !brandName.trim()) errs.brandName = "Brend adı tələb olunur";
    if (!fullName.trim()) errs.fullName = "Ad Soyad tələb olunur";
    if (!profession.trim()) errs.profession = "Peşə tələb olunur";
    if (!contactEmail.trim()) errs.contactEmail = "E-mail tələb olunur";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) errs.contactEmail = "Düzgün e-mail daxil edin";
    if (!contactPhone.trim()) errs.contactPhone = "Telefon nömrəsi tələb olunur";
    if (!captchaToken) errs.captcha = "Zəhmət olmasa doğrulama keçin";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      if (errs.fullName || errs.profession) setActiveSide("back");
      return;
    }
    setIsSubmitting(true);
    setErrors({});

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  fullName,
          from_email: contactEmail,
          phone:      contactPhone,
          card_color: cardColor === "dark" ? "Gecə qarası" : "İnci bəyazı",
          text_color: textColor,
          logo_type:  logoType === "insyde" ? "Insyde" : "Öz brendi",
          brand_name: logoType === "brand" ? (brandName || "—") : "—",
          logo_file:  logoFile ? logoFile.name : "Yüklənməyib",
          slogan:     effectiveSlogan || "—",
          profession: profession,
          "g-recaptcha-response": captchaToken,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch {
      setErrors({ submit: "Göndərmə uğursuz oldu. Zəhmət olmasa yenidən cəhd edin." });
      recaptchaRef.current?.reset();
      setCaptchaToken("");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) return <SuccessScreen />;

  return (
    <div className="iif-page">
      <div className="iif-layout">

        {/* ── Left: Form ── */}
        <div className="iif-left">
          <div className="iif-left__inner">

            <div className="iif-header">
              <span className="iif-header__eyebrow">Şəxsi Insyde</span>
              <h1 className="iif-header__title">Kartınızı fərdiləşdirin</h1>
              <p className="iif-header__desc">
                Kartın üzərində görünməsini istədiyiniz məlumatları və vizual üslubunuza uyğun gələn kart rəngini seçərək unikal dizaynınızı tamamlayın. Sifarişiniz qısa zamanda emal ediləcəkdir.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>

              {/* Side switch */}
              <div className="iif-switch">
                <div className="iif-switch__track">
                  <span className={`iif-switch__indicator${activeSide === "back" ? " iif-switch__indicator--right" : ""}`} />
                  <button type="button" className={`iif-switch__btn${activeSide === "front" ? " iif-switch__btn--active" : ""}`} onClick={() => setActiveSide("front")}>
                    Ön hissə
                  </button>
                  <button type="button" className={`iif-switch__btn${activeSide === "back" ? " iif-switch__btn--active" : ""}`} onClick={() => setActiveSide("back")}>
                    Arxa hissə
                  </button>
                </div>
              </div>

              {/* ── FRONT fields ── */}
              {activeSide === "front" && (
                <div className="iif-fields">

                  {/* Card color */}
                  <div className="iif-field">
                    <label className="iif-label">Kart rəngi</label>
                    <div className="iif-color-row">
                      <button type="button" className={`iif-color-opt${cardColor === "dark" ? " iif-color-opt--active" : ""}`} onClick={() => setCardColor("dark")}>
                        <div className="iif-color-swatch iif-color-swatch--dark" />
                        <span>Gecə qarası</span>
                        {cardColor === "dark" && <FiCheck className="iif-color-check" />}
                      </button>
                      <button type="button" className={`iif-color-opt${cardColor === "light" ? " iif-color-opt--active" : ""}`} onClick={() => setCardColor("light")}>
                        <div className="iif-color-swatch iif-color-swatch--light" />
                        <span>İnci bəyazı</span>
                        {cardColor === "light" && <FiCheck className="iif-color-check" />}
                      </button>
                    </div>
                  </div>

                  {/* Text color */}
                  <div className="iif-field">
                    <label className="iif-label">Mətn rəngi</label>
                    <div className="iif-tcolor-dots">
                      {TEXT_COLORS.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          title={c.name}
                          className={`iif-tcolor-dot${textColor === c.hex && !customColor ? " iif-tcolor-dot--active" : ""}`}
                          style={{ background: c.hex }}
                          onClick={() => pickPresetColor(c.hex)}
                        />
                      ))}
                    </div>
                    <div className="iif-custom-color">
                      <span className="iif-custom-color__hash">#</span>
                      <input
                        type="text"
                        className="iif-input iif-input--hex"
                        placeholder="d4af37"
                        value={customColor}
                        maxLength={6}
                        onChange={(e) => handleCustomColor(e.target.value)}
                      />
                      {customColor.length === 6 && (
                        <div className="iif-custom-color__preview" style={{ background: "#" + customColor }} />
                      )}
                    </div>
                  </div>

                  {/* Logo type */}
                  <div className="iif-field">
                    <label className="iif-label">Logo</label>
                    <div className="iif-toggle">
                      <button type="button" className={`iif-toggle__btn${logoType === "insyde" ? " iif-toggle__btn--active" : ""}`} onClick={() => setLogoType("insyde")}>
                        Insyde
                      </button>
                      <button type="button" className={`iif-toggle__btn${logoType === "brand" ? " iif-toggle__btn--active" : ""}`} onClick={() => setLogoType("brand")}>
                        Öz brendim
                      </button>
                    </div>
                  </div>

                  {/* Slogan */}
                  <div className="iif-field">
                    <label className="iif-label">Şüar</label>
                    {logoType === "insyde" ? (
                      <div className="iif-readonly">{INSYDE_SLOGAN}</div>
                    ) : (
                      <input
                        type="text"
                        className="iif-input"
                        placeholder="Brendinizin şüarı"
                        value={customSlogan}
                        maxLength={70}
                        onChange={(e) => setCustomSlogan(e.target.value)}
                      />
                    )}
                  </div>

                  {/* Brand-specific */}
                  {logoType === "brand" && (
                    <>
                      <div className="iif-field">
                        <label className="iif-label">Brend adı <span className="iif-required">*</span></label>
                        <input
                          type="text"
                          className={`iif-input${errors.brandName ? " iif-input--err" : ""}`}
                          placeholder="Brendinizin adı"
                          value={brandName}
                          onChange={(e) => { setBrandName(e.target.value); clearError("brandName"); }}
                        />
                        {errors.brandName && <span className="iif-err-msg">{errors.brandName}</span>}
                      </div>

                      <div className="iif-field">
                        <label className="iif-label">Logo yüklə <span className="iif-optional">(İstəyə bağlı)</span></label>
                        {logoPreview ? (
                          <div className="iif-logo-preview">
                            <img src={logoPreview} alt="logo" className="iif-logo-preview__img" />
                            <span className="iif-logo-preview__name">{logoFile?.name}</span>
                            <button type="button" className="iif-logo-preview__rm" onClick={removeLogo}><FiX /></button>
                          </div>
                        ) : (
                          <button type="button" className="iif-upload" onClick={() => fileInputRef.current?.click()}>
                            <FiUpload />
                            <span>Şəkil seçin</span>
                          </button>
                        )}
                        <input ref={fileInputRef} type="file" accept="image/*" className="iif-file-hidden" onChange={handleLogoUpload} />
                        <p className="iif-field-hint">Bu hal-hazırda dizaynın necəliyini bildirir. Sifarişiniz qəbul edildikdə logo ilə bağlı əlaqə saxlanılacaq.</p>
                      </div>
                    </>
                  )}

                  <button type="button" className="iif-next" onClick={() => setActiveSide("back")}>
                    Arxa hissəni doldur <FiArrowRight />
                  </button>
                </div>
              )}

              {/* ── BACK fields ── */}
              {activeSide === "back" && (
                <div className="iif-fields">
                  <div className="iif-field">
                    <label className="iif-label">Ad Soyad <span className="iif-required">*</span></label>
                    <input
                      type="text"
                      className={`iif-input${errors.fullName ? " iif-input--err" : ""}`}
                      placeholder="Adınız və soyadınız"
                      value={fullName}
                      onChange={(e) => { setFullName(e.target.value); clearError("fullName"); }}
                    />
                    {errors.fullName && <span className="iif-err-msg">{errors.fullName}</span>}
                  </div>

                  <div className="iif-field">
                    <label className="iif-label">Peşə <span className="iif-required">*</span></label>
                    <input
                      type="text"
                      className={`iif-input${errors.profession ? " iif-input--err" : ""}`}
                      placeholder="Vəzifəniz, ixtisasınız..."
                      value={profession}
                      onChange={(e) => { setProfession(e.target.value); clearError("profession"); }}
                    />
                    {errors.profession && <span className="iif-err-msg">{errors.profession}</span>}
                  </div>
                </div>
              )}

              {/* ── Contact (always visible) ── */}
              <div className="iif-divider" />
              <div className="iif-contact-section">
                <p className="iif-contact-section__label">Əlaqə məlumatı</p>
                <div className="iif-fields">
                  <div className="iif-field">
                    <label className="iif-label">E-mail <span className="iif-required">*</span></label>
                    <input
                      type="email"
                      className={`iif-input${errors.contactEmail ? " iif-input--err" : ""}`}
                      placeholder="email@example.com"
                      value={contactEmail}
                      onChange={(e) => { setContactEmail(e.target.value); clearError("contactEmail"); }}
                    />
                    {errors.contactEmail && <span className="iif-err-msg">{errors.contactEmail}</span>}
                  </div>
                  <div className="iif-field">
                    <label className="iif-label">Telefon <span className="iif-required">*</span></label>
                    <input
                      type="tel"
                      className={`iif-input${errors.contactPhone ? " iif-input--err" : ""}`}
                      placeholder="+994 XX XXX XX XX"
                      value={contactPhone}
                      onChange={(e) => { setContactPhone(e.target.value); clearError("contactPhone"); }}
                    />
                    {errors.contactPhone && <span className="iif-err-msg">{errors.contactPhone}</span>}
                  </div>
                </div>
              </div>

              {/* reCAPTCHA */}
              <div className="iif-captcha-wrap" ref={captchaWrapperRef}>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={RECAPTCHA_SITE_KEY}
                  theme="light"
                  hl="az"
                  onChange={(token) => {
                    setCaptchaToken(token || "");
                    if (token) clearError("captcha");
                  }}
                />
              </div>
              {errors.captcha && <span className="iif-err-msg">{errors.captcha}</span>}

              {errors.submit && <p className="iif-err-msg iif-err-msg--submit">{errors.submit}</p>}

              {!canSubmit && !isSubmitting && (
                <p className="iif-submit-hint">
                  {!fullName.trim()
                    ? "Ad Soyad daxil edin (Arxa hissə)"
                    : !profession.trim()
                    ? "Peşə daxil edin (Arxa hissə)"
                    : logoType === "brand" && !brandName.trim()
                    ? "Brend adı daxil edin (Ön hissə)"
                    : !contactEmail.trim() || !contactPhone.trim()
                    ? "Əlaqə məlumatlarını doldurun"
                    : !captchaToken
                    ? "Doğrulama keçin"
                    : ""}
                </p>
              )}

              <button type="submit" className="iif-submit" disabled={isSubmitting || !canSubmit}>
                {isSubmitting
                  ? <><AiOutlineLoading3Quarters className="spin" /> Göndərilir...</>
                  : "Sifarişi Təsdiq Et"
                }
              </button>
            </form>
          </div>
        </div>

        {/* ── Right: Card preview ── */}
        <div className="iif-right">
          <div className="iif-right__inner">
            <p className="iif-preview-label">
              {activeSide === "front" ? "Ön hissə" : "Arxa hissə"}
            </p>
            <CardPreview
              activeSide={activeSide}
              cardColor={cardColor}
              textColor={textColor}
              logoType={logoType}
              brandName={brandName}
              slogan={effectiveSlogan}
              logoPreview={logoPreview}
              fullName={fullName}
              profession={profession}
            />
            <p className="iif-preview-hint">
              Daxil etdiyiniz məlumatlar kartda real vaxtda görünür
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
