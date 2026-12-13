import type { Resumen } from "../types/config.ts";
import { CONFIG } from "./contenido.ts";

/*
  RESUMEN DEL AÑO ("Nuestro 2026"): cuándo existe su página. Lo que muestra
  está en features/resumen, que se descarga aparte.
*/

/** ?resumen=ver en el link: la página está en el menú aunque no sea su época. */
export const VISTA_PREVIA_RESUMEN = new URLSearchParams(window.location.search).get("resumen") === "ver";

/**
 * "vigente" entre "desde" y "hasta" (en el menú), "pasado" desde "hasta"
 * (de recuerdo en La Bóveda) o null (todavía no, o no hay resumen).
 */
export function estadoResumen(
  ahora: Date,
  config: Resumen | null = CONFIG.resumen ?? null,
  vistaPrevia: boolean = VISTA_PREVIA_RESUMEN
): "vigente" | "pasado" | null {
  if (!config) return null;
  // Con una fecha mal escrita, las comparaciones dan false y no hay página.
  const desde = new Date(config.desde);
  const hasta = new Date(config.hasta);
  if (ahora >= hasta) return "pasado";
  if (vistaPrevia || ahora >= desde) return "vigente";
  return null;
}
