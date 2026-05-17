import { useRef, useEffect } from "react";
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
const ANIM_DURATION = 24; // seconds — must match CSS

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
  const trackRef   = useRef(null);
  const startX     = useRef(0);
  const frozenX    = useRef(0);
  const dragging   = useRef(false);
  const marqueeRef = useRef(null);

  // Register non-passive touchmove so we can preventDefault on horizontal swipe
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const handler = (e) => {
      if (!dragging.current) return;
      const delta = e.touches[0].clientX - startX.current;
      if (Math.abs(delta) > 6) e.preventDefault();
    };
    el.addEventListener("touchmove", handler, { passive: false });
    return () => el.removeEventListener("touchmove", handler);
  }, []);

  const freeze = () => {
    const track = trackRef.current;
    if (!track) return;
    const matrix = new DOMMatrix(getComputedStyle(track).transform);
    frozenX.current = matrix.m41;
    track.style.animation = "none";
    track.style.transform = `translateX(${frozenX.current}px)`;
  };

  const resume = (extraDelta = 0) => {
    const track = trackRef.current;
    if (!track) return;
    const totalX    = frozenX.current + extraDelta;
    const oneSet    = track.scrollWidth / SETS;
    // normalise into one-cycle range [0, oneSet)
    let progress = ((-totalX % oneSet) + oneSet) % oneSet / oneSet;
    const delay = -(progress * ANIM_DURATION);
    track.style.transform  = "";
    track.style.animation  = `cmc-scroll ${ANIM_DURATION}s ${delay}s linear infinite`;
  };

  /* ── Touch handlers ── */
  const onTouchStart = (e) => {
    freeze();
    startX.current  = e.touches[0].clientX;
    dragging.current = true;
  };

  const onTouchMove = (e) => {
    if (!dragging.current) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = e.touches[0].clientX - startX.current;
    track.style.transform = `translateX(${frozenX.current + delta}px)`;
  };

  const onTouchEnd = (e) => {
    if (!dragging.current) return;
    dragging.current = false;
    const delta = e.changedTouches[0].clientX - startX.current;
    resume(delta);
  };

  return (
    <div className="cmc-wrap">
      <div className="cmc-head">
        <span className="cmc-head__label">Kartlar</span>
        <h2 className="cmc-head__title">Brendlərin Seçimi</h2>
      </div>

      <div className="cmc-marquee" ref={marqueeRef}>
        <div
          className="cmc-marquee__track"
          ref={trackRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {Array.from({ length: SETS }).flatMap((_, si) =>
            CARDS.map((c) => <FlipCard key={`${si}-${c.id}`} card={c} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default CardMarquee;
