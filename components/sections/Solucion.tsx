"use client";

import { useDeslizar } from "@/lib/hooks/useDeslizar";

import { useEffect, useState } from "react";
import { site, ID_TITULO_SOLUCION } from "@/lib/site";
import { casos } from "@/lib/casos";
import { demos } from "@/lib/demos";
import Container from "@/components/ui/Container";
import { Encabezado, Icono } from "./Elementos";
import s from "./Secciones.module.css";
import c from "./Casos.module.css";

const { escenas } = site.problema;
const { eyebrow, titulo, subtitulo, resalte, pilares } = site.solucion;
const demoPorPilar = { "01": demos[0], "02": demos[1], "03": demos[2] };
type Caso = keyof typeof casos;

function Comparacion({ numero }: { numero: Caso }) {
  const [despues, mostrar] = useState(true);
  const caso = casos[numero];
  return (
    <div className={c.comparacion}>
      <div className={c.switch} role="group" aria-label="Comparar formas de trabajo">
        <button type="button" aria-pressed={!despues} onClick={() => mostrar(false)}>Hoy</button>
        <button type="button" aria-pressed={despues} onClick={() => mostrar(true)}>Con YiSoft</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className={c.ejemplo}>{caso.ejemplo}</p>
        <ol className={c.pasos} data-despues={despues}>
          {(despues ? caso.despues : caso.hoy).map((texto, i) => (
            <li key={texto}><span aria-hidden="true">{despues ? "✓" : i + 1}</span>{texto}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Solucion() {
  const [activo, seleccionar] = useState<Caso>("01");

  useEffect(() => {
    function leerCaso() {
      const escena = escenas.find(({ n }) => location.hash === "#caso-" + n);
      if (escena) seleccionar(escena.n);
    }
    leerCaso();
    window.addEventListener("hashchange", leerCaso);
    return () => window.removeEventListener("hashchange", leerCaso);
  }, []);

  function elegir(n: Caso) {
    seleccionar(n);
    if (location.hash.startsWith("#caso-")) {
      history.replaceState(history.state, "", "#caso-" + n);
    }
  }

  const indice = escenas.findIndex(escena => escena.n === activo);
  const { selector, gestos } = useDeslizar(indice, escenas.length, i => elegir(escenas[i].n));

  return (
    <div className={s.solucion}>
      <Container>
        <Encabezado id={ID_TITULO_SOLUCION} etiqueta={eyebrow} titulo={titulo} descripcion={subtitulo} />
        <div ref={selector} data-opciones="" className={c.selector} role="group" aria-label="Explorar soluciones por problema">
          {escenas.map(({ n }) => (
            <button key={n} type="button" id={`caso-${n}`} aria-pressed={activo === n}
              aria-controls="solucion-detalle" onClick={() => elegir(n)}>
              <Icono nombre={casos[n].icono} />{casos[n].nombre}
            </button>
          ))}
        </div>
        <div {...gestos} id="solucion-detalle" className={c.detalle} data-entrada="panel">
          <div aria-live="polite">
            {pilares.map(pilar => {
              const [antes, despues] = pilar.texto.split(resalte);
              const demo = demoPorPilar[pilar.n];
              const visible = pilar.resuelve.some(n => n === activo);
              return (
                <div key={pilar.n} hidden={!visible} className={c.pilar} data-cambio="">
                  <h3>{pilar.titulo}</h3>
                  <p>{antes}{despues !== undefined && <><strong>{resalte}</strong>{despues}</>}</p>
                  <div className={c.acciones}>
                    <a className={c.demo} href={`#${demo.id}`}>Probar demo <span aria-hidden="true">→</span></a>
                    {pilar.resuelve.map(n => (
                      <a key={n} hidden={n !== activo} href={`#problema-${n}`}
                        aria-label={`Volver al problema de ${casos[n].nombre}`}>Volver al problema</a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <Comparacion key={activo} numero={activo} />
        </div>
      </Container>
    </div>
  );
}
