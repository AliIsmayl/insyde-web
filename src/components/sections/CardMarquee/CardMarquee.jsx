import { useRef, useEffect, useState, useCallback } from "react";
import cardDesign from "../../../assets/images/insyde-card-design.png";
import "./CardMarquee.scss";

const WA = (text) =>
  `https://wa.me/994519238018?text=${encodeURIComponent(text)}`;

const WA_URL = WA("Salam! Insyde kartı əldə etmək istəyirəm.✨");

const CARDS = [
  {
    id: 1,
    image: cardDesign,
    name: "İnsyde",
    tag: "Standart",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: "21.90 ₼",
    waUrl: WA_URL,
  },
  {
    id: 2,
    image: cardDesign,
    name: "İnsyde",
    tag: "Pro",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: "36.90 ₼",
    waUrl: WA_URL,
  },
  {
    id: 3,
    image: cardDesign,
    name: "İnsyde",
    tag: "Biznes",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: null,
    waUrl: WA_URL,
  },
  {
    id: 4,
    image: cardDesign,
    name: "İnsyde",
    tag: "Elit",
    desc: "Rəqəmsal təqdimat kartı. İnsyde ilə rəqəmsal profilinizi bir toxunuşla sürətli və gözoxşayan təqdimat üçün.",
    price: null,
    waUrl: WA_URL,
  },
];

const SETS = 3;
const ANIM_DURATION = 24;

function FlipCard({ card, cardKey, flipped }) {
  return (
    <div
      className={`cmc-card${flipped ? " cmc-card--flipped" : ""}`}
      data-card-key={cardKey}
    >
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
            Əldə et
          </a>
        </div>
      </div>
    </div>
  );
}

function CardMarquee() {
  const [flippedKey, setFlippedKey] = useState(null);
  const flippedKeyRef  = useRef(null);
  const trackRef       = useRef(null);
  const startXRef      = useRef(0);
  const frozenXRef     = useRef(0);
  const dragMovedRef   = useRef(false);
  const touchActiveRef = useRef(false);
  const marqueeRef     = useRef(null);

  useEffect(() => {
    flippedKeyRef.current = flippedKey;
  }, [flippedKey]);

  const freeze = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const matrix = new DOMMatrix(getComputedStyle(track).transform);
    frozenXRef.current = matrix.m41;
    track.style.animation = "none";
    track.style.transform = `translateX(${frozenXRef.current}px)`;
  }, []);

  const resume = useCallback((extraDelta = 0) => {
    const track = trackRef.current;
    if (!track) return;
    const totalX  = frozenXRef.current + extraDelta;
    const oneSet  = track.scrollWidth / SETS;
    const progress = ((-totalX % oneSet) + oneSet) % oneSet / oneSet;
    const delay    = -(progress * ANIM_DURATION);
    track.style.transform = "";
    track.style.animation = `cmc-scroll ${ANIM_DURATION}s ${delay}s linear infinite`;
  }, []);

  /* Non-passive touchmove: prevent page scroll during horizontal drag */
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const handler = (e) => {
      if (!touchActiveRef.current) return;
      const delta = e.touches[0].clientX - startXRef.current;
      if (Math.abs(delta) > 6) e.preventDefault();
    };
    el.addEventListener("touchmove", handler, { passive: false });
    return () => el.removeEventListener("touchmove", handler);
  }, []);

  const onTouchStart = useCallback((e) => {
    startXRef.current    = e.touches[0].clientX;
    dragMovedRef.current = false;
    touchActiveRef.current = true;
    if (!flippedKeyRef.current) freeze();
  }, [freeze]);

  const onTouchMove = useCallback((e) => {
    if (flippedKeyRef.current) return;
    const delta = e.touches[0].clientX - startXRef.current;
    if (Math.abs(delta) > 6) {
      dragMovedRef.current = true;
      const track = trackRef.current;
      if (track) track.style.transform = `translateX(${frozenXRef.current + delta}px)`;
    }
  }, []);

  const onTouchEnd = useCallback((e) => {
    touchActiveRef.current = false;
    const touch  = e.changedTouches[0];
    const deltaX = touch.clientX - startXRef.current;

    if (!dragMovedRef.current || Math.abs(deltaX) <= 6) {
      /* ── Tap ── */
      const el      = document.elementFromPoint(touch.clientX, touch.clientY);
      const cardEl  = el?.closest("[data-card-key]");
      const tapped  = cardEl?.dataset.cardKey ?? null;

      if (tapped) {
        if (flippedKeyRef.current === tapped) {
          /* Same card tapped again → unflip + resume */
          setFlippedKey(null);
          flippedKeyRef.current = null;
          resume(0);
        } else {
          /* New card tapped → flip it (animation already frozen) */
          setFlippedKey(tapped);
          flippedKeyRef.current = tapped;
        }
      } else {
        /* Tap outside any card */
        setFlippedKey(null);
        flippedKeyRef.current = null;
        resume(0);
      }
    } else {
      /* ── Drag ── */
      if (!flippedKeyRef.current) resume(deltaX);
    }
  }, [resume]);

  /* Desktop hover: pause/resume via CSS animation-play-state (handled in SCSS) */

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
            CARDS.map((c) => {
              const cardKey = `${si}-${c.id}`;
              return (
                <FlipCard
                  key={cardKey}
                  card={c}
                  cardKey={cardKey}
                  flipped={flippedKey === cardKey}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default CardMarquee;
