import "./WhoSection.scss";

const cards = [
  {
    title: "Startapçılar",
    text: "Layihə məlumatlarınızı, təqdimat linklərinizi və əlaqə vasitələrinizi bir profildə toplayaraq investor və tərəfdaşlarla paylaşın.",
    color: "#d4af37",
    tags: ["İnvestor", "Networking"],
  },
  {
    title: "Sahibkarlar",
    text: "Biznesinizin sosial şəbəkələrini, əlaqə məlumatlarını və vacib linklərini bir toxunuşla investor və müştərilərə təqdim edin.",
    color: "#7B8FA8",
    tags: ["Biznes", "Müştəri"],
  },
  {
    title: "Təhsil",
    text: "Müəllimlər, təlimçilər və tədris mərkəzləri üçün dərs mövzuları, qeydiyyat linkləri və əlaqə məlumatlarını bir profildə birləşdirin.",
    color: "#A89B74",
    tags: ["Tədris", "Kurs"],
  },
  {
    title: "Səhiyyə",
    text: "Həkimlər, klinikalar və tibb mütəxəssisləri əlaqə məlumatlarını, ünvan və peşəkar profilini pasiyentlərlə asanlıqla paylaşa bilər.",
    color: "#9E7474",
    tags: ["Klinika", "Pasiyent"],
  },
  {
    title: "Hüquq & Maliyyə",
    text: "Hüquqşünaslar, maliyyə məsləhətçiləri və brokerlər xidmət sahələrini, sertifikat linklərini və əlaqə vasitələrini bir profildə toplayır.",
    color: "#d4af37",
    tags: ["Hüquq", "Maliyyə"],
  },
  {
    title: "Yaradıcı",
    text: "Dizaynerlər, fotoqraflar, videoqraflar və kontent yaradıcıları portfellərini, sosial platformalarını bir link ilə dünyaya açır.",
    color: "#7B8FA8",
    tags: ["Portfolio", "Kontent"],
  },
];

function WhoSection() {
  return (
    <section className="who-section">
      <div className="who-section__inner">
        <div className="who-grid">
          {cards.map((card) => (
            <article key={card.title} className="who-card">
              <div className="who-card__top" style={{ background: card.color }}>
                <span className="who-card__icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle cx="14" cy="14" r="14" fill="rgba(255,255,255,0.18)" />
                    <circle cx="14" cy="14" r="5" fill="white" />
                    <circle cx="14" cy="5"  r="2.5" fill="white" />
                    <circle cx="14" cy="23" r="2.5" fill="white" />
                    <circle cx="5"  cy="14" r="2.5" fill="white" />
                    <circle cx="23" cy="14" r="2.5" fill="white" />
                  </svg>
                </span>
              </div>
              <div className="who-card__body">
                <h3 className="who-card__title">{card.title}</h3>
                <p className="who-card__text">{card.text}</p>
                <div className="who-card__tags">
                  {card.tags.map((t) => (
                    <span key={t} className="who-card__tag">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhoSection;
