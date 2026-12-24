"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/lib/site";
import Logo from "@/components/ui/Logo";
import { useLenis } from "./LenisProvider";
import NavLink, { ContactoNav } from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import s from "./Header.module.css";

type MobileMenuProps = {
  id: string;
  abierto: boolean;
  activo: string | null;
  onCerrar: () => void;
  onNavegar: (href: string) => void;
};

export default function MobileMenu({ id, abierto, activo, onCerrar, onNavegar }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  // showModal aísla el resto de la página y devuelve el foco al cerrar.
  useLayoutEffect(() => {
    const dialogo = ref.current;
    if (!abierto || !dialogo) return;
    dialogo.showModal();
    return () => dialogo.close();
  }, [abierto]);

  useLayoutEffect(() => {
    if (!abierto) return;
    const raiz = document.documentElement;
    const anterior = raiz.style.overflow;
    raiz.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      raiz.style.overflow = anterior;
      lenis?.start();
    };
  }, [abierto, lenis]);

  return (
    <dialog id={id} ref={ref} aria-label="Menú de navegación" className={s.menu}
      data-lenis-prevent onCancel={e => { e.preventDefault(); onCerrar(); }}
      onClick={e => { if (e.target === e.currentTarget) onCerrar(); }}>
      <div className={s.panel}>
        <div className={s.cabecera}>
          <Logo ancho={116} />
          <button type="button" aria-label="Cerrar menú de navegación" onClick={onCerrar}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Principal">
          <p className={s.etiqueta}>Navegación</p>
          <ul>
            {site.nav.map(link => (
              <li key={link.id}>
                <NavLink movil link={link} activo={activo === link.id} onNavegar={onNavegar} />
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.pie}>
          <div className={s.apariencia}>
            <span>Tema</span>
            {abierto && <ThemeToggle className={s.tema} />}
          </div>
          <ContactoNav activo={activo === "contacto"} onNavegar={onNavegar} />
        </div>
      </div>
    </dialog>
  );
}
