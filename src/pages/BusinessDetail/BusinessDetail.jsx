import React, { useState, useEffect } from "react";
import {
  FiArrowUpRight,
  FiX,
  FiShare2,
  FiCheck,
  FiLink,
  FiMail,
  FiLock,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import * as BsIcons from "react-icons/bs";
import * as AiIcons from "react-icons/ai";
import * as BiIcons from "react-icons/bi";
import * as RiIcons from "react-icons/ri";
import { IoIosMail } from "react-icons/io";
import "./BusinessDetail.scss";
import { Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;

function normalizeHexColor(color, fallback = "c9a227") {
  const raw = String(color || fallback).replace("#", "").trim();
  return /^[0-9a-fA-F]{6}$/.test(raw) ? raw : fallback;
}

function buildHeroGradient(system = {}) {
  const hex = normalizeHexColor(system.color);
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);

  if (system.mode === "light") {
    return [
      `radial-gradient(ellipse 80% 60% at 20% 28%, rgba(${r}, ${g}, ${b}, 0.5) 0%, transparent 64%)`,
      `radial-gradient(ellipse 72% 58% at 78% 64%, rgba(${Math.round(r * 0.85)}, ${Math.round(g * 0.85)}, ${Math.round(b * 0.85)}, 0.34) 0%, transparent 62%)`,
      `linear-gradient(155deg, #f4eee3 0%, #${hex} 58%, #805611 100%)`,
    ].join(", ");
  }

  return [
    `radial-gradient(ellipse 78% 60% at 16% 24%, rgba(${Math.round(r * 0.7)}, ${Math.round(g * 0.7)}, ${Math.round(b * 0.7)}, 0.72) 0%, transparent 62%)`,
    `radial-gradient(ellipse 58% 68% at 78% 78%, rgba(${Math.round(r * 0.48)}, ${Math.round(g * 0.48)}, ${Math.round(b * 0.48)}, 0.62) 0%, transparent 62%)`,
    `radial-gradient(ellipse 92% 44% at 52% 46%, rgba(${Math.round(r * 0.34)}, ${Math.round(g * 0.34)}, ${Math.round(b * 0.34)}, 0.42) 0%, transparent 72%)`,
    `linear-gradient(155deg, #0b0b0b 0%, #${hex} 54%, #080706 100%)`,
  ].join(", ");
}

function buildThemeStyle(system = {}) {
  const hex = normalizeHexColor(system.color);
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const isLight = system.mode === "light";

  return {
    "--accent": `#${hex}`,
    "--accent-soft": `rgba(${r}, ${g}, ${b}, ${isLight ? 0.12 : 0.16})`,
    "--border": `rgba(${r}, ${g}, ${b}, ${isLight ? 0.14 : 0.18})`,
    "--border-strong": `rgba(${r}, ${g}, ${b}, ${isLight ? 0.22 : 0.28})`,
    "--icon-bg": `rgba(${r}, ${g}, ${b}, ${isLight ? 0.12 : 0.16})`,
    "--text-on-accent": luminance > 0.62 ? "#0f0e0c" : "#ffffff",
  };
}

function resolveMediaUrl(url) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (!API_BASE) return url;

  try {
    return new URL(url, API_BASE).toString();
  } catch {
    return url;
  }
}

function normalizeSkills(value) {
  const result = [];

  const visit = (item) => {
    if (Array.isArray(item)) {
      item.forEach(visit);
      return;
    }

    if (item == null) return;

    if (typeof item !== "string") {
      result.push(String(item));
      return;
    }

    const trimmed = item.trim();
    if (!trimmed) return;

    const firstChar = trimmed[0];
    if (firstChar === "[" || firstChar === "{" || firstChar === "\"") {
      try {
        visit(JSON.parse(trimmed));
        return;
      } catch {
        // some legacy skill values are plain text
      }
    }

    result.push(trimmed);
  };

  visit(value);
  return [...new Set(result.map((skill) => skill.trim()).filter(Boolean))];
}

