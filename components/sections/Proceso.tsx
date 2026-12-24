import { site, ID_TITULO_PROCESO } from "@/lib/site";
import CarrilPasos from "./CarrilPasos";
import Container from "@/components/ui/Container";
import p from "./Proceso.module.css";
import { Encabezado, Icono } from "./Elementos";
import s from "./Secciones.module.css";

export default function Proceso() {
  const { eyebrow, titulo, subtitulo, cierre } = site.proceso;
  return (
    <div className={s.proceso}>
      <Container>
        <div className={p.intro}>
          <Encabezado id={ID_TITULO_PROCESO} etiqueta={eyebrow} titulo={titulo} descripcion={subtitulo} />
          <a href="#contacto" className={s.enlace}>Cuéntanos tu proyecto <span aria-hidden="true">→</span></a>
        </div>
        <CarrilPasos />
        <div className={s.cierre} data-entrada="panel">
          <h3>{cierre.titulo}</h3>
          <div>
            {cierre.bloques.map((bloque, i) => (
              <div key={bloque.titulo}>
                <Icono nombre={i === 0 ? "garantia" : "soporte"} />
                <strong>{bloque.titulo}</strong>
                <p>{bloque.texto}</p>
              </div>
            ))}
          </div>
          <p className={s.nota}>{cierre.nota}</p>
        </div>
      </Container>
    </div>
  );
}
