import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaInfo } from "react-icons/fa6";
import PackageModal from "../../ui/PackageModal/PackageModal";
import "./PackageSection.scss";

import Standart_image1 from "../../../assets/images/standart_image1.png";
import Standart_image2 from "../../../assets/images/standart_image2.png";
import Standart_image3 from "../../../assets/images/standart_image3.png";
import Pro_image1 from "../../../assets/images/pro_image1.png";
import Pro_image2 from "../../../assets/images/pro_image2.png";
import Pro_image3 from "../../../assets/images/pro_image3.png";
import Sahibkar_image1 from "../../../assets/images/sahibkar_image1.png";
import Sahibkar_image2 from "../../../assets/images/sahibkar_image2.png";
import Sahibkar_image3 from "../../../assets/images/sahibkar_image3.png";
import Biznes_image1 from "../../../assets/images/biznes_image1.png";
import Biznes_image2 from "../../../assets/images/biznes_image2.png";
import Biznes_image3 from "../../../assets/images/biznes_image3.png";

const corporateSoonMode = false;

const CORPORATE_PRICING = {
  maxUsers: 200,
  firstCardPrice: 52.9,
  extraCardPrice: 32.9,
  cardDiscountPerStep: 1,
  maxCardDiscount: 40,
  firstMonthlyPrice: 6.9,
  extraMonthlyPrice: 5.9,
  monthlyDiscountPerStep: 0.5,
  maxMonthlyDiscount: 40,
};

const formatPrice = (value) =>
  `${new Intl.NumberFormat("az-AZ", {
    minimumFractionDigits: Number(value) % 1 !== 0 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value)} ₼`;

const ferdiPackages = [
  {
    id: "standart",
    title: "Standart",
    description: "Əlaqə və sosial media məlumatlarınızı vahid profildə toplayın və asanlıqla paylaşın. NFC və ya QR ilə sürətli və müasir təqdimat əldə edin.",
    price: "21,90 ₼",
    priceNote: "1 Insyde kartı",
    monthly: "3.90 ₼",
    ctaLabel: "Standart seç",
    ctaClass: "pkg-cta--standard",
    link: "http://client.insyde.info",
    featured: false,
    featuredLabel: null,
    modal: {
      eyebrow: "Standart paket",
      heading: "Sürətli və praktik təqdimat",
      points: [
        "NFC ilə məlumatlarını bir toxunuşda paylaş.",
        "QR kod ilə istənilən cihazdan asan keçid.",
        "Bütün sosial linklərini bir profildə topla.",
        "Əlaqə məlumatların hər zaman əlçatan olsun.",
        "Profilini istədiyin vaxt yenilə.",
      ],
      imgTallLabel: Standart_image1,
      imgSmLabel1: Standart_image2,
      imgSmLabel2: Standart_image3,
    },
  },
  {
    id: "pro",
    title: "Pro",
    description: "Fərdi dizayn və analitika ilə şəxsi brendinizi daha peşəkar təqdim edin. Profilinizin performansını izləyərək təsirinizi artırın.",
    price: "34,90 ₼",
    priceNote: "1 Standart Insyde kartı · analitika · dizayn",
    monthly: "4.60 ₼",
    ctaLabel: "Pro seç",
    ctaClass: "pkg-cta--pro",
    link: "http://client.insyde.info",
    featured: true,
    featuredLabel: "Sevilən",
    modal: {
      eyebrow: "Pro paket",
      heading: "Daha çox nəzarət, daha güclü təsir",
      points: [
        "Standart paket özəllikləri.",
        "Fərdi kart və brendinə uyğun sistem.",
        "Analitika ilə profil baxışlarını izlə.",
        "Link kliklərini və aktivliyi gör.",
        "Ziyarətçi mənbələrini analiz et.",
      ],
      imgTallLabel: Pro_image1,
      imgSmLabel1: Pro_image2,
      imgSmLabel2: Pro_image3,
    },
  },
];

