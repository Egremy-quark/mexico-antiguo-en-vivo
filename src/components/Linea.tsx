"use client";

import { useEffect, useRef } from "react";
import type { Cultura } from "@/data/culturas";

const SLOT_SCRIPT = `window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector('[data-slot="'+k+'"]'); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } };
document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });`;

export function Linea({ culturas }: { culturas: readonly Cultura[] }) {
  const fillRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) root.classList.add("js");

    const cards = Array.from(document.querySelectorAll(".cultura"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.22 },
    );
    if (!reduce) cards.forEach((card) => io.observe(card));

    let frame = 0;
    const paint = () => {
      frame = 0;
      const line = lineRef.current;
      const fill = fillRef.current;
      if (!line || !fill || reduce) return;
      const rect = line.getBoundingClientRect();
      const seen = Math.min(Math.max(window.innerHeight * 0.62 - rect.top, 0), rect.height);
      const scale = rect.height ? seen / rect.height : 0;
      fill.style.transform = `scaleY(${scale})`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.classList.remove("js");
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ruta container">
      <div className="linea" ref={lineRef} aria-hidden="true">
        <div className="linea-track" />
        <div className="linea-fill" ref={fillRef} />
      </div>
      <ol className="culturas">
        {culturas.map((cultura, index) => (
          <li
            key={cultura.id}
            id={cultura.id}
            className={index % 2 === 0 ? "cultura cultura--a" : "cultura cultura--b"}
            style={{ gridRow: index + 1 }}
          >
            <div
              className="slot"
              data-slot={cultura.id}
              data-alt={`Fotografía de ${cultura.nombre}, ${cultura.lugar}`}
            >
              {cultura.imagen ? (
                <img src={cultura.imagen} alt="" width={1200} height={800} />
              ) : null}
              <svg viewBox="0 0 640 360" role="img" aria-label={cultura.nombre}>
                <text x="32" y="250" fontSize="68">
                  {cultura.nombre}
                </text>
              </svg>
            </div>
            <h2>{cultura.nombre}</h2>
            <p className="fechas">{cultura.fechas}</p>
            <p className="lugar">{cultura.lugar}</p>
            <ul className="datos">
              {cultura.datos.map((dato) => (
                <li key={dato}>{dato}</li>
              ))}
            </ul>
            <div className="sabias">
              <h3>¿Sabías que…?</h3>
              <p>{cultura.sabias}</p>
            </div>
          </li>
        ))}
      </ol>
      <script dangerouslySetInnerHTML={{ __html: SLOT_SCRIPT }} />
    </div>
  );
}
