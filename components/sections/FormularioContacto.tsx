"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import {
  CAMPO_MARCA, CAMPO_TRAMPA, CAMPOS, esquemaContacto, aErrores,
  type EstadoContacto, type ValoresContacto, type NombreCampo, type ErroresContacto,
} from "@/lib/validacion";
import Campo from "@/components/ui/Campo";
import Button from "@/components/ui/Button";
import { Icono } from "./Elementos";
import s from "./Formulario.module.css";

const { formulario, privacidad } = site.contacto;
const { campos, opciones } = formulario;
const MAX_MENSAJE = 2000;
const vacio: ValoresContacto = { nombre: "", correo: "", necesidad: "", mensaje: "", aceptacion: false };
const sugerencias = {
  "sistema-gestion": { icono: "gestion", pregunta: "¿Qué necesitas controlar y cómo lo registras hoy?" },
  automatizacion: { icono: "tareas", pregunta: "¿Qué tarea repites y cuánto tiempo te lleva?" },
  landing: { icono: "web", pregunta: "¿Qué ofreces y qué te gustaría que hicieran tus visitantes?" },
  integracion: { icono: "enlaces", pregunta: "¿Qué sistemas usas y qué información deberían compartir?" },
  tienda: { icono: "tienda", pregunta: "¿Qué vendes y cómo recibes los pedidos actualmente?" },
  "no-lo-se": { icono: "duda", pregunta: "¿Qué parte del trabajo diario te gustaría simplificar?" },
} as const;

type Props = {
  accion: (datos: FormData) => void;
  estado: Exclude<EstadoContacto, { estado: "ok" }>;
  enviando: boolean;
};

function enfocarError(form: HTMLFormElement, errores: ErroresContacto) {
  const primero = CAMPOS.find(campo => errores[campo]);
  if (primero) form.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
}

export default function FormularioContacto({ accion, estado, enviando }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [marca, sellar] = useState("");
  const fallo = estado.estado === "error" ? estado : undefined;
  const [valores, guardar] = useState(fallo?.valores ?? vacio);
  const [errores, mostrar] = useState<ErroresContacto>(fallo?.errores ?? {});

  // La hora se toma al montar el formulario, nunca durante el build estático.
  useEffect(() => { sellar(String(Date.now())); }, []);
  useEffect(() => {
    if (!fallo) return;
    mostrar(fallo.errores);
    if (form.current) enfocarError(form.current, fallo.errores);
  }, [fallo]);

  const resultado = esquemaContacto.safeParse(valores);
  const pendientes = resultado.success ? {} : aErrores(resultado.error.issues);
  const completos = CAMPOS.filter(campo => !pendientes[campo]).length;
  const seleccion = opciones.find(o => o.valor === valores.necesidad);
  const ayuda = seleccion ? sugerencias[seleccion.valor].pregunta : campos.mensaje.ayuda;

  function validar(campo: NombreCampo) {
    mostrar(prev => ({ ...prev, [campo]: pendientes[campo] }));
  }

  function cambiar<K extends NombreCampo>(campo: K, valor: ValoresContacto[K]) {
    const nuevos = { ...valores, [campo]: valor };
    guardar(nuevos);
    if (errores[campo] || campo === "aceptacion") {
      const revision = esquemaContacto.safeParse(nuevos);
      const error = revision.success ? undefined : aErrores(revision.error.issues)[campo];
      mostrar(prev => ({ ...prev, [campo]: error }));
    }
  }

  function comprobar(event: FormEvent<HTMLFormElement>) {
    if (resultado.success && !enviando) return;
    event.preventDefault();
    mostrar(pendientes);
    enfocarError(event.currentTarget, pendientes);
  }

  return (
    <form className={s.formulario} data-entrada="panel" ref={form} action={accion} noValidate onSubmit={comprobar}>
      <div className="yi-trampa" aria-hidden="true">
        <label htmlFor="sitio-web">Sitio web</label>
        <input id="sitio-web" name={CAMPO_TRAMPA} tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name={CAMPO_MARCA} value={marca} readOnly />
      <div className={s.cabecera}>
        <h3><Icono nombre="mensaje" />Tu proyecto</h3>
        <span>{completos === CAMPOS.length ? "Listo para enviar" : `${completos} de ${CAMPOS.length}`}</span>
        <div className={s.progreso} role="progressbar" aria-label="Campos completos"
          aria-valuenow={completos} aria-valuemin={0} aria-valuemax={CAMPOS.length}>
          {CAMPOS.map((campo, i) => <span key={campo} data-listo={i < completos} />)}
        </div>
      </div>
      <fieldset disabled={enviando} className={s.cuerpo}>
        <div className={s.datos}>
          <Campo tipo="texto" nombre="nombre" label={campos.nombre.label} requerido
            placeholder="Tu nombre" maxLength={80} value={valores.nombre} error={errores.nombre}
            onChange={e => cambiar("nombre", e.target.value)} onBlur={() => validar("nombre")} />
          <Campo tipo="email" nombre="correo" label={campos.correo.label} requerido
            placeholder="nombre@empresa.com" maxLength={254} value={valores.correo}
            ayuda={campos.correo.ayuda} error={errores.correo}
            onChange={e => cambiar("correo", e.target.value)} onBlur={() => validar("correo")} />
        </div>

        <fieldset className={s.servicios} role="radiogroup" aria-labelledby="contacto-necesidad-label"
          aria-required="true" aria-invalid={errores.necesidad ? true : undefined}
          aria-describedby={errores.necesidad ? "contacto-necesidad-error" : undefined}>
          <legend id="contacto-necesidad-label">¿{campos.necesidad.label}?</legend>
          <div className={s.opciones}>
            {opciones.map(({ valor, label }) => (
              <label key={valor}>
                <input type="radio" name="necesidad" value={valor}
                  checked={valor === valores.necesidad} onChange={() => cambiar("necesidad", valor)}
                  required />
                <Icono nombre={sugerencias[valor].icono} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <p id="contacto-necesidad-error" className={s.error} aria-live="polite">{errores.necesidad}</p>
        </fieldset>

        <Campo tipo="textarea" nombre="mensaje" label={campos.mensaje.label} requerido rows={4}
          indicador={`${valores.mensaje.length} / ${MAX_MENSAJE}`} maxLength={MAX_MENSAJE}
          placeholder="Cuéntanos sobre tu proyecto…" ayuda={ayuda} error={errores.mensaje}
          value={valores.mensaje} onChange={e => cambiar("mensaje", e.target.value)}
          onBlur={() => validar("mensaje")} />

        <div className={s.privacidad}>
          <label>
            <input type="checkbox" name="aceptacion" id="contacto-aceptacion" required
              checked={valores.aceptacion} onChange={e => cambiar("aceptacion", e.target.checked)}
              aria-invalid={errores.aceptacion ? true : undefined}
              aria-describedby="contacto-aceptacion-apoyo contacto-aceptacion-error" />
            {privacidad.aceptacion}
          </label>
          <p id="contacto-aceptacion-apoyo">{privacidad.apoyo}</p>
          <p id="contacto-aceptacion-error" className={s.error} aria-live="polite">{errores.aceptacion}</p>
        </div>
        {fallo?.mensajeGeneral && <p className={s.error} role="alert">{fallo.mensajeGeneral}</p>}
        <Button type="submit" fluido disabled={enviando}>
          {enviando ? formulario.botonEnviando : formulario.boton}
          {enviando ? <span className={s.spinner} aria-hidden="true" /> : (
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="M21 3 3 10l8 3 3 8zM11 13 21 3" />
            </svg>
          )}
        </Button>
      </fieldset>
    </form>
  );
}
