import { site, ID_TITULO_NOSOTROS } from "@/lib/site";
import Container from "@/components/ui/Container";
import { RevelarAlScroll, RevelarGrupo } from "@/components/ui/RevelarAlScroll";
import { Encabezado, Icono } from "./Elementos";
import MapaNegocio from "./MapaNegocio";
import s from "./Secciones.module.css";
import n from "./Nosotros.module.css";

export default function Nosotros() {
  const { eyebrow, titulo, parrafo1, parrafo2, resalte, credencial } = site.nosotros;
  const [antes, despues] = parrafo2.split(resalte);
  return (
    <div className={s.nosotros}>
      <Container>
        <div className={n.columnas}>
          <div>
            <Encabezado id={ID_TITULO_NOSOTROS} etiqueta={eyebrow}
              titulo={<>{titulo[0]} <span>{titulo[1]}</span></>} />
            <RevelarGrupo className={s.historia}>
              <RevelarAlScroll><p>{parrafo1}</p></RevelarAlScroll>
              <RevelarAlScroll delay={0.1}>
                <p>{antes}{despues !== undefined && <><strong>{resalte}</strong>{despues}</>}</p>
              </RevelarAlScroll>
            </RevelarGrupo>
          </div>
          <MapaNegocio />
        </div>
        <div className={n.experiencia} data-entrada="panel">
          <Icono nombre="trabajo" />
          <p>{credencial}</p>
          <a href="#proceso">Conoce el proceso <span aria-hidden="true">→</span></a>
        </div>
      </Container>
    </div>
  );
}
