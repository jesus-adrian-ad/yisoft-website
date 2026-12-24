import { site } from "@/lib/site";
import { demos } from "@/lib/demos";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import EnlaceWhatsApp from "@/components/ui/EnlaceWhatsApp";
import { Icono } from "@/components/sections/Elementos";
import { CorreoFooter, PrivacidadFooter } from "./AccionesFooter";
import s from "./Footer.module.css";

function Flecha() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Footer() {
  const { footer, slogan, contacto } = site;
  return (
    <footer id="pie" className={`yi-pie ${s.pie}`}>
      <Container>
        <div className={s.columnas} data-entrada="panel">
          <div className={s.marca}>
            <a href="#inicio" aria-label="YiSoft Development — inicio">
              <Logo ancho={150} aria-hidden />
            </a>
            <p>{slogan}</p>
            <div className={s.ubicacion}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.8" />
              </svg>
              {footer.ubicacion[0]}
            </div>
            <small>{footer.ubicacion[1]}</small>
          </div>
          <nav aria-label="Enlaces del pie" className={s.navegacion}>
            <p className={s.titulo}>{footer.navTitulo}</p>
            <ul>
              {site.nav.map(link => (
                <li key={link.id}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
          {/* El ancla nativa activa hashchange en SelectorServicios. */}
          <nav aria-label="Demos de servicios" className={s.navegacion}>
            <p className={s.titulo}>Demos</p>
            <ul>
              {demos.map(({ id, nombre, icono }) => (
                <li key={id}><a href={`#${id}`}><Icono nombre={icono} />{nombre}</a></li>
              ))}
            </ul>
          </nav>
          <div className={s.contacto}>
            <p className={s.titulo}>{footer.contactoTitulo}</p>
            <CorreoFooter correo={site.contact.email} />
            <EnlaceWhatsApp ubicacion="footer" aria={footer.whatsapp.aria} className={s.whatsapp}>
              <Icono nombre="mensaje" />
              <span>WhatsApp <b>{footer.whatsapp.label}</b></span>
              <Flecha />
            </EnlaceWhatsApp>
            <a href={site.cta.href} className={s.cta}>{site.cta.label}<Flecha /></a>
            <small>{footer.aviso}</small>
          </div>
        </div>
        <div className={s.base}>
          <p>{footer.copyright.replace("{anio}", String(new Date().getFullYear()))}</p>
          <PrivacidadFooter texto={contacto.privacidad.apoyo} />
          <a href="#inicio" className={s.inicio}>Volver al inicio <Flecha /></a>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
