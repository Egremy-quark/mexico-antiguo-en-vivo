import type { Cultura } from "@/data/culturas";

const SLOT_SCRIPT = `window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector('[data-slot="'+k+'"]'); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } };
document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });`;

/** Composición de cada cultura; dos vecinas nunca repiten. */
const FORMAS: Record<string, string> = {
  olmecas: "carteles",
  mayas: "hoja",
  zapotecas: "filas",
  teotihuacan: "banda banda--jade",
  toltecas: "carteles carteles--vuelta",
  purepechas: "hoja hoja--vuelta",
  mexicas: "banda banda--rojo",
};

export function Linea({ culturas }: { culturas: readonly Cultura[] }) {
  return (
    <>
      {culturas.map((cultura) => (
        <section key={cultura.id} id={cultura.id} className={`cultura ${FORMAS[cultura.id] ?? "hoja"}`}>
          <div className="container cultura-caja">
            <div className="cabeza">
              <h2>{cultura.nombre}</h2>
              <p className="fechas">{cultura.fechas}</p>
              <p className="lugar">{cultura.lugar}</p>
            </div>
            {/* Solo hay marco cuando la cultura ya tiene foto en public/. */}
            {cultura.imagen ? (
              <figure
                className="slot sheet"
                data-slot={cultura.id}
                data-alt={`Fotografía de ${cultura.nombre}, ${cultura.lugar}`}
              >
                <img
                  src={cultura.imagen}
                  alt={`Fotografía de ${cultura.nombre}, ${cultura.lugar}`}
                  width={1200}
                  height={800}
                  loading="lazy"
                />
              </figure>
            ) : null}
            <ul className="datos">
              {cultura.datos.map((dato) => (
                <li key={dato}>{dato}</li>
              ))}
            </ul>
            <div className="sabias">
              <h3>¿Sabías que…?</h3>
              <p>{cultura.sabias}</p>
            </div>
          </div>
        </section>
      ))}
      <script dangerouslySetInnerHTML={{ __html: SLOT_SCRIPT }} />
    </>
  );
}
