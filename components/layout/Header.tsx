"use client";

import { useEffect, useState } from "react";
import { site, sections } from "@/lib/site";
import { irASeccion } from "@/lib/navegacion";
import { useScrollListener } from "@/lib/hooks/useScrollListener";
import { useScrollSpy } from "@/lib/hooks/useScrollSpy";
import { usePrefiereMenosMovimiento } from "@/lib/hooks/useMediaQuery";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { useLenis } from "./LenisProvider";
import ThemeToggle from "./ThemeToggle";
import NavLink, { ContactoNav } from "./NavLink";
import Hamburger from "./Hamburger";
import MobileMenu from "./MobileMenu";
import s from "./Header.module.css";

const ID_MENU = "menu-movil-yisoft";
const ids = sections.map(({ id }) => id);

export function Header() {
  const lenis = useLenis();
  const menosMovimiento = usePrefiereMenosMovimiento();
  const activo = useScrollSpy(ids);
  const [compacto, setCompacto] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useScrollListener(lenis, ({ y }) => setCompacto(y >= 24));

  useEffect(() => {
    const escritorio = window.matchMedia("(min-width: 64rem)");
    const cerrar = () => { if (escritorio.matches) setAbierto(false); };
    escritorio.addEventListener("change", cerrar);
    return () => escritorio.removeEventListener("change", cerrar);
  }, []);

  function navegar(href: string) {
    const ir = () => irASeccion(href, { lenis, menosMovimiento });
    if (abierto) {
      setAbierto(false);
      // El diálogo debe soltar el foco y reactivar el scroll antes del salto.
      requestAnimationFrame(ir);
    } else {
      ir();
    }
  }

  return (
    <header id="header-yisoft" data-nav-propio data-compacto={compacto}
      className={`fijo-seguro-top ${s.header}`}>
      <Container>
        <div className={s.barra}>
          <a href="#inicio" aria-label="YiSoft Development — inicio" className={s.marca}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navegar("#inicio");
            }}>
            <Logo ancho={124} aria-hidden />
          </a>
          <nav aria-label="Principal" className={s.escritorio}>
            <ul>
              {site.nav.map(link => (
                <li key={link.id} data-seccion={link.id}>
                  <NavLink link={link} activo={activo === link.id} onNavegar={navegar} />
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.acciones}>
            {!abierto && <ThemeToggle className={s.tema} />}
            <ContactoNav activo={activo === "contacto"} onNavegar={navegar} />
            <Hamburger abierto={abierto} controla={ID_MENU}
              className={s.abrir} onClick={() => setAbierto(true)} />
          </div>
        </div>
      </Container>
      <MobileMenu id={ID_MENU} abierto={abierto} activo={activo}
        onCerrar={() => setAbierto(false)} onNavegar={navegar} />
    </header>
  );
}

export default Header;