function getIcon(code) {
  if (!code) return <FiLink />;
  const libs = {
    Fa: FaIcons,
    Md: MdIcons,
    Bs: BsIcons,
    Ai: AiIcons,
    Bi: BiIcons,
    Ri: RiIcons,
    Io: { IoIosMail },
  };
  const lib = libs[code.slice(0, 2)];
  if (!lib) return <FiLink />;
  const C = lib[code];
  return C ? <C /> : <FiLink />;
}

function buildHref(link) {
  const url = link.link || link.url || "";
  const name = (link.name || "").toLowerCase();
  if (name.includes("zəng") || name.includes("telefon") || name.includes("call") || name.includes("phone"))
    return `tel:${url}`;
  if (name.includes("whatsapp")) {
    if (url.startsWith("http")) return url;
    return `https://wa.me/${url.replace(/[^\d+]/g, "")}`;
  }
  if (name.includes("mesaj") || name.includes("sms"))
    return url.startsWith("http") ? url : `sms:${url}`;
  if (name.includes("email") || name.includes("e-poçt") || name.includes("mail"))
    return url.startsWith("http") ? url : `mailto:${url}`;
  if (name.includes("telegram"))
    return url.startsWith("http") ? url : `https://t.me/${url.replace("@", "")}`;
  if (!url.startsWith("http") && !url.startsWith("tel:") && !url.startsWith("mailto:"))
    return `https://${url}`;
  return url;
}

function groupLinks(linkSide) {
  const contact = [], social = [], additional = [];
  (linkSide || []).forEach((l) => {
    const cat = (l.category || l.all_category || "").toLowerCase().trim();
    const name = (l.name || "").toLowerCase();
    if (
      cat === "contact" || cat === "elaqe" || cat === "əlaqə" ||
      name.includes("zəng") || name.includes("telefon") || name.includes("call") || name.includes("phone") ||
      name.includes("mesaj") || name.includes("whatsapp") || name.includes("sms") ||
      name.includes("email") || name.includes("e-poçt") || name.includes("mail") ||
      name.includes("telegram")
    ) {
      contact.push(l);
    } else if (
      cat === "additional" || cat === "elave" || cat === "əlavə" ||
      name.includes("veb") || name.includes("website") || name.includes("portfolio")
    ) {
      additional.push(l);
    } else {
      social.push(l);
    }
  });
  return { contact, social, additional };
}

