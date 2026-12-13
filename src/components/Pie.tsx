import { redes } from "@/data/culturas";

const enlaces = [
  ["YouTube", redes.youtube],
  ["TikTok", redes.tiktok],
  ["Instagram", redes.instagram],
  ["Facebook", redes.facebook],
] as const;

export function Pie() {
  const visibles = enlaces.filter(([, url]) => url.length > 0);
  return (
    <footer className="foot">
      <div className="container">
        <p className="foot-line">México Antiguo en Vivo</p>
        {visibles.length > 0 ? (
          <ul className="redes">
            {visibles.map(([nombre, url]) => (
              <li key={nombre}>
                <a href={url} rel="noreferrer">
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  );
}
