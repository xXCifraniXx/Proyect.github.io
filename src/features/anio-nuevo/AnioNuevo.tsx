import { useEffect, useRef } from "react";
import { Seccion } from "../../components/ui/index.ts";
import { useAhora } from "../../hooks/useAhora.ts";
import type { MomentoAnioNuevo } from "../../lib/anioNuevo.ts";
import { TEXTOS } from "../../lib/contenido.ts";
import { RELOJ_CUMPLE } from "../../lib/cumple.ts";
import { pad2, partirCuenta } from "../../lib/fechas.ts";
import { rellenar } from "../../lib/rellenar.ts";
import { EnlacePagina } from "../navegacion/index.ts";

interface AnioNuevoProps {
  /** El 31 o el 1 de enero (lo calcula App con momentoAnioNuevo). */
  momento: MomentoAnioNuevo;
  /** La página del resumen del año, si hoy existe (para el botón "Ver nuestro 2026"). */
  rutaResumen?: string | null;
}

// Los fuegos se bajan recién cuando hacen falta.
const lanzarFuegos = () => void import("../../lib/fuegos.ts").then((m) => m.lanzarFuegos());
const sinMovimiento = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/*
  AÑO NUEVO (en la portada, el 31 de diciembre y el 1 de enero)
  El 31: cuenta regresiva a la medianoche (horas, minutos y segundos). A las
  00:00, si la página está abierta, cambia sola a "¡Feliz {año}!" y lanza los
  fuegos artificiales; el 1 de enero se ve así desde que se abre. Con
  "reducir movimiento" no hay fuegos ni el botón para verlos otra vez.
*/
export default function AnioNuevo({ momento, rutaResumen = null }: AnioNuevoProps) {
  const ahora = useAhora(RELOJ_CUMPLE);
  const llego = ahora >= momento.objetivo;
  const valores = { anio: momento.anio, anioViejo: momento.anio - 1 };

  // Fuegos al llegar la medianoche con la página abierta, o al abrirla ya en el año nuevo.
  const yaLanzados = useRef(false);
  useEffect(() => {
    if (!llego || yaLanzados.current) return undefined;
    yaLanzados.current = true;
    const espera = setTimeout(lanzarFuegos, 500);
    return () => clearTimeout(espera);
  }, [llego]);

  const partes = partirCuenta(momento.objetivo, ahora);
  // El 31 nunca falta un día entero: las horas incluyen todo.
  const horas = partes.days * 24 + partes.hours;

  return (
    <Seccion id="anio-nuevo" className="anio-nuevo-section" ariaLabelledby="anioNuevoTitulo">
      <div className="anio-nuevo glass">
        <span className="eyebrow small">
          {rellenar(llego ? TEXTOS.anioNuevoEyebrowFeliz : TEXTOS.anioNuevoEyebrowCuenta, valores)}
        </span>
        <p className="anio-nuevo-anio" aria-hidden="true">
          {momento.anio}
        </p>
        <h2 id="anioNuevoTitulo">
          {rellenar(llego ? TEXTOS.anioNuevoTituloFeliz : TEXTOS.anioNuevoTituloCuenta, valores)}
        </h2>
        {!llego && (
          // role="timer": los lectores de pantalla no anuncian cada segundo.
          <div className="anio-nuevo-cuenta" role="timer" aria-label={rellenar(TEXTOS.ariaAnioNuevoCuenta, valores)}>
            <div>
              <strong>{pad2(horas)}</strong>
              <span>{TEXTOS.labelCountdownHours}</span>
            </div>
            <div>
              <strong>{pad2(partes.minutes)}</strong>
              <span>{TEXTOS.labelCountdownMinutes}</span>
            </div>
            <div>
              <strong>{pad2(partes.seconds)}</strong>
              <span>{TEXTOS.labelCountdownSeconds}</span>
            </div>
          </div>
        )}
        <p className="anio-nuevo-texto">{llego ? TEXTOS.anioNuevoTextoFeliz : TEXTOS.anioNuevoTextoCuenta}</p>
        {llego && (
          <div className="anio-nuevo-acciones">
            {rutaResumen && (
              <EnlacePagina className="btn btn-primary" ruta={rutaResumen}>
                {rellenar(TEXTOS.anioNuevoResumen, valores)}
              </EnlacePagina>
            )}
            {!sinMovimiento() && (
              <button className="btn btn-ghost" type="button" onClick={lanzarFuegos}>
                {TEXTOS.anioNuevoOtraVez}
              </button>
            )}
          </div>
        )}
      </div>
    </Seccion>
  );
}
