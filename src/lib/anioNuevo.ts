import { CONFIG } from "./contenido.ts";

/*
  AÑO NUEVO
  El 31 de diciembre (todo el día, hora del celular) la portada muestra una
  cuenta regresiva a la medianoche; a las 00:00 cambia a "¡Feliz {año}!" con
  fuegos artificiales, y así queda todo el 1 de enero. Cada año, solo. Se
  apaga con opciones.anioNuevo = false (config/general.ts).

  Vista previa en cualquier fecha:
    ?anio-nuevo=cuenta   la cuenta regresiva, con la medianoche 15 segundos
                         después de abrir la página (para ver el cambio)
    ?anio-nuevo=feliz    el "¡Feliz {año}!", como el 1 de enero
*/

export type VistaAnioNuevo = "cuenta" | "feliz";

const leerVista = (valor: string | null): VistaAnioNuevo | null =>
  valor === "cuenta" || valor === "feliz" ? valor : null;

/** ?anio-nuevo=cuenta|feliz en el link. */
export const VISTA_PREVIA_ANIO_NUEVO = leerVista(new URLSearchParams(window.location.search).get("anio-nuevo"));

// Cuándo se abrió la página: la vista previa cuenta desde aquí.
const ARRANQUE = Date.now();
const SEGUNDOS_VISTA_PREVIA = 15;

export interface MomentoAnioNuevo {
  /** "cuenta" el 31 de diciembre; "feliz" el 1 de enero. */
  estado: VistaAnioNuevo;
  /** El año que empieza (2027). */
  anio: number;
  /** La medianoche en que empieza. */
  objetivo: Date;
}

interface OpcionesAnioNuevo {
  activo?: boolean;
  vista?: VistaAnioNuevo | null;
  /** Cuándo se abrió la página (para la vista previa). */
  arranque?: number;
}

/** Si hoy es el 31 de diciembre o el 1 de enero (o la vista previa); si no, null. */
export function momentoAnioNuevo(
  ahora: Date,
  {
    activo = CONFIG.opciones?.anioNuevo !== false,
    vista = VISTA_PREVIA_ANIO_NUEVO,
    arranque = ARRANQUE
  }: OpcionesAnioNuevo = {}
): MomentoAnioNuevo | null {
  if (!activo) return null;

  if (vista) {
    const inicio = new Date(arranque);
    const anio = inicio.getMonth() === 0 ? inicio.getFullYear() : inicio.getFullYear() + 1;
    const objetivo = vista === "cuenta" ? new Date(arranque + SEGUNDOS_VISTA_PREVIA * 1000) : inicio;
    return { estado: ahora < objetivo ? "cuenta" : "feliz", anio, objetivo };
  }

  const anio = ahora.getFullYear();
  if (ahora.getMonth() === 11 && ahora.getDate() === 31) {
    return { estado: "cuenta", anio: anio + 1, objetivo: new Date(anio + 1, 0, 1) };
  }
  if (ahora.getMonth() === 0 && ahora.getDate() === 1) {
    return { estado: "feliz", anio, objetivo: new Date(anio, 0, 1) };
  }
  return null;
}
