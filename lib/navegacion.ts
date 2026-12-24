import type Lenis from "lenis";

type OpcionesIr = {
  lenis: Lenis | null;
  /** Si el usuario pidió movimiento reducido, se salta sin animación. */
  menosMovimiento: boolean;
};

/**
 * Navega a un ancla del nav compensando la altura del header.
 *
 * La compensación NO se calcula aquí: vive en `scroll-padding-top` del <html>
 * (`--header-h` + safe-area). Lenis resta ese scroll-padding por su cuenta
 * cuando el destino es un elemento, y `scrollIntoView` lo respeta de forma
 * nativa. Sumar además un offset propio compensaba dos veces y dejaba la
 * sección demasiado abajo.
 *
 * En ambos caminos el foco se mueve al destino para no romper el teclado.
 */
export function irASeccion(href: string, { lenis, menosMovimiento }: OpcionesIr): void {
  const destino = document.getElementById(href.slice(1));
  if (!destino) return;

  const oldURL = location.href;
  if (location.hash !== href) history.pushState(null, "", href);
  // pushState no avisa a los selectores. También reabre un caso ya enlazado.
  if (/^#(caso|problema|demo)-/.test(href)) {
    window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: location.href }));
  }

  if (destino.tabIndex < 0 && !destino.hasAttribute("tabindex")) destino.tabIndex = -1;
  destino.focus({ preventScroll: true });

  if (!lenis || menosMovimiento) {
    destino.scrollIntoView({ behavior: menosMovimiento ? "instant" : "auto", block: "start" });
    return;
  }

  // Medir una vez que se haya desplegado el contenido del destino.
  requestAnimationFrame(() => {
    if (location.hash !== href || !destino.isConnected) return;
    const pantallas = Math.abs(destino.getBoundingClientRect().top) / window.innerHeight;
    lenis.scrollTo(destino, {
      duration: Math.min(0.95, 0.36 + 0.18 * pantallas),
      easing: t => 1 - (1 - t) ** 3,
    });
  });
}
