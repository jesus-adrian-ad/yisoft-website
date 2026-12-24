"use client";

import { useEffect } from "react";

export default function Entradas() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // El HTML nace visible. No volver a animar lo que ya se estaba leyendo
    // al hidratar, incluso al abrir la página con un enlace directo.
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const limpiar = () => {
      if (reducir.matches) {
        document.querySelectorAll("[data-entro]").forEach(el => el.removeAttribute("data-entro"));
      }
    };
    reducir.addEventListener("change", limpiar);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!reducir.matches && !entry.target.matches(":focus-within")) {
          entry.target.setAttribute("data-entro", "");
        }
      }
    });
    for (const el of document.querySelectorAll("[data-entrada]")) {
      const rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight || rect.bottom <= 0) observer.observe(el);
    }
    return () => {
      reducir.removeEventListener("change", limpiar);
      observer.disconnect();
    };
  }, []);

  return null;
}
