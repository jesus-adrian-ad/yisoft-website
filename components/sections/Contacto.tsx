"use client";

import { useActionState, useEffect, useRef } from "react";
import FormularioContacto from "./FormularioContacto";
import { site, ID_TITULO_CONTACTO } from "@/lib/site";
import { track } from "@/lib/track";
import { enviarContacto } from "@/app/acciones/enviar-contacto";
import { ESTADO_INICIAL } from "@/lib/validacion";
import s from "./Secciones.module.css";
import Container from "@/components/ui/Container";
import { RevelarAlScroll, RevelarGrupo } from "@/components/ui/RevelarAlScroll";
import Button from "@/components/ui/Button";
import CorreoCopiable from "@/components/ui/CorreoCopiable";

const { contacto, contact } = site;

/* -------------------------------------------------------------------------
   Botón de WhatsApp

   Sale dos veces: en el bloque de contacto directo y dentro de la
   confirmación de envío. Es un <a> real —no un botón con router— porque abre
   otro sitio, y el `aria-label` avisa de la ventana nueva: abrir pestañas sin
   decirlo desorienta a quien no ve el cambio de contexto.
------------------------------------------------------------------------- */
function IconoWhatsApp() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
    </svg>
  );
}

function BotonWhatsApp({ fluido = false }: { fluido?: boolean }) {
  const { whatsapp } = contacto.directo;
  return (
    <Button
      href={whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.aria}
      variante="secundaria"
      fluido={fluido}
      onClick={() => track("whatsapp_click", { ubicacion: "contacto" })}
    >
      <IconoWhatsApp />
      {whatsapp.label}
    </Button>
  );
}

/* -------------------------------------------------------------------------
   Bloque de contacto directo
------------------------------------------------------------------------- */
function ContactoDirecto({ conLinea = false }: { conLinea?: boolean }) {
  return (
    <div
      className={
        conLinea
          ? "border-t border-yi-azul/12 pt-8 dark:border-white/10"
          : undefined
      }
    >
      {/* <p> y no un encabezado: colgar un h3 aquí metería un nivel en el
          esquema del documento por una línea de dos palabras. */}
      <p className="font-display text-h4 font-bold text-yi-azul dark:text-yi-oscuro-titulo">
        {contacto.directo.titulo}
      </p>

      {/* A ancho completo hasta 620px, y desde ahí solo lo que mide su texto:
          un botón de borde a borde en escritorio se lee como un banner. */}
      <div className="mt-5 flex">
        <div className="w-full min-[620px]:w-auto">
          <BotonWhatsApp fluido />
        </div>
      </div>

      <p className="mt-5 font-sans text-small text-yi-gris dark:text-yi-oscuro-secundario">
        {contacto.directo.correoPrefijo}
      </p>
      <CorreoCopiable
        correo={contact.email}
        ubicacion="contacto"
        className="mt-1"
      />
    </div>
  );
}

export function Contacto() {
  const [estado, accion, enviando] = useActionState(enviarContacto, ESTADO_INICIAL);
  const exitoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (estado.estado === "ok") {
      /* Solo el tipo de proyecto. Ni nombre, ni correo, ni una palabra del
         mensaje: la analítica no es sitio para datos de nadie. */
      track("form_submit", { seccion: "contacto", tipo: estado.tipo });
      exitoRef.current?.focus();
    }
  }, [estado]);

  return (
    <div className={s.contacto}>
      <Container>
        {/* Dos columnas desde 900px: 40% para el discurso y 60% para el
            formulario, que necesita el ancho para que nombre y correo quepan
            de lado a lado sin apretarse.

            OJO con el orden del DOM: es el de móvil (encabezado → formulario
            → contacto directo), porque es el que manda para el lector de
            pantalla y el teclado. En escritorio, el bloque de contacto
            directo se coloca con `row-start` en la columna izquierda, debajo
            del encabezado. La consecuencia, asumida: tabulando en escritorio
            el enlace de WhatsApp llega DESPUÉS del formulario, aunque se vea
            a su izquierda. La alternativa era romper el orden de lectura en
            móvil, que es de donde entra casi todo el tráfico. */}
        <div className="grid gap-y-10 mdx:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] mdx:items-start mdx:gap-x-16 mdx:gap-y-10 mdx:grid-rows-[auto_1fr]">
          {/* --- Encabezado --- */}
          <RevelarGrupo className={s.encabezado}>
            <RevelarAlScroll delay={0}>
              <p className={s.etiqueta}>
                {contacto.eyebrow}
              </p>
            </RevelarAlScroll>

            <RevelarAlScroll delay={0.08} variante="principal">
              <h2
                id={ID_TITULO_CONTACTO}
                className="hyphens-auto break-words font-display text-h2 font-bold text-yi-azul dark:text-yi-oscuro-titulo"
              >
                {contacto.titulo}
              </h2>
            </RevelarAlScroll>

            <RevelarAlScroll delay={0.2}>
              <p className={s.bajada}>
                {contacto.subtitulo}
              </p>
            </RevelarAlScroll>

            {/* La promesa concreta de la sección, con peso propio: punto
                verde, verde y semibold. Es lo que la gente busca al llegar
                aquí — cuándo le van a contestar. */}
            <RevelarAlScroll delay={0.3}>
              <p className="mt-6 flex items-start gap-2.5 font-sans text-body font-semibold text-[#087454] dark:text-yi-verde">
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] size-2 shrink-0 rounded-full bg-yi-verde"
                />
                <span>{contacto.expectativa}</span>
              </p>
            </RevelarAlScroll>
          </RevelarGrupo>

          {/* --- Formulario, o la confirmación cuando ya se envió --- */}
          <div className="min-w-0 mdx:col-start-2 mdx:row-start-1 mdx:row-span-2">
            {estado.estado === "ok" ? (
              /* `tabIndex={-1}` para poder mover el foco aquí sin meter el
                 bloque en el orden de tabulación. `role="status"` lo anuncia
                 aunque el foco no llegara. */
              <div
                ref={exitoRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className={s.exito}
              >
                <h3 className="font-display text-h3 font-bold text-yi-azul dark:text-yi-oscuro-titulo">
                  <span aria-hidden="true">✓ </span>{contacto.exito.titulo}
                </h3>
                <p className="mt-3 max-w-[52ch] text-body text-yi-gris dark:text-yi-oscuro-parrafo">
                  {contacto.exito.texto.replace("{nombre}", estado.nombre)}
                </p>
                <div className="mt-6 flex">
                  <div className="w-full min-[620px]:w-auto">
                    <BotonWhatsApp fluido />
                  </div>
                </div>
              </div>
            ) : (
              <FormularioContacto estado={estado} accion={accion} enviando={enviando} />
            )}
          </div>

          {/* --- Contacto directo ---
              En escritorio va en la columna izquierda, bajo el encabezado, y
              separado por una línea fina. En móvil cierra la sección. */}
          <RevelarGrupo className="mdx:col-start-1 mdx:row-start-2">
            <RevelarAlScroll delay={0}>
              <ContactoDirecto conLinea />
            </RevelarAlScroll>
          </RevelarGrupo>
        </div>
      </Container>
    </div>
  );
}

export default Contacto;
