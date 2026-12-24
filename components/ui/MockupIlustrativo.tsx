import type { ReactNode } from "react";
import s from "@/components/mockups/Demo.module.css";

export default function MockupIlustrativo({ titulo, icono, children }: {
  titulo: string;
  icono: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className={s.demo} aria-label={`Demo interactiva de ${titulo}`}>
      <figcaption className={s.barra}>
        {icono}<span>{titulo}</span><small>Demo</small>
      </figcaption>
      <div className={s.contenido}>{children}</div>
      <div className={s.aviso}>Ejemplo interactivo · Datos ficticios</div>
    </figure>
  );
}
