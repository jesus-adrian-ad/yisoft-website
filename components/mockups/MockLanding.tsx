"use client";

import { useState } from "react";
import s from "./Demo.module.css";

const paginas = ["Inicio", "Menú", "Visítanos"];
const bebidas = [["Espresso", "$40"], ["Latte de vainilla", "$65"], ["Cold brew", "$60"]];

function Taza() {
  return (
    <svg viewBox="0 0 180 145" width="155" aria-hidden="true" className={s.taza}>
      <circle cx="90" cy="74" r="68" fill="#f7ce8a" />
      <ellipse cx="90" cy="123" rx="77" ry="11" fill="#c48b56" />
      <path d="M135 62C182 43 175 99 129 100" fill="none" stroke="#1d6455" strokeWidth="10" />
      <path d="M28 56H143Q141 118 106 123H65Q31 115 28 56" fill="#174839"/>
      <path d="M34 58H118Q116 114 95 121H67Q36 108 34 58" fill="#297e68"/>
      <ellipse cx="85" cy="56" rx="58" ry="13" fill="#fff3d8"/>
      <ellipse cx="85" cy="58" rx="51" ry="10" fill="#693725"/>
      <path d="M72 21q-9 8 0 15t0 14M89 9q-10 11 0 19t0 15M105 21q-9 8 0 15t0 14"
        stroke="#fff9e9" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M68 99Q63 78 91 79Q90 101 68 99M70 97l14-12" fill="#fff5d9" stroke="#297e68" strokeWidth="2"/>
    </svg>
  );
}

export default function MockLanding() {
  const [actual, navegar] = useState(0);
  return (
    <div className={s.sitio}>
      <div className={s.marca}>Grano Norte</div>
      <div role="group" aria-label="Páginas de Grano Norte" className={s.paginas}>
        {paginas.map((pagina, i) => (
          <button key={pagina} type="button" aria-pressed={i === actual} onClick={() => navegar(i)}>{pagina}</button>
        ))}
      </div>
      <div className={s.vista} aria-live="polite">
        {actual === 0 && <><b>Café de origen,<br />recién tostado.</b><Taza /></>}
        {actual === 1 && <div className={s.carta}>
          <b>Nuestra carta</b>
          {bebidas.map(([nombre, precio]) => <div key={nombre} className={s.fila}>{nombre}<span>{precio}</span></div>)}
        </div>}
        {actual === 2 && <div className={s.carta}>
          <b>En Monterrey</b>
          <p>Av. del Grano 24, Centro</p>
          <p>Lunes a sábado<br />8:00 a 19:00</p>
        </div>}
      </div>
      <button className={s.accion} type="button" onClick={() => navegar((actual + 1) % paginas.length)}>
        {["Ver menú", "Cómo encontrarnos", "Volver al inicio"][actual]} <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
