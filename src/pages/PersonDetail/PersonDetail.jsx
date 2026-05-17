import React, { useState, useRef, useEffect } from "react";
import {
  FiMail,
  FiArrowUpRight,
  FiX,
  FiShare2,
  FiCheck,
  FiLink,
  FiLock,
} from "react-icons/fi";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import * as BsIcons from "react-icons/bs";
import * as AiIcons from "react-icons/ai";
import * as BiIcons from "react-icons/bi";
import * as RiIcons from "react-icons/ri";
import "./PersonDetail.scss";
import { Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;

function clampHex(r, g, b, factor) {
  const c = (n) =>
    Math.min(255, Math.max(0, Math.round(n * factor))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

function getHeroGradient(hex6, isDark) {
  const r = parseInt(hex6.slice(0, 2), 16);
  const g = parseInt(hex6.slice(2, 4), 16);
  const b = parseInt(hex6.slice(4, 6), 16);

  if (isDark) {
    return [
      `radial-gradient(ellipse 75% 55% at 18% 25%, rgba(${Math.round(r * 0.73)},${Math.round(g * 0.73)},${Math.round(b * 0.73)},0.75) 0%, transparent 60%)`,
      `radial-gradient(ellipse 55% 65% at 75% 80%, rgba(${Math.round(r * 0.47)},${Math.round(g * 0.47)},${Math.round(b * 0.47)},0.6) 0%, transparent 60%)`,
      `radial-gradient(ellipse 90% 40% at 50% 50%, rgba(${Math.round(r * 0.37)},${Math.round(g * 0.37)},${Math.round(b * 0.37)},0.4) 0%, transparent 70%)`,
      `linear-gradient(155deg, ${clampHex(r, g, b, 0.07)} 0%, ${clampHex(r, g, b, 0.13)} 18%, ${clampHex(r, g, b, 0.25)} 35%, ${clampHex(r, g, b, 0.38)} 52%, ${clampHex(r, g, b, 0.17)} 72%, ${clampHex(r, g, b, 0.06)} 100%)`,
    ].join(", ");
  } else {
    return [
      `radial-gradient(ellipse 80% 60% at 20% 30%, rgba(${r},${g},${b},0.55) 0%, transparent 65%)`,
      `radial-gradient(ellipse 60% 50% at 80% 70%, rgba(${Math.round(r * 0.84)},${Math.round(g * 0.84)},${Math.round(b * 0.84)},0.3) 0%, transparent 60%)`,
      `linear-gradient(160deg, ${clampHex(r, g, b, 1.55)} 0%, ${clampHex(r, g, b, 1.15)} 30%, #${hex6} 60%, ${clampHex(r, g, b, 0.55)} 100%)`,
    ].join(", ");
  }
}

function getIcon(code) {
  if (!code) return <FiLink />;
  const libs = { Fa: FaIcons, Md: MdIcons, Bs: BsIcons, Ai: AiIcons, Bi: BiIcons, Ri: RiIcons };
  const lib = libs[code.slice(0, 2)];
  if (!lib) return <FiLink />;
  const C = lib[code];
  return C ? <C /> : <FiLink />;
}

function cleanPhone(raw) { return raw.replace(/[^\d+]/g, ""); }

function toIntlPhone(raw) {
  const n = cleanPhone(raw);
  if (n.startsWith("+")) return n;
  if (n.startsWith("00")) return "+" + n.slice(2);
  if (n.startsWith("994")) return "+" + n;
  if (n.startsWith("0") && n.length === 10) return "+994" + n.slice(1);
  return n;
}

function toWaPhone(raw) { return toIntlPhone(raw).replace("+", ""); }

function buildHref(link) {
  const url = (link.link || link.url || "").trim();
  const name = (link.name || "").toLowerCase();
  const icon = (link.icon || link.icon_code || "").toLowerCase();
  const urlLower = url.toLowerCase();

  const isWA = name.includes("whatsapp") || icon.includes("whatsapp") || urlLower.includes("wa.me") || urlLower.includes("whatsapp");
  if (isWA) return url.startsWith("http") ? url : `https://wa.me/${toWaPhone(url)}`;
  if (name.includes("zəng") || name.includes("call") || name.includes("phone") || name.includes("tel"))
    return `tel:${toIntlPhone(url)}`;
  if (name.includes("mesaj") || name.includes("sms")) return url.startsWith("http") ? url : `sms:${toIntlPhone(url)}`;
  if (name.includes("email") || name.includes("e-poçt") || name.includes("mail"))
    return url.startsWith("http") ? url : `mailto:${url}`;
  if (name.includes("telegram")) return url.startsWith("http") ? url : `https://t.me/${url.replace("@", "")}`;
  if (!url.startsWith("http") && !url.startsWith("tel:") && !url.startsWith("mailto:")) return `https://${url}`;
  return url;
}

function groupLinks(linkSide) {
  const contact = [], social = [], additional = [];
  (linkSide || []).forEach((l) => {
    const cat = (l.category || l.all_category || "").toLowerCase().trim();
    const name = (l.name || "").toLowerCase();
    const icon = (l.icon || l.icon_code || "").toLowerCase();
    const urlLower = (l.link || l.url || "").toLowerCase();
    const isWA = name.includes("whatsapp") || icon.includes("whatsapp") || urlLower.includes("wa.me");
    if (cat === "contact" || cat === "elaqe" || cat === "əlaqə" || isWA || name.includes("zəng") || name.includes("call") || name.includes("phone") || name.includes("mesaj") || name.includes("sms") || name.includes("email") || name.includes("e-poçt") || name.includes("mail") || name.includes("telegram")) {
      contact.push(l);
    } else if (cat === "additional" || cat === "elave" || cat === "əlavə" || name.includes("veb") || name.includes("website") || name.includes("portfolio")) {
      additional.push(l);
    } else {
      social.push(l);
    }
  });
  return { contact, social, additional };
}

export default function PersonDetail({ hashId, scanType = "link" }) {
  const [heroState, setHeroState] = useState(1);
  const [activeTab, setActiveTab] = useState("personal");
  const [brandPopup, setBrandPopup] = useState(false);
  const [sharePopup, setSharePopup] = useState(false);
  const [imagePopup, setImagePopup] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const heroRef = useRef(null);
  const bodyRef = useRef(null);
  const dragStartY = useRef(null);

  useEffect(() => {
    if (!hashId) return;
    const scanSuffix = scanType === "qr" ? "/qr/" : scanType === "nfc" ? "/nfc/" : "/";
    fetch(`${API_BASE}/api/v1/person/${hashId}${scanSuffix}`)
      .then((r) => { if (!r.ok) throw new Error(`${r.status}`); return r.json(); })
      .then((data) => { setProfile(data?.data || data); setIsLoading(false); })
      .catch((e) => { setError(`Profil yüklənə bilmədi (${e.message})`); setIsLoading(false); });
  }, [hashId, scanType]);

  useEffect(() => {
    if (!profile) return;
    const sys = profile?.system || {};
    const hex = sys.color || "#c9a227";
    const hex6 = hex.replace("#", "");
    const r = parseInt(hex6.slice(0, 2), 16);
    const g = parseInt(hex6.slice(2, 4), 16);
    const b = parseInt(hex6.slice(4, 6), 16);
    const isDark = sys.mode === "dark";
    const root = document.documentElement;
    root.style.setProperty("--dynamic-accent", hex);
    root.style.setProperty("--dynamic-icon-bg", isDark ? `rgba(${r},${g},${b},0.30)` : `rgba(${r},${g},${b},0.12)`);
    root.style.setProperty("--dynamic-icon-hover-bg", hex);
    root.style.setProperty("--dynamic-icon-color", hex);
    const gradient = getHeroGradient(hex6, isDark);
    root.style.setProperty("--hero-gradient", gradient);
    if (heroRef.current) heroRef.current.style.background = gradient;
  }, [profile]);

  useEffect(() => {
    const setVh = () => document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    setVh();
    window.addEventListener("resize", setVh);
    window.addEventListener("orientationchange", () => setTimeout(setVh, 250));
    return () => { window.removeEventListener("resize", setVh); window.removeEventListener("orientationchange", setVh); };
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const handleScroll = () => { if (body.scrollTop > 30) setHeroState(1); };
    body.addEventListener("scroll", handleScroll, { passive: true });
    return () => body.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = brandPopup || sharePopup || imagePopup ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [brandPopup, sharePopup, imagePopup]);

  useEffect(() => {
    if (!imagePopup) return;
    const closeOnEscape = (e) => { if (e.key === "Escape") setImagePopup(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [imagePopup]);

  const displayError = !hashId ? "Profil tapılmadı." : error;

  if (displayError) {
    return (
      <div className="loading_pd loading_pd--dark" style={{ flexDirection: "column", gap: 12 }}>
        <p style={{ color: "#d4af37", fontSize: 14 }}>{displayError}</p>
        <Link to="/" style={{ color: "#d4af37", fontSize: 12 }}>Ana səhifəyə qayıt</Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="loading_pd loading_pd--dark">
        <div className="loading_pd__content">
          <div className="loading_pd__wordmark">
            {"Insyde".split("").map((char, i) => (
              <span key={i} className="loading_pd__char" style={{ animationDelay: `${i * 0.08}s` }}>{char}</span>
            ))}
          </div>
          <div className="loading_pd__bar-wrap"><div className="loading_pd__bar" /></div>
          <span className="loading_pd__sub">yüklənir</span>
        </div>
      </div>
    );
  }

  const info = profile?.user_info || {};
  const sys = profile?.system || {};
  const links = profile?.link_side || [];
  const company = profile?.company_info || null;
  const isDark = sys.mode === "dark";
  const isBlocked = profile?.card?.status === "blocked";
  const isBusiness = !!profile?.card?.is_business || !!profile?.user_info?.is_business || !!profile?.is_business;

  if (isBlocked) {
    return (
      <div className={`pd pd--${isDark ? "dark" : "light"}${isBusiness ? " pd--business" : ""}`}>
        <div className="pd__shell">
          <div className="pd__blocked">
            <div className="pd__blocked-icon"><FiLock /></div>
            <h2 className="pd__blocked-title">Kart bloklanmışdır</h2>
            <p className="pd__blocked-desc">Bu profil hal-hazırda aktiv deyil.</p>
            <div className="pd__copyright" style={{ marginTop: "auto" }}>
              Powered by <Link className="link" to="/">Insyde</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const grouped = groupLinks(links);
  const companyGrouped = groupLinks(company?.link_side || []);
  const skills = Array.isArray(info.skills) ? info.skills : [];
  const companySkills = Array.isArray(company?.skills) ? company.skills : [];
  const hasCompany = !!company;

  const toggleHero = () => setHeroState((p) => (p === 0 ? 1 : 0));
  const onDragStart = (y) => { dragStartY.current = y; };
  const onDragMove = (y) => {
    if (dragStartY.current == null) return;
    const d = y - dragStartY.current;
    if (d < -50) setHeroState(1);
    else if (d > 50) setHeroState(0);
  };
  const onDragEnd = () => { dragStartY.current = null; };
  const onTouchStart = (e) => onDragStart(e.touches[0].clientY);
  const onTouchMove = (e) => onDragMove(e.touches[0].clientY);
  const onTouchEnd = () => onDragEnd();
  const onMouseDown = (e) => {
    onDragStart(e.clientY);
    const move = (ev) => onDragMove(ev.clientY);
    const up = () => { onDragEnd(); window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const openImagePopup = () => { if (info.image) setImagePopup(true); };
  const handleAvatarKeyDown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openImagePopup(); } };

  const handleShare = async () => {
    const shareData = { title: `${info.name} — ${info.work || ""}`, text: `${info.name}-in rəqəmsal kartını yoxlayın — Insyde.`, url: window.location.href };
    if (navigator.share) { try { await navigator.share(shareData); } catch {} }
    else setSharePopup(true);
  };

  const handleCopyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); }
    catch { const el = document.createElement("textarea"); el.value = window.location.href; document.body.appendChild(el); el.select(); document.execCommand("copy"); document.body.removeChild(el); }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLinkClick = async (linkId) => {
    if (!linkId) return;
    const storageKey = `click_${hashId}_${linkId}`;
    const currentCount = parseInt(localStorage.getItem(storageKey) || "0", 10);
    if (currentCount >= 3) return;
    localStorage.setItem(storageKey, String(currentCount + 1));
    try { await fetch(`${API_BASE}/api/v1/social-link/${linkId}/click/`, { method: "POST" }); } catch {}
  };

  const renderRow = (link) => {
    const href = buildHref(link);
    const icon = getIcon(link.icon || link.icon_code);
    const isExternal = href.startsWith("http");
    const isDevice = href.startsWith("tel:") || href.startsWith("sms:");
    const handleClick = (e) => { handleLinkClick(link.id); if (isDevice) { e.preventDefault(); window.location.href = href; } };
    return (
      <a key={link.id} href={href} className="pd__row" target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined} onClick={handleClick}>
        <div className="pd__row-left">
          <div className="pd__row-icon-wrap">{icon}</div>
          <div className="pd__row-text"><span className="pd__row-title">{link.name}</span></div>
        </div>
        <FiArrowUpRight className="pd__row-arrow" />
      </a>
    );
  };

  const renderSection = (label, items) =>
    items.length > 0 ? (
      <div className="pd__section">
        <p className="pd__section-label">{label}</p>
        <div className="pd__section-group">{items.map(renderRow)}</div>
      </div>
    ) : null;

  return (
    <div className={`pd pd--${isDark ? "dark" : "light"}${isBusiness ? " pd--business" : ""}`}>
      <div className="pd__shell">
        <section ref={heroRef} className={`pd__hero ${heroState === 1 ? "pd__hero--collapsed" : "pd__hero--expanded"}`}>
          <div className="pd__hero-inner">
            <div className="pd__hero-top">
              <div className="pd__hero-topleft">
                <h1 className="pd__hero-name">{info.name}</h1>
                {!isBusiness && info.work && <p className="pd__hero-role">{info.work}</p>}
                {info.company && <p className="pd__hero-about">{info.company}</p>}
              </div>
              <div className="pd__hero-topright">
                <div className={`pd__avatar-wrap${info.image ? " pd__avatar-wrap--clickable" : ""}`}
                  role={info.image ? "button" : undefined} tabIndex={info.image ? 0 : undefined}
                  onClick={info.image ? openImagePopup : undefined} onKeyDown={info.image ? handleAvatarKeyDown : undefined}>
                  {info.image ? <img src={info.image} alt={info.name} className="pd__avatar-img" /> : <div className="pd__avatar-placeholder" />}
                </div>
              </div>
            </div>

            <div className={`pd__hero-extra${heroState === 0 ? " pd__hero-extra--open" : ""}`}>
              <div className="pd__hero-extra-inner">
                {info.about && <p className="pd__hero-about">{info.about}</p>}
                {skills.length > 0 && (
                  <div className="pd__chips">
                    {skills.map((s, i) => <span key={i} className="pd__chip">{s}</span>)}
                  </div>
                )}
              </div>
            </div>

            <div className="pd__hero-bottom">
              <div className="pd__hero-bottomleft">
                <div className="pd__handle-drag" onClick={toggleHero} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onMouseDown={onMouseDown}>
                  <span className="pd__handle-text">{heroState === 1 ? "Haqqında" : "Bağla"}</span>
                </div>
                <button className="pd__share-fab" onClick={handleShare} aria-label="Paylaş"><FiShare2 /></button>
              </div>
            </div>
          </div>
        </section>

        {hasCompany && (
          <div className="pd__tabs">
            <button className={`pd__tab${activeTab === "personal" ? " pd__tab--active" : ""}`} onClick={() => setActiveTab("personal")}>Fərdi</button>
            <button className={`pd__tab${activeTab === "company" ? " pd__tab--active" : ""}`} onClick={() => setActiveTab("company")}>{company.name || "Şirkət"}</button>
            <span className={`pd__tab-indicator${activeTab === "company" ? " pd__tab-indicator--right" : ""}`} />
          </div>
        )}

        <section className="pd__body" ref={bodyRef}>
          <div className="pd__body-inner">
            {activeTab === "personal" && (
              <>
                {renderSection("Əlaqə linkləri", grouped.contact)}
                {renderSection("Sosial linklər", grouped.social)}
                {renderSection("Əlavə linklər", grouped.additional)}
                {grouped.contact.length === 0 && grouped.social.length === 0 && grouped.additional.length === 0 && (
                  <div className="pd__empty"><FiLink /><p>Hələ link əlavə edilməyib</p></div>
                )}
              </>
            )}

            {activeTab === "company" && hasCompany && (
              <>
                <div className="pd__company-card">
                  <div className="pd__company-card-bar" />
                  <div className="pd__company-card-header">
                    {company.name && <h2 className="pd__company-card-name">{company.name}</h2>}
                    {company.work && <span className="pd__company-card-badge">{company.work}</span>}
                  </div>
                  {company.about && (<><div className="pd__company-card-divider" /><p className="pd__company-card-about">{company.about}</p></>)}
                  {companySkills.length > 0 && (
                    <div className="pd__chips">{companySkills.map((s, i) => <span key={i} className="pd__chip">{s}</span>)}</div>
                  )}
                </div>
                {renderSection("Əlaqə linkləri", companyGrouped.contact)}
                {renderSection("Sosial linklər", companyGrouped.social)}
                {renderSection("Əlavə linklər", companyGrouped.additional)}
                {companyGrouped.contact.length === 0 && companyGrouped.social.length === 0 && companyGrouped.additional.length === 0 && (
                  <div className="pd__empty"><FiLink /><p>Şirkət linki əlavə edilməyib</p></div>
                )}
              </>
            )}
          </div>
        </section>

        <div className="pd__copyright">
          Powered by{" "}
          <button className="link" onClick={() => setBrandPopup(true)} style={{ background: "none", border: "none", padding: 0, font: "inherit", letterSpacing: "inherit", textTransform: "inherit", cursor: "pointer" }}>
            Insyde
          </button>
        </div>
      </div>

      {imagePopup && info.image && (
        <div className="pd__image-popup pd__image-popup--open" role="dialog" aria-modal="true" aria-label={`${info.name || "Profil"} şəkli`} onClick={() => setImagePopup(false)}>
          <button type="button" className="pd__image-popup-close" aria-label="Bağla" onClick={() => setImagePopup(false)}><FiX /></button>
          <img src={info.image} alt={info.name} className="pd__image-popup-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <div className={`pd__overlay${brandPopup ? " pd__overlay--visible" : ""}`} onClick={() => setBrandPopup(false)} />
      <div className={`pd__brand-sheet${brandPopup ? " pd__brand-sheet--open" : ""}`}>
        <div className="pd__brand-sheet-handle" onClick={() => setBrandPopup(false)}><span className="pd__brand-sheet-handle-bar" /></div>
        <button className="pd__brand-sheet-close" onClick={() => setBrandPopup(false)}><FiX /></button>
        <div className="pd__brand-sheet-logo"><span className="pd__brand-sheet-logo-text">Insyde</span><span className="pd__brand-sheet-logo-dot" /></div>
        <p className="pd__brand-sheet-tagline">Rəqəmsal təqdimatın yeni standartı.</p>
        <p className="pd__brand-sheet-desc">Insyde müasir peşəkarlar üçün hazırlanmış rəqəmsal təqdimat platformasıdır. Digital kart vasitəsilə sosial şəbəkələrinizi, əlaqə məlumatlarınızı, portfelinizi və digər vacib linklərinizi bir profildə toplayaraq bir toxunuşla paylaşa bilərsiniz.</p>
        <a href="/" className="pd__brand-sheet-cta">Insyde ilə tanış olun <FiArrowUpRight /></a>
      </div>

      <div className={`pd__overlay${sharePopup ? " pd__overlay--visible" : ""}`} onClick={() => setSharePopup(false)} />
      <div className={`pd__share-sheet${sharePopup ? " pd__share-sheet--open" : ""}`}>
        <div className="pd__brand-sheet-handle" onClick={() => setSharePopup(false)}><span className="pd__brand-sheet-handle-bar" /></div>
        <button className="pd__brand-sheet-close" onClick={() => setSharePopup(false)}><FiX /></button>
        <h3 className="pd__share-sheet-title">Paylaş</h3>
        <p className="pd__share-sheet-sub">{info.name}-in profilini paylaş</p>
        <div className="pd__share-options">
          <button className="pd__share-option" onClick={handleCopyLink}>
            <div className="pd__share-option-icon">{copied ? <FiCheck /> : <FiLink />}</div>
            <span>{copied ? "Kopyalandı!" : "Linki kopyala"}</span>
          </button>
          <a className="pd__share-option" href={`https://wa.me/?text=${encodeURIComponent(`${info.name}-in profilinə bax: ${window.location.href}`)}`} target="_blank" rel="noopener noreferrer">
            <div className="pd__share-option-icon pd__share-option-icon--wa">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.107.549 4.09 1.51 5.814L.06 23.386a.75.75 0 00.921.921l5.573-1.451A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.667-.516-5.191-1.418l-.371-.22-3.844 1.001 1.022-3.73-.241-.384A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
            </div>
            <span>WhatsApp</span>
          </a>
          <a className="pd__share-option" href={`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(`${info.name}-in profilinə bax!`)}`} target="_blank" rel="noopener noreferrer">
            <div className="pd__share-option-icon pd__share-option-icon--tg">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </div>
            <span>Telegram</span>
          </a>
          <a className="pd__share-option" href={`mailto:?subject=${encodeURIComponent(`${info.name} — Insyde Profil`)}&body=${encodeURIComponent(`Salam! ${info.name}-in rəqəmsal profilinə bax: ${window.location.href}`)}`}>
            <div className="pd__share-option-icon pd__share-option-icon--mail"><FiMail /></div>
            <span>E-mail</span>
          </a>
        </div>
      </div>
    </div>
  );
}
