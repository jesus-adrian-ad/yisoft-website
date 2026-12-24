"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";
import { casos } from "@/lib/casos";
import { Icono } from "./Elementos";
import s from "./Casos.module.css";

export default function CarrilEscenas() {
  useEffect(() => {
    function abrirDestino() {
      const destino = document.getElementById(location.hash.slice(1));
      if (destino instanceof HTMLDetailsElement && destino.id.startsWith("problema-")) {
        destino.open = true;
      }
    }
    abrirDestino();
    window.addEventListener("hashchange", abrirDestino);
    return () => window.removeEventListener("hashchange", abrirDestino);
  }, []);

  return (
    <ol className={s.lista}>
      {site.problema.escenas.map(({ n, titulo, texto }, i) => (
        <li key={n} data-entrada="panel">
          <details id={`problema-${n}`} open={i === 0} className={s.escena}>
            <summary>
              <span className={s.icono}><Icono nombre={casos[n].icono} /></span>
              <h3>{titulo}</h3>
              <span className={s.signo} aria-hidden="true" />
            </summary>
            <div>
              <p>{texto}</p>
              <a href={`#caso-${n}`} aria-label={`Ver solución para: ${titulo}`}>
                Ver solución <span aria-hidden="true">↓</span>
              </a>
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
