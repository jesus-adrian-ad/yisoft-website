"use client";

import { useState } from "react";
import s from "./Demo.module.css";

export default function MockIntegraciones() {
  const [cantidad, elegir] = useState(2);
  const [aplicado, sincronizar] = useState(false);
  const stock = aplicado ? 18 - cantidad : 18;
  return (
    <>
      <div className={s.fila}><b>Teclado K2</b><small>Venta #4821</small></div>
      <div className={s.conexion} aria-live="polite" aria-atomic="true">
        <div>Punto de venta<b>{cantidad}</b>vendidos</div>
        <span aria-hidden="true">→</span>
        <div>Inventario<b>{stock}</b>disponibles</div>
      </div>
      <div className={s.fila}>
        Cantidad
        <div className={s.contador}>
          <button type="button" aria-label="Restar unidad" disabled={aplicado || cantidad === 1} onClick={() => elegir(cantidad - 1)}>−</button>
          <b>{cantidad}</b>
          <button type="button" aria-label="Sumar unidad" disabled={aplicado || cantidad === 18} onClick={() => elegir(cantidad + 1)}>+</button>
        </div>
      </div>
      <code className={s.codigo}>{JSON.stringify({ sku: "K2", cantidad, estado: aplicado ? "aplicado" : "en cola" })}</code>
      <button type="button" className={s.accion} onClick={() => sincronizar(!aplicado)}>
        {aplicado ? "Reiniciar demo" : "Sincronizar venta"} <span aria-hidden="true">{aplicado ? "↻" : "→"}</span>
      </button>
    </>
  );
}