function LinkSection({ label, items, onLinkClick }) {
  if (!items || !items.length) return null;
  return (
    <div className="bd__section">
      <p className="bd__section-label">{label}</p>
      <div className="bd__section-group">
        {items.map((item) => {
          const href = buildHref(item);
          const icon = getIcon(item.icon || item.icon_code);
          const isExternal = href.startsWith("http");
          return (
            <a
              key={item.id}
              href={href}
              className="bd__row"
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={() => onLinkClick && onLinkClick(item)}
            >
              <div className="bd__row-left">
                <div className="bd__row-icon">{icon}</div>
                <div className="bd__row-text">
                  <span className="bd__row-title">{item.name}</span>
                </div>
              </div>
              <FiArrowUpRight className="bd__row-arrow" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

function BusinessDetail({ hashId, scanType = "link" }) {
  const [isDark] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("businessDetailTheme") !== "light";
  });
  const [sharePopup, setSharePopup] = useState(false);
  const [brandPopup, setBrandPopup] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  useEffect(() => {
    if (!hashId) return;

    const sessionKey = `viewed_business_${hashId}_${scanType}`;
    const alreadyViewed = sessionStorage.getItem(sessionKey);

    const scanSuffix = scanType === "qr" ? "/qr/" : scanType === "nfc" ? "/nfc/" : "/";
    fetch(`${API_BASE}/api/v1/business/person/${hashId}${scanSuffix}`)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.json();
      })
      .then((data) => {
        setProfile(data?.data || data);
        setIsLoading(false);
        if (!alreadyViewed) {
          sessionStorage.setItem(sessionKey, "1");
        }
      })
      .catch((e) => {
        setError(`Profil yüklənə bilmədi (${e.message})`);
        setIsLoading(false);
      });
  }, [hashId, scanType]);

  useEffect(() => {
    localStorage.setItem("businessDetailTheme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const setVh = () =>
      document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    setVh();
    window.addEventListener("resize", setVh);
    window.addEventListener("orientationchange", () => setTimeout(setVh, 250));
    return () => {
      window.removeEventListener("resize", setVh);
      window.removeEventListener("orientationchange", setVh);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = brandPopup || sharePopup ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [brandPopup, sharePopup]);

  const handleShare = async () => {
    const shareName = profile?.user_info?.name || "Insyde Profil";
    const shareRole = profile?.user_info?.work || "";
    const shareUrl = profile?.user_info?.profile_path || window.location.href;
    const data = {
      title: shareRole ? `${shareName} — ${shareRole}` : shareName,
      text: `${shareName}-in rəqəmsal kartını yoxlayın.`,
      url: shareUrl,
    };
    if (navigator.share) {
      try { await navigator.share(data); } catch {
        // user cancelled
      }
    } else {
      setSharePopup(true);
    }
  };

  const handleCopyLink = async () => {
    const copyUrl = profile?.user_info?.profile_path || window.location.href;
    try {
      await navigator.clipboard.writeText(copyUrl);
    } catch {
      const el = document.createElement("textarea");
      el.value = copyUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLinkClick = async (link, scope = "person") => {
    const linkId = link?.id;
    if (!linkId) return;
    const storageKey = `business_click_${scope}_${hashId}_${linkId}`;
    const currentCount = parseInt(localStorage.getItem(storageKey) || "0", 10);
    if (currentCount >= 3) return;
    localStorage.setItem(storageKey, String(currentCount + 1));
    const clickType = scope === "company" ? "company-link" : "social-link";
    try {
      await fetch(`${API_BASE}/api/v1/business/${clickType}/${linkId}/click/`, { method: "POST" });
    } catch {
      // best effort
    }
  };

  const displayError = !hashId ? "Profil tapılmadı." : error;

  if (displayError) {
    return (
      <div className="loading_bd loading_bd--dark" style={{ flexDirection: "column", gap: 12 }}>
        <p style={{ color: "#d4af37", fontSize: 14 }}>{displayError}</p>
        <Link to="/" style={{ color: "#d4af37", fontSize: 12 }}>Ana səhifəyə qayıt</Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`loading_bd ${isDark ? "loading_bd--dark" : "loading_bd--light"}`}>
        <div className="loading_bd__content">
          <div className="loading_bd__wordmark">
            {"Insyde".split("").map((char, i) => (
              <span key={i} className="loading_bd__char" style={{ animationDelay: `${i * 0.08}s` }}>
                {char}
              </span>
            ))}
          </div>
          <div className="loading_bd__bar-wrap">
            <div className="loading_bd__bar" />
          </div>
          <span className="loading_bd__sub">yüklənir</span>
        </div>
      </div>
    );
  }

  const info = profile?.user_info || {};
  const company = profile?.company_info || null;
  const system = profile?.system || {};
  const links = profile?.link_side || [];
  const isBlocked = profile?.card?.status === "blocked";
  const personName = info.name || "Adsız profil";
  const personRole = info.work || "";
  const personAbout = info.about || "";
  const personSkills = normalizeSkills(info.skills).slice(0, 3);
  const personImage = resolveMediaUrl(info.image);
  const profileUrl = info.profile_path || window.location.href;
  const companySkills = normalizeSkills(company?.skills);
  const hasCompany = !!company;
  const grouped = groupLinks(links);
  const companyGrouped = groupLinks(company?.link_side || []);
  const companyName = company?.name || "Şirkət";
  const companyLogo = resolveMediaUrl(company?.image);
  const heroLogoLabel = companyName || personName;
  const heroGradient = buildHeroGradient(system);
  const themeMode = system.mode === "light" || system.mode === "dark"
    ? system.mode
    : isDark ? "dark" : "light";
  const themeStyle = buildThemeStyle(system);

  const brandSheet = (
    <>
      <div
        className={`bd__overlay ${brandPopup ? "bd__overlay--visible" : ""}`}
        onClick={() => setBrandPopup(false)}
      />
      <div className={`bd__brand-sheet ${brandPopup ? "bd__brand-sheet--open" : ""}`}>
        <div className="bd__sheet-handle" onClick={() => setBrandPopup(false)}>
          <span className="bd__sheet-handle-bar" />
        </div>
        <button className="bd__sheet-close" onClick={() => setBrandPopup(false)}><FiX /></button>
        <div className="bd__brand-logo">
          <span className="bd__brand-logo-text">Insyde</span>
          <span className="bd__brand-logo-dot" />
        </div>
        <p className="bd__brand-tagline">Rəqəmsal təqdimatın yeni standartı.</p>
        <p className="bd__brand-desc">
          Insyde müasir peşəkarlar üçün hazırlanmış rəqəmsal təqdimat platformasıdır.
          Digital kart vasitəsilə sosial şəbəkələrinizi, əlaqə məlumatlarınızı,
          portfelinizi və digər vacib linklərinizi bir profildə toplayaraq bir toxunuşla paylaşa bilərsiniz.
        </p>
        <a href="/" className="bd__brand-cta">Insyde ilə tanış olun <FiArrowUpRight /></a>
      </div>
    </>
  );

  if (isBlocked) {
    return (
      <div className={`bd bd--${themeMode}`} style={themeStyle}>
        <div className="bd__shell">
          <div className="bd__blocked">
            <div className="bd__blocked-icon"><FiLock /></div>
            <h2 className="bd__blocked-title">Kart bloklanmışdır</h2>
            <p className="bd__blocked-desc">Bu profil hal-hazırda aktiv deyil.</p>
            <div className="bd__copyright" style={{ marginTop: "auto" }}>
              Powered by{" "}
              <button
                type="button"
                className="bd__copyright-link"
                onClick={() => setBrandPopup(true)}
              >
                Insyde
              </button>
            </div>
          </div>
        </div>
        {brandSheet}
      </div>
    );
  }

  return (
    <div className={`bd bd--${themeMode}`} style={themeStyle}>
      <div className="bd__shell">
        <section className={`bd__hero ${aboutOpen ? "bd__hero--about" : ""}`}>
          <div className="bd__hero-logo-area" style={{ background: heroGradient }}>
            {companyLogo ? (
              <img src={companyLogo} alt={heroLogoLabel} className="bd__hero-logo-img" />
            ) : (
              <span className="bd__hero-logo-name">{heroLogoLabel}</span>
            )}
          </div>

          <div className="bd__hero-bar">
            <div className="bd__hero-bar-main">
              <div className="bd__avatar-space" />
              <div className="bd__hero-bar-info">
                <div className="bd__hero-copy">
                  <h1 className="bd__hero-name">{personName}</h1>
                  {personRole && <p className="bd__hero-role">{personRole}</p>}
                </div>
                <div className="bd__hero-actions">
                  <button
                    type="button"
                    className="bd__hero-about-btn"
                    onClick={() => setAboutOpen((open) => !open)}
                    aria-expanded={aboutOpen}
                  >
                    Haqqında
                  </button>
                  <button className="bd__hero-share" onClick={handleShare} aria-label="Paylaş">
                    <FiShare2 />
                  </button>
                </div>
              </div>
            </div>
            <div className="bd__hero-about-panel">
              <div className="bd__hero-about-inner">
                <p className="bd__hero-about-text">{personAbout || "Məlumat əlavə edilməyib."}</p>
                {personSkills.length > 0 && (
                  <div className="bd__hero-skill-list">
                    {personSkills.map((skill) => (
                      <span key={skill} className="bd__hero-skill">{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bd__avatar-wrap">
            {personImage ? (
              <img src={personImage} alt={personName} className="bd__avatar-img" />
            ) : (
              <div className="bd__avatar-placeholder" />
            )}
          </div>
        </section>

        {hasCompany && (
          <div className="bd__tabs">
            <button
              className={`bd__tab ${activeTab === "personal" ? "bd__tab--active" : ""}`}
              onClick={() => setActiveTab("personal")}
            >
              <span className="bd__tab-label">Fərdi</span>
            </button>
            <button
              className={`bd__tab ${activeTab === "company" ? "bd__tab--active" : ""}`}
              onClick={() => setActiveTab("company")}
            >
              <span className="bd__tab-label">{companyName}</span>
            </button>
            <span className={`bd__tab-indicator ${activeTab === "company" ? "bd__tab-indicator--right" : ""}`} />
          </div>
        )}

        <section className="bd__body">
          <div className="bd__body-inner">
            {activeTab === "personal" ? (
              <>
                <LinkSection label="Əlaqə linkləri" items={grouped.contact} onLinkClick={handleLinkClick} />
                <LinkSection label="Sosial linklər" items={grouped.social} onLinkClick={handleLinkClick} />
                <LinkSection label="Əlavə linklər" items={grouped.additional} onLinkClick={handleLinkClick} />
                {grouped.contact.length === 0 && grouped.social.length === 0 && grouped.additional.length === 0 && (
                  <div className="bd__empty">
                    <FiLink />
                    <p>Hələ link əlavə edilməyib</p>
                  </div>
                )}
              </>
            ) : (
              <>
                {(company?.about || companySkills.length > 0) && (
                  <div className="bd__company-card">
                    {companyName && <h2 className="bd__company-card-name">{companyName}</h2>}
                    {company?.work && <span className="bd__company-card-badge">{company.work}</span>}
                    {company?.about && <p className="bd__company-card-about">{company.about}</p>}
                    {companySkills.length > 0 && (
                      <div className="bd__skills">
                        {companySkills.map((s, i) => <span key={i} className="bd__skill">{s}</span>)}
                      </div>
                    )}
                  </div>
                )}
                <LinkSection
                  label="Əlaqə linkləri"
                  items={companyGrouped.contact}
                  onLinkClick={(link) => handleLinkClick(link, "company")}
                />
                <LinkSection
                  label="Sosial linklər"
                  items={companyGrouped.social}
                  onLinkClick={(link) => handleLinkClick(link, "company")}
                />
                <LinkSection
                  label="Əlavə linklər"
                  items={companyGrouped.additional}
                  onLinkClick={(link) => handleLinkClick(link, "company")}
                />
                {companyGrouped.contact.length === 0 && companyGrouped.social.length === 0 && companyGrouped.additional.length === 0 && (
                  <div className="bd__empty">
                    <FiLink />
                    <p>Şirkət linki əlavə edilməyib</p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <div className="bd__copyright">
          Powered by{" "}
          <button
            type="button"
            className="bd__copyright-link"
            onClick={() => setBrandPopup(true)}
          >
            Insyde
          </button>
        </div>
      </div>

      {brandSheet}

      <div
        className={`bd__overlay ${sharePopup ? "bd__overlay--visible" : ""}`}
        onClick={() => setSharePopup(false)}
      />
      <div className={`bd__share-sheet ${sharePopup ? "bd__share-sheet--open" : ""}`}>
        <div className="bd__sheet-handle" onClick={() => setSharePopup(false)}>
          <span className="bd__sheet-handle-bar" />
        </div>
        <button className="bd__sheet-close" onClick={() => setSharePopup(false)}><FiX /></button>
        <h3 className="bd__share-title">Paylaş</h3>
        <p className="bd__share-sub">{personName}-in profilini paylaş</p>
        <div className="bd__share-options">
          <button className="bd__share-opt" onClick={handleCopyLink}>
            <div className="bd__share-opt-icon">{copied ? <FiCheck /> : <FiLink />}</div>
            <span>{copied ? "Kopyalandı!" : "Linki kopyala"}</span>
          </button>
          <a
            className="bd__share-opt"
            href={`https://wa.me/?text=${encodeURIComponent(`${personName}-in profilinə bax: ` + profileUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="bd__share-opt-icon bd__share-opt-icon--wa"><FaWhatsapp /></div>
            <span>WhatsApp</span>
          </a>
          <a
            className="bd__share-opt"
            href={`https://t.me/share/url?url=${encodeURIComponent(profileUrl)}&text=${encodeURIComponent(`${personName}-in profilinə bax!`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="bd__share-opt-icon bd__share-opt-icon--tg"><FiShare2 /></div>
            <span>Telegram</span>
          </a>
          <a
            className="bd__share-opt"
            href={`mailto:?subject=${encodeURIComponent(`${personName} — Insyde Profil`)}&body=${encodeURIComponent(`${personName}-in profilinə bax: ` + profileUrl)}`}
          >
            <div className="bd__share-opt-icon bd__share-opt-icon--mail"><FiMail /></div>
            <span>E-mail</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default BusinessDetail;
