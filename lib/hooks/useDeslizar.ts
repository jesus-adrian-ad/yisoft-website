"use client";

import { useEffect, useRef, type TouchEvent } from "react";

// El navegador conserva el desplazamiento vertical y el zoom. Solo cambiamos
// una opción al terminar un gesto claramente horizontal con un dedo.
export function useDeslizar(indice: number, total: number, elegir: (i: number) => void) {
  const inicio = useRef<{ x: number; y: number; tiempo: number } | null>(null);
  const selector = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fila = selector.current;
    const boton = fila?.children[indice];
    if (!fila || !boton) return;
    function centrar(fila: HTMLElement, boton: Element, animar: boolean) {
      if (fila.scrollWidth <= fila.clientWidth) return;
      const rect = boton.getBoundingClientRect();
      fila.scrollBy({
        left: rect.left - fila.getBoundingClientRect().left + (rect.width - fila.clientWidth) / 2,
        behavior: animar && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant",
      });
    }
    centrar(fila, boton, true);
    // Al girar la tablet el selector puede pasar de una cuadrícula a una fila.
    let ancho = fila.clientWidth;
    const observer = new ResizeObserver(() => {
      if (ancho === fila.clientWidth) return;
      ancho = fila.clientWidth;
      centrar(fila, boton, false);
    });
    observer.observe(fila);
    return () => observer.disconnect();
  }, [indice]);

  function cancelar() { inicio.current = null; }

  function onTouchStart(e: TouchEvent) {
    cancelar();
    if (e.touches.length !== 1 || (e.target as Element).closest("button,a,input,textarea,select,label,summary")) return;
    const { clientX: x, clientY: y } = e.touches[0];
    if (x < 24 || x > window.innerWidth - 24) return;
    inicio.current = { x, y, tiempo: e.timeStamp };
  }

  function onTouchEnd(e: TouchEvent) {
    const punto = inicio.current;
    cancelar();
    if (!punto || e.touches.length || e.timeStamp - punto.tiempo > 750) return;
    const dx = e.changedTouches[0].clientX - punto.x;
    const dy = e.changedTouches[0].clientY - punto.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 2) return;
    const siguiente = indice + (dx < 0 ? 1 : -1);
    if (siguiente >= 0 && siguiente < total) elegir(siguiente);
  }

  return { selector, gestos: { onTouchStart, onTouchEnd, onTouchCancel: cancelar } };
}
