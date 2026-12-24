"use client";

import { useRef } from "react";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { useAnimacionesCompletas } from "@/lib/hooks/useMediaQuery";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/ui/MagneticButton";
import styles from "./Hero.module.css";
import HeroDashboard from "@/components/sections/HeroDashboard";

const SALIDA = [0.16, 1, 0.3, 1] as const;

/** Entrada estándar: fade + subida corta. El delay lo pone cada consumidor. */
const subir = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: SALIDA },
});

/**
 * Si Motion nunca llega a correr (JS deshabilitado), sus elementos se
 * quedarían clavados en `opacity: 0`. Esta hoja los devuelve a la vista.
 * El h1 no la necesita: su revelado es CSS puro y siempre termina visible.
 */
const ESTILO_SIN_JS = `[data-yi-anim]{opacity:1!important;transform:none!important}`;

export function Hero() {
  const seccionRef = useRef<HTMLDivElement>(null);
  const animaciones = useAnimacionesCompletas();

  /* --- Parallax ligado al avance de la sección --- */
  const { scrollYProgress } = useScroll({
    target: seccionRef,
    offset: ["start start", "end start"],
  });
  // El copy corre más que el panel: esa diferencia de velocidad es el efecto.
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yPanel = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const opacidad = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const estiloCopy = animaciones ? { y: yCopy, opacity: opacidad } : undefined;
  const estiloPanel = animaciones ? { y: yPanel, opacity: opacidad } : undefined;

  return (
    // `reducedMotion="user"` desactiva en Motion todo lo que sea desplazamiento
    // o escala cuando el sistema pide movimiento reducido, y deja pasar solo la
    // opacidad. Evita tener que ramificar cada animación a mano.
    <MotionConfig reducedMotion="user">
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: ESTILO_SIN_JS }} />
      </noscript>

      <div
        ref={seccionRef}
        className={styles.portada}
      >
        {/* --- Contenido --- */}
        <Container className="relative z-10">
          <div className={styles.columnas}>
            {/* Columna de copy */}
            <motion.div
              style={estiloCopy}
              className="min-w-0"
            >
              {/* 1 · Badge */}
              <motion.p
                {...subir(0)}
                data-yi-anim
                className={styles.disponible}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="yi-aro-pulso absolute inset-0 rounded-full bg-yi-verde" />
                  <span className="yi-punto-pulso relative h-2 w-2 rounded-full bg-yi-verde" />
                </span>
                {site.hero.badge}
              </motion.p>

              {/*
                2 y 3 · Titular. Único h1 del documento y elemento LCP: el texto
                va completo en el HTML servido y solo lo revela una animación
                CSS de `translate`. Ver el bloque "Hero" de globals.css.
              */}
              <h1 className={styles.titulo}>
                <span className="yi-mascara">
                  <span className="yi-linea" style={{ animationDelay: "0.1s" }}>
                    {site.hero.titulo[0]}
                  </span>
                </span>
                <span className="yi-mascara">
                  <span
                    className="yi-linea block text-[#087e60] dark:text-yi-verde"
                    style={{ animationDelay: "0.16s" }}
                  >
                    {site.hero.titulo[1]}
                  </span>
                </span>
              </h1>

              {/* 4 · Subtítulo */}
              <motion.p
                {...subir(0.22)}
                data-yi-anim
                className="mt-6 max-w-[43ch] text-lead text-yi-gris dark:text-yi-oscuro-parrafo"
              >
                {site.hero.subtitulo}
              </motion.p>

              <div className={styles.acciones}>
                {site.hero.ctas.map((cta, i) => (
                  <motion.div
                    key={cta.href}
                    {...subir(0.3 + i * 0.06)}
                    data-yi-anim
                    className="w-full min-[460px]:w-auto"
                  >
                    <MagneticButton
                      href={cta.href}
                      variante={cta.variante}
                      tamano="md"
                      claseEnvoltorio="w-full min-[460px]:w-auto"
                      className="w-full min-[460px]:w-auto"
                      onClick={() =>
                        track("cta_click", { location: "hero", label: cta.evento })
                      }
                    >
                      {cta.label}
                      {i === 0 && (
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M3 12h17m-7-7 7 7-7 7" />
                        </svg>
                      )}
                    </MagneticButton>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              style={estiloPanel}
              className="mx-auto w-full min-w-0 max-w-[640px]"
            >
              <HeroDashboard />
            </motion.div>
          </div>
        </Container>

        <a href="#nosotros" className={styles.explorar} aria-label="Conoce a YiSoft">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v16m-7-7 7 7 7-7" />
          </svg>
        </a>
      </div>
    </MotionConfig>
  );
}

export default Hero;
