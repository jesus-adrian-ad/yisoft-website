"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import s from "./Footer.module.css";

export function CorreoFooter({ correo }: { correo: string }) {
  const [aviso, actualizar] = useState("");
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (reloj.current) clearTimeout(reloj.current);
  }, []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(correo);
      actualizar("Correo copiado");
    } catch {
      actualizar("Selecciona la dirección para copiarla");
    }
    if (reloj.current) clearTimeout(reloj.current);
    reloj.current = setTimeout(() => actualizar(""), 3000);
  }

  return (
    <div className={s.correo}>
      <a href={`mailto:${correo}`} onClick={() => track("correo_click", { ubicacion: "footer" })}>
        {correo}
      </a>
      <button type="button" aria-label="Copiar correo" title="Copiar correo" onClick={copiar}>
        <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor"
          fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {aviso === "Correo copiado" ? <path d="m4 12 5 5L20 6" /> : (
            <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" /></>
          )}
        </svg>
      </button>
      <span role="status">{aviso}</span>
    </div>
  );
}

export function PrivacidadFooter({ texto }: { texto: string }) {
  return (
    <details className={s.privacidad} onToggle={event => {
      const aviso = event.currentTarget;
      if (aviso.open) aviso.scrollIntoView({ block: "nearest" });
    }}>
      <summary>Uso de tus datos</summary>
      <p>{texto}</p>
    </details>
  );
}