const biznesPackages = [
  {
    id: "sahibkar",
    title: "Sahibkar",
    description: "Həm şəxsi, həm də biznes məlumatlarınızı vahid profildə bir toxunuşla paylaşın.",
    price: "64,90 ₼",
    priceNote: "1 Elit Insyde kartı · sahibkar",
    monthly: "7.20 ₼",
    ctaLabel: "Sahibkar seç",
    ctaClass: "pkg-cta--standard",
    link: "http://business.insyde.info",
    featured: false,
    featuredLabel: null,
    modal: {
      eyebrow: "Sahibkar paket haqqında",
      heading: "Şirkətin siması, sənin əlindən",
      points: [
        "Şəxsi və biznes profilini vahid platformada cəmlə.",
        "Bütün əlaqə məlumatlarını saniyələr içində paylaş.",
        "Müştəri bazanı rəqəmsal kontaktlarla genişləndir.",
        "Sistem analitikası ilə profil performansını izlə.",
        "Fərdi dizayn ilə peşəkar biznes imici qazan.",
      ],
      imgTallLabel: Sahibkar_image1,
      imgSmLabel1: Sahibkar_image2,
      imgSmLabel2: Sahibkar_image3,
    },
  },
  {
    id: "korporativ",
    title: "Korporativ",
    description: "Komanda üçün vahid idarəetmə, fərdi profillər və mərkəzləşdirilmiş analitika.",
    ctaLabel: "Korporativ seç",
    ctaClass: "pkg-cta--featured",
    link: "http://business.insyde.info",
    featured: true,
    featuredLabel: "Seçilən",
    badge: "Min 2 ədəd",
    modal: {
      eyebrow: "Korporativ paket haqqında",
      heading: "Komandanı bir brend altında birləşdir",
      points: [
        "Limitsiz istifadəçi üçün vahid idarəetmə paneli.",
        "Korporativ üslubda fərdiləşdirilmiş komanda profilləri.",
        "Bütün rəqəmsal təqdimat kartlarının mərkəzləşdirilmiş idarəedilməsi.",
        "Komanda fəaliyyətinin ümumi analitikası və statistikası.",
        "Korporativ dəstək və sürətli sistem inteqrasiyası.",
      ],
      imgTallLabel: Biznes_image1,
      imgSmLabel1: Biznes_image2,
      imgSmLabel2: Biznes_image3,
    },
  },
];

function clampUserCount(value) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(CORPORATE_PRICING.maxUsers, Math.max(1, value));
}

function calculateCorporatePricing(userCount) {
  const safeUsers = clampUserCount(userCount);
  const cardRawTotal =
    safeUsers === 1
      ? CORPORATE_PRICING.firstCardPrice
      : CORPORATE_PRICING.firstCardPrice + (safeUsers - 1) * CORPORATE_PRICING.extraCardPrice;
  const monthlyRawTotal =
    safeUsers === 1
      ? CORPORATE_PRICING.firstMonthlyPrice
      : CORPORATE_PRICING.firstMonthlyPrice + (safeUsers - 1) * CORPORATE_PRICING.extraMonthlyPrice;
  const discountStepCount = Math.max(0, Math.floor((safeUsers - 2) / 2));
  const cardDiscountRate = Math.min(discountStepCount * CORPORATE_PRICING.cardDiscountPerStep, CORPORATE_PRICING.maxCardDiscount);
  const monthlyDiscountRate = Math.min(discountStepCount * CORPORATE_PRICING.monthlyDiscountPerStep, CORPORATE_PRICING.maxMonthlyDiscount);
  const cardDiscountAmount = Number((((safeUsers - 1) * CORPORATE_PRICING.extraCardPrice) * cardDiscountRate / 100).toFixed(2));
  const monthlyDiscountAmount = Number((((safeUsers - 1) * CORPORATE_PRICING.extraMonthlyPrice) * monthlyDiscountRate / 100).toFixed(2));

  return {
    safeUsers,
    cardTotal: Number((cardRawTotal - cardDiscountAmount).toFixed(2)),
    monthlyTotal: Number((monthlyRawTotal - monthlyDiscountAmount).toFixed(2)),
  };
}

