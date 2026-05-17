import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const dot = dotRef.current;
    const ringEl = ringRef.current;

    const onMove = (e) => {
      if (!mounted.current || !dot || !ringEl) return;
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const onAccent = el?.closest(".who-card--accent");
      const onCard = el?.closest("a, button, [role=button], .who-card");

      dot.classList.toggle("cursor-dot--accent", !!onAccent);
      ringEl.classList.toggle("cursor-ring--accent", !!onAccent);
      dot.classList.toggle("cursor-dot--hover", !!onCard && !onAccent);
      ringEl.classList.toggle("cursor-ring--hover", !!onCard && !onAccent);
    };

    const animate = () => {
      if (!mounted.current || !ringRef.current) return;
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      raf.current = requestAnimationFrame(animate);
    };

    const onDown = () => dotRef.current?.classList.add("cursor-dot--click");
    const onUp = () => dotRef.current?.classList.remove("cursor-dot--click");

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf.current = requestAnimationFrame(animate);

    const onResize = () => {
      const visible = window.innerWidth >= 1024;
      if (dotRef.current) dotRef.current.style.opacity = visible ? "1" : "0";
      if (ringRef.current) ringRef.current.style.opacity = visible ? "1" : "0";
    };
    window.addEventListener("resize", onResize);
    onResize();

    return () => {
      mounted.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("resize", onResize);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
