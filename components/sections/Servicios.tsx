import { site, ID_TITULO_SERVICIOS } from "@/lib/site";
import { demos } from "@/lib/demos";
import Container from "@/components/ui/Container";
import { Encabezado, Icono } from "./Elementos";
import s from "./Secciones.module.css";
import MockupIlustrativo from "@/components/ui/MockupIlustrativo";
import SelectorServicios from "./SelectorServicios";
import MockSistema from "@/components/mockups/MockSistema";
import MockAutomatizacion from "@/components/mockups/MockAutomatizacion";
import MockLanding from "@/components/mockups/MockLanding";
import MockIntegraciones from "@/components/mockups/MockIntegraciones";
import MockEcommerce from "@/components/mockups/MockEcommerce";

const vistas = [
  { titulo: "Almacén", Mockup: MockSistema },
  { titulo: "Flujo de pedidos", Mockup: MockAutomatizacion },
  { titulo: "Vista del sitio", Mockup: MockLanding },
  { titulo: "Sincronización", Mockup: MockIntegraciones },
  { titulo: "Tienda en línea", Mockup: MockEcommerce },
] as const;

export default function Servicios() {
  const { eyebrow, titulo, subtitulo, items, resalte, nota } = site.servicios;
  return (
    <div className={s.servicios}>
      <Container>
        <Encabezado id={ID_TITULO_SERVICIOS} etiqueta={eyebrow} titulo={titulo} descripcion={subtitulo} />
        <SelectorServicios opciones={demos.map(({ icono, nombre }) => (
          <span key={nombre}><Icono nombre={icono} />{nombre}</span>
        ))}>
          {items.map(({ n, titulo, texto, entregables, niveles }, i) => {
            const { Mockup, titulo: demo } = vistas[i];
            const [antes, despues] = texto.split(resalte);
            return (
              <article className={s.servicio} key={n}>
                <div>
                  <h3>{titulo}</h3>
                  <p>{antes}{despues !== undefined && <><strong>{resalte}</strong>{despues}</>}</p>
                </div>
                <div className={s.ejemplo}>
                  <MockupIlustrativo titulo={demo} icono={<Icono nombre={demos[i].icono} />}>
                    <Mockup />
                  </MockupIlustrativo>
                </div>
                <div>
                  <ul className={s.entregables}>{entregables.map(item => <li key={item}>{item}</li>)}</ul>
                  <p className={s.niveles}>{niveles}</p>
                </div>
              </article>
            );
          })}
        </SelectorServicios>
        <p className={s.nota}>{nota}</p>
      </Container>
    </div>
  );
}
