import { site, ID_TITULO_PROBLEMA } from "@/lib/site";
import CarrilEscenas from "./CarrilEscenas";
import Container from "@/components/ui/Container";
import { Encabezado } from "./Elementos";
import s from "./Secciones.module.css";

export default function Problema() {
  const { eyebrow, titulo, nota } = site.problema;
  return (
    <div className={s.problema}>
      <Container className={s.columnas}>
        <div className={s.fijo}>
          <Encabezado id={ID_TITULO_PROBLEMA} etiqueta={eyebrow} titulo={titulo} descripcion={nota} />
          <a className={s.enlace} href="#solucion">Ver soluciones <span aria-hidden="true">↓</span></a>
        </div>
        <CarrilEscenas />
      </Container>
    </div>
  );
}
