import type { MouseEvent } from "react";
import { site, type NavLink as Enlace } from "@/lib/site";
import s from "./Header.module.css";

type Destino = {
  activo: boolean;
  onNavegar: (href: string) => void;
};

function seguir(event: MouseEvent<HTMLAnchorElement>, navegar: Destino["onNavegar"]) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  navegar(event.currentTarget.hash);
}

const iconos = {
  inicio: "M3 10l9-7 9 7v11h-6v-7H9v7H3z",
  nosotros: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3.5a4 4 0 0 1 0 7.5m1 3a5 5 0 0 1 5 5v2",
  problema: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3v.1",
  solucion: "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8zM10 21h4",
  servicios: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  proceso: "M5 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6M5 8v1a3 3 0 0 0 3 3h8a3 3 0 0 1 3 3v1m0 6a3 3 0 1 0 0-6 3 3 0 1 0 0 6",
};

export default function NavLink({ link, activo, onNavegar, movil }: Destino & {
  link: Enlace;
  movil?: boolean;
}) {
  return (
    <a href={link.href} className={s.enlace} aria-current={activo ? "location" : undefined}
      onClick={e => seguir(e, onNavegar)}>
      {movil && (
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={iconos[link.id]} />
        </svg>
      )}
      <span>{link.label}</span>
    </a>
  );
}

export function ContactoNav({ activo, onNavegar }: Destino) {
  return (
    <a className={s.contacto} href={site.cta.href} aria-current={activo ? "location" : undefined}
      onClick={e => seguir(e, onNavegar)}>
      {site.cta.label}
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 19 19 5M6 5h13v13" />
      </svg>
    </a>
  );
}