function CorporatePriceBox() {
  const [userInput, setUserInput] = useState("1");
  const userCount = useMemo(() => {
    const parsed = parseInt(userInput, 10);
    return clampUserCount(Number.isNaN(parsed) ? 1 : parsed);
  }, [userInput]);
  const calc = useMemo(() => calculateCorporatePricing(userCount), [userCount]);

  const handleDecrease = () => setUserInput(String(clampUserCount(userCount - 1)));
  const handleIncrease = () => setUserInput(String(clampUserCount(userCount + 1)));

  const handleInputChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, "");
    if (!onlyDigits) { setUserInput(""); return; }
    setUserInput(String(clampUserCount(parseInt(onlyDigits, 10))));
  };

  const handleInputBlur = () => {
    if (!userInput) { setUserInput("1"); return; }
    setUserInput(String(clampUserCount(parseInt(userInput, 10) || 1)));
  };

  return (
    <div className="pkg-meta pkg-meta--business">
      <div className="pkg-price-block">
        <div className="pkg-price">{formatPrice(calc.cardTotal)}</div>
        <span className="pkg-price-note">
          <span className="pkg-price-dot" />
          Aylıq aktivlik · {formatPrice(calc.monthlyTotal)}
        </span>
      </div>
      <div className="pkg-counter-badge">
        <span className="pkg-counter-label">İstifadəçi sayı</span>
        <div className="pkg-counter-controls">
          <button type="button" className="pkg-counter-btn" onClick={handleDecrease} disabled={userCount <= 1}>-</button>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            className="pkg-counter-input"
            value={userInput}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            aria-label="İstifadəçi sayı"
          />
          <button type="button" className="pkg-counter-btn" onClick={handleIncrease} disabled={userCount >= CORPORATE_PRICING.maxUsers}>+</button>
        </div>
      </div>
    </div>
  );
}

function PackageCard({ pkg, onInfo }) {
  const isCorporateDynamic = pkg.id === "korporativ";

  return (
    <div className={`pkg-box${pkg.featured ? " pkg-box--featured" : ""}${(pkg.id === "korporativ" || pkg.id === "sahibkar") ? " pkg-box--business" : ""}`}>
      {pkg.featured && pkg.featuredLabel && (
        <span className="pkg-featured-badge">{pkg.featuredLabel}</span>
      )}

      <div className="pkg-box-top">
        <div className="pkg-title-row">
          <h2 className="pkg-title">{pkg.title}</h2>
          {pkg.badge && <span className="pkg-business-badge">{pkg.badge}</span>}
        </div>
        <p className="pkg-desc">{pkg.description}</p>
      </div>

      <div className="pkg-box-bottom">
        {isCorporateDynamic ? (
          <CorporatePriceBox />
        ) : (
          <div className="pkg-meta">
            <div className="pkg-price-block">
              <div className="pkg-price">{pkg.price}</div>
              <span className="pkg-price-note">
                <span className="pkg-price-dot" />
                {pkg.priceNote}
              </span>
            </div>
            <div className="pkg-activation">
              <span className="pkg-activation-text">
                Aylıq aktivlik · <span className="pkg-activation-amount">{pkg.monthly}</span>
              </span>
            </div>
          </div>
        )}

        <div className="pkg-cta-row">
          <Link to={pkg.link} target="_blank" className={`pkg-cta ${pkg.ctaClass}`}>
            {pkg.ctaLabel}
          </Link>
          <button className="pkg-info-btn" onClick={() => onInfo(pkg)} aria-label="Ətraflı məlumat">
            <FaInfo />
          </button>
        </div>
      </div>
    </div>
  );
}

function PackageSection() {
  const [activeTab, setActiveTab] = useState("ferdi");
  const [modalPkg, setModalPkg] = useState(null);
  const packages = activeTab === "ferdi" ? ferdiPackages : biznesPackages;

  return (
    <section className="pkg-section">
      <div className="pkg-section__inner">
        <div className="pkg-tabs">
          <div className="pkg-tabs-track">
            <div className={`pkg-tabs-slider${activeTab === "biznes" && !corporateSoonMode ? " pkg-tabs-slider--right" : ""}`} />
            <button
              className={`pkg-tab${activeTab === "ferdi" ? " pkg-tab--active" : ""}`}
              onClick={() => setActiveTab("ferdi")}
              type="button"
            >
              <span className="pkg-tab-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              Fərdi
            </button>
            <button
              className={`pkg-tab pkg-tab--corporate${activeTab === "biznes" && !corporateSoonMode ? " pkg-tab--active" : ""}${corporateSoonMode ? " pkg-tab--disabled" : ""}`}
              onClick={() => !corporateSoonMode && setActiveTab("biznes")}
              type="button"
            >
              {corporateSoonMode && <span className="pkg-tab-ribbon">Tezliklə</span>}
              <span className="pkg-tab-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 7V5a4 4 0 018 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              Biznes
            </button>
          </div>
        </div>

        <div className="pkg-grid pkg-grid--2col">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onInfo={setModalPkg} />
          ))}
        </div>
      </div>

      {modalPkg && <PackageModal pkg={modalPkg} onClose={() => setModalPkg(null)} />}
    </section>
  );
}

export default PackageSection;
