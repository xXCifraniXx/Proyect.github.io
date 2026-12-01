import { CONFIG } from "../../config/index.ts";
import type { Carta } from "../../types/config.ts";
import { ahora } from "../../lib/cumple.ts";
import { mesesEntre } from "../../lib/fechas.ts";

/** Mensaje del mes con su fecha de inicio ya convertida. */
export interface NotaDelMes extends Carta {
  inicio: Date;
}

/*
  MENSAJE DEL MES: cuál toca mostrar
  De config.mensajesMes se toma el último cuya fecha ya llegó; se ve desde esa
  fecha hasta el mismo día del mes siguiente. El texto se descifra en el
  componente.
*/
export function mensajeMesVigente(lista: Carta[] = CONFIG.mensajesMes ?? [], now: Date = ahora()): NotaDelMes | null {
  const nota = lista
    .filter((item) => !item.borrador && item.fecha && (item.mensaje || item.mensajeSellado))
    .map((item) => ({ ...item, inicio: new Date(item.fecha) }))
    .filter((item) => !Number.isNaN(item.inicio.getTime()) && item.inicio <= now)
    .sort((a, b) => b.inicio.getTime() - a.inicio.getTime())[0];
  if (!nota) return null;

  const fin = new Date(nota.inicio);
  fin.setMonth(fin.getMonth() + 1);
  return now < fin ? nota : null;
}

const NUMEROS_MESES = [
  "",
  "Un mes",
  "Dos meses",
  "Tres meses",
  "Cuatro meses",
  "Cinco meses",
  "Seis meses",
  "Siete meses",
  "Ocho meses",
  "Nueve meses",
  "Diez meses",
  "Once meses",
  "Un año"
];

/**
 * El título de un mensaje del mes: el suyo, si tiene; si no, los meses
 * completos desde el inicio de la relación ("Ocho meses"). Lo usan la
 * portada y La Bóveda, donde queda cuando pasa su mes.
 */
export function tituloDelMes(titulo: string | undefined, inicio: Date): string {
  if (titulo) return titulo;
  const inicioRelacion = new Date(CONFIG.fechas?.inicioRelacion ?? inicio);
  const meses = mesesEntre(inicioRelacion, inicio);
  return NUMEROS_MESES[meses] || `${meses} meses`;
}
