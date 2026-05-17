import "./UseSection.scss";

const WA = (text) =>
  `https://wa.me/994519238018?text=${encodeURIComponent(text)}`;

const WA_INFO     = WA("Salam! Insyde haqqında ətraflı məlumat almaq istəyirəm.✨");
const WA_STANDART = WA("Salam! Insyde Standart kart sifariş etmək istəyirəm.✨");
const WA_PRO      = WA("Salam! Insyde Pro kart sifariş etmək istəyirəm.✨");
const WA_BIZNES   = WA("Salam! Insyde Biznes təqdimat kartı haqqında ətraflı məlumat almaq istəyirəm.✨");

const features = [
  "NFC texnologiyası",
  "QR kod dəstəyi",
  "Sosial linklər",
  "Əlaqə məlumatları",
  "Analitika paneli",
  "Şəxsiləşdirmə",
];

const steps = [
  { n: "01", title: "Profilini yarat",       desc: "Məlumatlarını bir profildə topla" },
  { n: "02", title: "Kartını əldə et",       desc: "İstəyə uyğun hazırlanan kart sənə göndərilir" },
  { n: "03", title: "Bir toxunuşla paylaş",  desc: "NFC ilə dərhal məlumatlarını ötür" },
];

const versions = [
  {
    name:    "Standart kart",
    price:   "21.90 ₼",
    monthly: "4.90 ₼/ay",
    waUrl:   WA_STANDART,
    soon:    false,
  },
  {
    name:    "Pro kart",
    price:   "36.90 ₼",
    monthly: "5.90 ₼/ay",
    waUrl:   WA_PRO,
    soon:    false,
  },
  {
    name:    "Biznes təqdimat kartı",
    price:   null,
    monthly: null,
    waUrl:   WA_BIZNES,
    soon:    true,
  },
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="var(--accent-soft)" />
      <path d="M4.5 8l2.5 2.5 4.5-4.5" stroke="var(--accent)" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UseSection() {
  return (
    <section className="use-section">
      <div className="use-section__inner">
        <div className="use-cols">

          {/* ── Left: Özəlliklər ── */}
          <div className="use-col use-col--list">
            <span className="use-col__label">Özəlliklər</span>
            <ul className="use-features">
              {features.map((f) => (
                <li key={f} className="use-feature">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Middle: İşləmə axını ── */}
          <div className="use-col use-col--main">
            <h3 className="use-col__heading">Rəqəmsal Təqdimat Kartı</h3>
            <p className="use-col__body">
              Profilini yarat, kartını əldə et və bir toxunuşla bütün məlumatlarını
              qarşı tərəfə ötür. Kağız kart dövrü artıq bitdi.
            </p>
            <ol className="use-steps">
              {steps.map((s) => (
                <li key={s.n} className="use-step">
                  <span className="use-step__num">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={WA_INFO}
              className="use-col__btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Daha ətraflı
            </a>
          </div>

          {/* ── Right: Versiyalar ── */}
          <div className="use-col use-col--versions">
            <span className="use-col__dark-tag">Versiyalar</span>
            <div className="use-versions">
              {versions.map((v) => (
                <div key={v.name} className={`use-ver${v.soon ? " use-ver--soon" : ""}`}>
                  <div className="use-ver__info">
                    <p className="use-ver__name">{v.name}</p>
                    {v.soon ? (
                      <span className="use-ver__soon-badge">Tezliklə</span>
                    ) : (
                      <div className="use-ver__prices">
                        <span className="use-ver__price">{v.price}</span>
                        <span className="use-ver__monthly">+ {v.monthly}</span>
                      </div>
                    )}
                  </div>
                  <a
                    href={v.waUrl}
                    className={`use-ver__btn${v.soon ? " use-ver__btn--muted" : ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    İndi əldə et
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default UseSection;
