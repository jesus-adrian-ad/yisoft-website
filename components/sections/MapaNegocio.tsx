"use client";

import { useDeslizar } from "@/lib/hooks/useDeslizar";
import { useState } from "react";
import { site } from "@/lib/site";
import { Icono } from "./Elementos";
import n from "./Nosotros.module.css";

const iconos = ["inventario", "reportes", "clientes", "web"] as const;
const { areas } = site.nosotros;

export default function MapaNegocio() {
  const [activa, elegir] = useState(0);

  const { gestos } = useDeslizar(activa, areas.length, elegir);

  return (
    <div {...gestos} className={n.panel} data-entrada="panel">
      <div className={n.barra}>
        <Icono nombre="desarrollo" />
        <h3>Software a tu medida</h3>
      </div>
      <div className={n.mapa} role="group" aria-label="Elige un área de tu negocio">
        <svg className={n.lineas} viewBox="0 0 500 300" preserveAspectRatio="none" aria-hidden="true">
          {areas.map(({ nombre }, i) => (
            <path key={nombre} d="M105 54V125Q105 150 130 150H250" fill="none"
              transform={`translate(${i % 2 ? 500 : 0} ${i >= 2 ? 300 : 0}) scale(${i % 2 ? -1 : 1} ${i >= 2 ? -1 : 1})`}
              vectorEffect="non-scaling-stroke" data-activa={i === activa} />
          ))}
        </svg>
        <div className={n.centro}><Icono nombre="negocio" />Tu negocio</div>
        {areas.map(({ nombre }, i) => (
          <button key={nombre} type="button" aria-pressed={activa === i}
            aria-controls="ejemplo-negocio" onClick={() => elegir(i)}>
            <Icono nombre={iconos[i]} />{nombre}
          </button>
        ))}
      </div>
      <div id="ejemplo-negocio" aria-live="polite" aria-atomic="true" className={n.ejemplo}>
        {areas.map(({ nombre, pregunta, respuesta }, i) => (
          <div key={nombre} data-visible={activa === i}>
            <h4>{pregunta}</h4>
            <p>{respuesta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
