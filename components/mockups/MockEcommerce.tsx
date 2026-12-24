"use client";

import { useState } from "react";
import s from "./Demo.module.css";

const productos = [
  { nombre: "Teclado K2", precio: 620, dibujo: "M2 6h20v12H2zM5 10h1m3 0h1m3 0h1m3 0h1M7 14h10" },
  { nombre: "Mouse M3", precio: 380, dibujo: "M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0V9Zm7-3v4" },
  { nombre: "Audífonos A1", precio: 890, dibujo: "M3 15v-4a9 9 0 0 1 18 0v4M3 12h5v9H5q-2 0-2-2zM21 12h-5v9h3q2 0 2-2z" },
];
const moneda = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export default function MockEcommerce() {
  const [carrito, actualizar] = useState([2, 0, 0]);
  const [confirmado, confirmar] = useState(false);
  const total = productos.reduce((suma, p, i) => suma + p.precio * carrito[i], 0);
  const unidades = carrito.reduce((suma, n) => suma + n, 0);

  function cambiar(indice: number, cambio: number) {
    actualizar(carrito.map((n, i) => i === indice ? n + cambio : n));
  }

  return (
    <>
      <ul className={s.productos}>
        {productos.map(({ nombre, precio, dibujo }, i) => (
          <li className={s.fila} key={nombre}>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={dibujo} />
            </svg>
            <div><b>{nombre}</b><small>{moneda.format(precio)}</small></div>
            <div className={s.contador}>
              <button type="button" aria-label={`Quitar ${nombre}`} disabled={confirmado || !carrito[i]}
                onClick={() => cambiar(i, -1)}>−</button>
              <b>{carrito[i]}</b>
              <button type="button" aria-label={`Agregar ${nombre}`} disabled={confirmado || carrito[i] >= 9}
                onClick={() => cambiar(i, 1)}>+</button>
            </div>
          </li>
        ))}
      </ul>
      <div className={s.fila} role="status" aria-atomic="true">
        {confirmado ? "✓ Pedido simulado" : unidades ? `${unidades} ${unidades === 1 ? "artículo" : "artículos"}` : "Carrito vacío"}
        <b className={s.total}>{moneda.format(total)}</b>
      </div>
      <button type="button" className={s.accion} disabled={!unidades} onClick={() => {
        if (confirmado) actualizar([0, 0, 0]);
        confirmar(!confirmado);
      }}>
        {confirmado ? "Nuevo carrito" : "Simular compra"} <span aria-hidden="true">{confirmado ? "↻" : "→"}</span>
      </button>
    </>
  );
}
