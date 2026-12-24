"use client";

import { useDeslizar } from "@/lib/hooks/useDeslizar";

import { useState } from "react";
import styles from "./Hero.module.css";

const metricas = [
  { nombre: "Ventas", detalle: "Ventas del día", valor: "$48,250", cambio: "+18.4%",
    icono: "M3 4h2l3 12h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
    curva: "M0 125 C25 125 26 96 49 99 S80 120 106 90 S141 60 162 73 S194 94 221 61 S260 26 282 40 S315 66 341 39 S377 25 400 9",
    aviso: "Venta registrada", texto: "Sucursal Centro · +$1,250" },
  { nombre: "Inventario", detalle: "Unidades en stock", valor: "1,240", cambio: "−3.2%",
    icono: "M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 20V12L2.5 7M12 12l9.5-5M7 4.6l9.5 5",
    curva: "M0 30 L45 30 45 53 126 53 126 67 175 67 175 21 222 21 222 45 285 45 285 80 330 80 330 99 400 99",
    aviso: "Inventario actualizado", texto: "Sucursal Centro · −1 unidad" },
  { nombre: "Clientes", detalle: "Clientes activos", valor: "386", cambio: "+7.2%",
    icono: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3.5a4 4 0 0 1 0 7.5m1 3a5 5 0 0 1 5 5v2",
    curva: "M0 123 Q40 110 80 115 T150 98 220 78 293 60 344 45 400 20",
    aviso: "Cliente registrado", texto: "Sucursal Centro · +1 cliente" },
];

export default function HeroDashboard() {
  const [indice, seleccionar] = useState(0);
  const { gestos } = useDeslizar(indice, metricas.length, seleccionar);
  const actual = metricas[indice];
  return (
    <figure className={styles.demo} {...gestos}>
      <div className={styles.panel}>
        <div className={styles.barra}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>
          </svg>
          Panel de control
          <span>Sincronizado</span>
        </div>
        <div className={styles.cuerpo}>
          <div role="group" aria-label="Métricas de ejemplo" className={styles.metricas}>
            {metricas.map((m, i) => (
              <button key={m.nombre} type="button" aria-pressed={indice === i} onClick={() => seleccionar(i)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d={m.icono}/>
                </svg>
                {m.nombre}
                <strong>{m.valor}</strong>
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className={styles.detalle}>
              {actual.detalle}
              <span>{actual.cambio} vs. ayer</span>
            </div>
            <svg key={indice} className={styles.grafica} viewBox="0 0 400 148" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="relleno" x2="0" y2="1">
                  <stop stopColor="#2ec486" stopOpacity=".42"/>
                  <stop offset="1" stopColor="#2ec486" stopOpacity=".02"/>
                </linearGradient>
              </defs>
              {[10,52,94,136].map(y => <path key={y} d={`M0 ${y}h400`} stroke="currentColor" strokeOpacity=".16" strokeDasharray="3 4"/>)}
              <path d={actual.curva + " V148 H0 Z"} fill="url(#relleno)"/>
              <path pathLength="1" d={actual.curva} stroke="#1eb981" strokeWidth="3" fill="none" strokeLinejoin="round"/>
              <circle cx="400" cy={[9,99,20][indice]} r="6" fill="#1eb981" stroke="white" strokeWidth="2"/>
            </svg>
            <div className={styles.horas} aria-hidden="true">
              {["08:00","10:00","12:00","14:00","16:00","18:00"].map(h => <span key={h}>{h}</span>)}
            </div>
            <div key={`aviso-${indice}`} className={styles.aviso} data-cambio="">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m5 12 5 5 9-10"/>
              </svg>
              <div><strong>{actual.aviso}</strong>{actual.texto}</div>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Demo interactiva · Datos ficticios</figcaption>
    </figure>
  );
}
