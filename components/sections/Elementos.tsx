import type { ReactNode } from "react";
import { RevelarAlScroll, RevelarGrupo } from "@/components/ui/RevelarAlScroll";
import s from "./Secciones.module.css";

export function Encabezado({ id, etiqueta, titulo, descripcion }: {
  id: string;
  etiqueta: string;
  titulo: ReactNode;
  descripcion?: string;
}) {
  return (
    <RevelarGrupo className={s.encabezado}>
      <RevelarAlScroll><p className={s.etiqueta}>{etiqueta}</p></RevelarAlScroll>
      <RevelarAlScroll variante="principal" delay={0.06}>
        <h2 id={id}>{titulo}</h2>
      </RevelarAlScroll>
      {descripcion && <RevelarAlScroll delay={0.14}><p className={s.bajada}>{descripcion}</p></RevelarAlScroll>}
    </RevelarGrupo>
  );
}

const trazos = {
  negocio: "M4 11v10h16V11M3 4h18l1 5a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2l1-5ZM9 21v-6h6v6",
  clientes: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3.5a4 4 0 0 1 0 7.5m1 3a5 5 0 0 1 5 5v2",
  propuesta: "M5 2h10l4 4v16H5zM14 2v5h5M9 11h6m-6 4h6m-6 4h3",
  analisis: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10l2 2 4-4",
  desarrollo: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  entrega: "m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8",
  inventario: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  reportes: "M3 3v18h18M8 16v-5m5 5V5m5 11V8",
  duda: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3v.1",
  mensaje: "M3 4h18v13H9l-6 4zM7 9h10M7 13h6",
  gestion: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  tareas: "M5 8a8 8 0 0 1 14-1l2 3m0-6v6h-6M19 16a8 8 0 0 1-14 1l-2-3m0 6v-6h6",
  web: "M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1M12 13h6m-6 3h4M6 13h3v3H6z",
  enlaces: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  tienda: "M3 8h18l-1 13H4L3 8Zm5 2V7a4 4 0 0 1 8 0v3",
  garantia: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6",
  soporte: "M3 15v-4a9 9 0 0 1 18 0v6q0 4-5 4h-4M3 11h4v6H3zM21 11h-4v6h4z",
  trabajo: "M2 7h20v14H2zM8 7V3h8v4M2 12q10 4 20 0M12 12v4",
};

export function Icono({ nombre }: { nombre: keyof typeof trazos }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={trazos[nombre]} />
    </svg>
  );
}
