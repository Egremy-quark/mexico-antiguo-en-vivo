import type { Cultura } from "@/data/culturas";

const DESDE = -2000;
const HASTA = 1600;
const pct = (anio: number) => `${((anio - DESDE) / (HASTA - DESDE)) * 100}%`;
const MARCAS = [
  [-2000, "2000 a.C."],
  [-1000, "1000 a.C."],
  [1, "Año 1"],
  [1000, "1000 d.C."],
] as const;

export function Portada({ culturas }: { culturas: readonly Cultura[] }) {
  return (
    <header className="cover container">
      <div className="mural sheet">
        <ol aria-label="Línea del tiempo a escala">
          {culturas.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-label={`${c.nombre}, ${c.fechas}`}>
                <span className="mural-nombre">{c.nombre}</span>
                <span className="mural-pista">
                  <span
                    className="mural-barra"
                    style={{ left: pct(c.anios[0]), width: pct(DESDE + c.anios[1] - c.anios[0]) }}
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div className="mural-eje" aria-hidden="true">
          {MARCAS.map(([anio, texto]) => (
            <span key={anio} style={{ left: pct(anio) }}>
              {texto}
            </span>
          ))}
        </div>
      </div>
      <h1>México Antiguo en Vivo</h1>
      <div className="cover-pie">
        <p className="lead">Viaja por 3,000 años de historia, de los olmecas a los mexicas.</p>
        <a className="btn btn-primary" href="#olmecas">Empieza por los olmecas</a>
      </div>
    </header>
  );
}
