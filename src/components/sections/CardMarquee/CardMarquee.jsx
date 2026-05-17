import { FiArrowRight } from "react-icons/fi";
import cardDesign from "../../../assets/images/insyde-card-design.png";
import "./CardMarquee.scss";

const WA = (text) =>
  `https://wa.me/994519238018?text=${encodeURIComponent(text)}`;

const CARDS = [
  {
    id: 1,
    image: cardDesign,
    name: "İnsyde",
    tag: "Standart",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: "21.90 ₼",
    waUrl: WA("Salam! Insyde Standart kart sifariş etmək istəyirəm.✨"),
  },
  {
    id: 2,
    image: cardDesign,
    name: "İnsyde",
    tag: "Pro",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: "36.90 ₼",
    waUrl: WA("Salam! Insyde Pro kart sifariş etmək istəyirəm.✨"),
  },
  {
    id: 3,
    image: cardDesign,
    name: "İnsyde",
    tag: "Biznes",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: null,
    waUrl: WA("Salam! Insyde Biznes təqdimat kartı haqqında ətraflı məlumat almaq istəyirəm.✨"),
  },
  {
    id: 4,
    image: cardDesign,
    name: "İnsyde",
    tag: "Elit",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: null,
    waUrl: WA("Salam! Insyde Elit kart haqqında ətraflı məlumat almaq istəyirəm.✨"),
  },
];

const SETS = 3;

function FlipCard({ card }) {
  return (
    <div className="cmc-card">
      <div className="cmc-card__inner">
        <div className="cmc-card__front">
          <img src={card.image} alt={`${card.name} ${card.tag}`} draggable="false" />
        </div>
        <div className="cmc-card__back">
          <h3 className="cmc-card__back-name">{card.name}</h3>
          <p className="cmc-card__back-desc">{card.desc}</p>
          <a
            href={card.waUrl}
            className="cmc-card__back-btn"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            Əldə et <FiArrowRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

function CardMarquee() {
  return (
    <div className="cmc-wrap">
      <div className="cmc-head">
        <span className="cmc-head__label">Kartlar</span>
        <h2 className="cmc-head__title">Brendlərin Seçimi</h2>
      </div>

      <div className="cmc-marquee">
        <div className="cmc-marquee__track">
          {Array.from({ length: SETS }).flatMap((_, si) =>
            CARDS.map((c) => <FlipCard key={`${si}-${c.id}`} card={c} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default CardMarquee;
