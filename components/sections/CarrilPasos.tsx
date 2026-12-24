"use client";

import { useDeslizar } from "@/lib/hooks/useDeslizar";

import { useState } from "react";
import { site } from "@/lib/site";
import { Icono } from "./Elementos";
import s from "./Proceso.module.css";

const { pasos } = site.proceso;
const iconos = ["mensaje", "propuesta", "analisis", "desarrollo", "entrega"] as const;

export default function CarrilPasos() {
  const [actual, elegir] = useState(0);
  const [todos, ampliar] = useState(false);
  const { gestos } = useDeslizar(actual, pasos.length, elegir);
  const ultimo = actual === pasos.length - 1;

  return (
    <div className={s.recorrido} data-entrada="panel" data-todos={todos}>
      <fieldset className={s.indice} hidden={todos}>
        <legend className="sr-only">Elige una etapa del proyecto</legend>
        {pasos.map(({ n, titulo }, i) => (
          <label key={n} data-anterior={i < actual}>
            <input type="radio" className="sr-only" name="etapa-proyecto"
              value={n} checked={actual === i} onChange={() => elegir(i)}
              aria-controls="etapas-proyecto" />
            <span className={s.numero}>{n}</span>
            <span className={s.nombre}>{titulo}</span>
          </label>
        ))}
      </fieldset>

      <div className={s.panel}>
        <div className={s.barra}>
          <span>{todos ? "Todas las etapas" : `Paso ${actual + 1} de ${pasos.length}`}</span>
          <button type="button" aria-expanded={todos} aria-controls="etapas-proyecto"
            onClick={() => ampliar(!todos)}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={todos ? "M4 5h16v14H4zM4 10h16" : "M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11"} />
            </svg>
            {todos ? "Paso a paso" : "Ver todos"}
          </button>
          <div aria-hidden="true" className={s.progreso}>
            {pasos.map(({ n }, i) => <span key={n} data-activo={todos || i <= actual} />)}
          </div>
        </div>

        <ol {...(todos ? {} : gestos)} className={s.etapas} id="etapas-proyecto" aria-live="polite" aria-atomic="true">
          {pasos.map(({ n, titulo, texto }, i) => (
            <li key={n} data-visible={todos || actual === i}>
              <div className={s.titulo}>
                <span className={s.icono}><Icono nombre={iconos[i]} /></span>
                <h3><span>{n} · </span>{titulo}</h3>
              </div>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
        <div className={s.controles} hidden={todos}>
          <button type="button" aria-disabled={actual === 0} onClick={() => {
            if (actual > 0) elegir(actual - 1);
          }}>
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button type="button" onClick={() => elegir(ultimo ? 0 : actual + 1)}>
            {ultimo ? "Reiniciar" : "Siguiente"} <span aria-hidden="true">{ultimo ? "↻" : "→"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
