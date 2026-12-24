"use client";

import { useEffect, useState } from "react";
import s from "./Demo.module.css";

const pasos = [
  ["Recibir correo", "Pedido de Sucursal Centro"],
  ["Extraer datos con IA", "2 teclados K2 · $1,240"],
  ["Crear pedido", "Pedido #4821 registrado"],
  ["Avisar al almacén", "Listo para preparar"],
];

export default function MockAutomatizacion() {
  const [avance, cambiar] = useState(0);
  const terminado = avance === pasos.length + 1;
  const enCurso = avance > 0 && !terminado;

  useEffect(() => {
    if (!enCurso) return;
    const temporizador = window.setTimeout(() => cambiar(n => n + 1), 850);
    return () => window.clearTimeout(temporizador);
  }, [avance, enCurso]);

  return (
    <>
      <ol className={s.flujo}>
        {pasos.map(([nombre, resultado], i) => (
          <li key={nombre} aria-current={avance === i + 1 ? "step" : undefined} data-listo={avance > i + 1}>
            <span aria-hidden="true">{avance > i + 1 ? "✓" : i + 1}</span>
            <div><b>{nombre}</b>
              <small>{avance > i + 1 ? resultado : avance === i + 1 ? "Procesando…" : "En espera"}</small>
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={s.accion} aria-disabled={enCurso}
        onClick={() => { if (!enCurso) cambiar(1); }}>
        <span aria-live="polite">{terminado ? "Repetir simulación" : enCurso ? `Paso ${avance} de ${pasos.length}` : "Ejecutar flujo"}</span>
        <span aria-hidden="true">{terminado ? "↻" : "→"}</span>
      </button>
    </>
  );
}
