"use client";

import { useState } from "react";
import s from "./Demo.module.css";

const grupos = [
  { nombre: "Entradas", detalle: "Unidades recibidas", valores: [18, 12, 6] },
  { nombre: "Salidas", detalle: "Unidades vendidas", valores: [42, 58, 28] },
  { nombre: "Por reponer", detalle: "Unidades faltantes", valores: [3, 0, 1] },
];
const productos = ["Teclado K2", "Mouse M3", "Audífonos A1"];

export default function MockSistema() {
  const [indice, elegir] = useState(0);
  const { detalle, valores } = grupos[indice];
  return (
    <>
      <div className={s.opciones} role="group" aria-label="Movimientos de hoy">
        {grupos.map(({ nombre, valores }, i) => (
          <button type="button" key={nombre} aria-pressed={i === indice} onClick={() => elegir(i)}>
            {nombre}<b>{valores.reduce((a, b) => a + b, 0)}</b>
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={s.fila}><b>{detalle}</b><small>Hoy</small></div>
        {productos.map((producto, i) => (
          <div className={s.stock} key={producto}>
            <div className={s.fila}>{producto}<b>{valores[i]}</b></div>
            <div className={s.riel}><span style={{ width: 100 * valores[i] / Math.max(...valores) + "%" }} /></div>
          </div>
        ))}
      </div>
    </>
  );
}
