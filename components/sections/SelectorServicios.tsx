"use client";

import { useDeslizar } from "@/lib/hooks/useDeslizar";

import { useLenis } from "@/components/layout/LenisProvider";
import { irASeccion } from "@/lib/navegacion";
import { demos } from "@/lib/demos";
import { useEffect, useState, type ReactNode } from "react";
import s from "./Secciones.module.css";

export default function SelectorServicios({ opciones, children }: {
  opciones: ReactNode[];
  children: ReactNode[];
}) {
  const [activo, seleccionar] = useState(0);
  useEffect(() => {
    function leerAncla() {
      const indice = demos.findIndex(demo => location.hash === "#" + demo.id);
      if (indice >= 0) seleccionar(indice);
    }
    leerAncla();
    window.addEventListener("hashchange", leerAncla);
    return () => window.removeEventListener("hashchange", leerAncla);
  }, []);

  function elegir(indice: number) {
    seleccionar(indice);
    // Si se llegó por un enlace directo, al compartirlo debe abrir la demo visible.
    if (demos.some(demo => location.hash === "#" + demo.id)) {
      history.replaceState(history.state, "", "#" + demos[indice].id);
    }
  }

  const lenis = useLenis();
  const { selector, gestos } = useDeslizar(activo, demos.length, i => {
    // Si la cabecera de la demo quedó atrás, mostrar el nuevo servicio desde el título.
    const opciones = selector.current;
    if (opciones && opciones.getBoundingClientRect().bottom < 0) irADemo(i);
    else elegir(i);
  });

  function irADemo(i: number) {
    irASeccion("#" + demos[i].id, {
      lenis, menosMovimiento: matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }

  return (
    <>
      <div ref={selector} data-opciones="" className={s.selector} role="group" aria-label="Elegir un servicio">
        {opciones.map((opcion, i) => (
          <button key={i} id={demos[i].id} aria-pressed={activo === i} aria-controls={`servicio-${i}`}
            type="button" onClick={() => elegir(i)}>
            {opcion}
          </button>
        ))}
      </div>
      <div {...gestos} className={s.catalogo} data-entrada="panel">
        {children.map((panel, i) => (
          <div data-cambio="" id={`servicio-${i}`} key={i} hidden={i !== activo}>{panel}</div>
        ))}
      </div>
      <div className={s.paginacion} role="group" aria-label="Cambiar de servicio">
        <button type="button" disabled={activo === 0} onClick={() => irADemo(activo - 1)}
          aria-label="Servicio anterior">←</button>
        <span aria-live="polite">{demos[activo].nombre} · {activo + 1} de {demos.length}</span>
        <button type="button" disabled={activo === demos.length - 1} onClick={() => irADemo(activo + 1)}
          aria-label="Servicio siguiente">→</button>
      </div>
    </>
  );
}
