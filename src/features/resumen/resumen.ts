import { puertas as PUERTAS } from "../../config/puertas.ts";
import { CONFIG } from "../../lib/contenido.ts";
import { diasCalendario, mesesEntre } from "../../lib/fechas.ts";
import { conFirestore, NUBE, nubeActiva } from "../../lib/firebase.ts";
import type { Cancion, Carta, FotoDelMes, PuertaAdviento } from "../../types/config.ts";
import { CARTAS_BOVEDA, leerCanjeados, type CartaBoveda } from "../boveda/index.ts";

/*
  RESUMEN DEL AÑO ("Nuestro 2026"): los números de la historia. Todo sale del
  contenido que ya existe (fechas, fotos de Meses, cartas, puertas, canción);
  las estrellas, de Firestore, al abrir la página.
*/
export interface DatosResumen {
  anio: number;
  /** El día en que empezó todo (fechas.inicioRelacion). */
  inicio: Date;
  /** Días juntos hasta el fin del año (o hasta hoy, si todavía no termina). */
  dias: number;
  /** Meses completos juntos hasta ese día. */
  meses: number;
  /** Una foto por mes de ese año (Meses), en orden. */
  fotos: FotoDelMes[];
  /** Cartas de ese año que ya se pueden leer: La Bóveda, el cumpleaños y los mensajes del mes. */
  cartas: number;
  /** Puertas del adviento de ese año que tienen algo, y cuántas traen vale. */
  puertas: number;
  vales: number;
  /** Vales que ya canjeó en este celular. */
  canjeados: number;
  /** La primera canción de la lista, si hay. */
  cancion: Cancion | null;
}

interface FuentesResumen {
  inicioRelacion?: string;
  lineaTiempo?: FotoDelMes[];
  cartas?: readonly CartaBoveda[];
  mensajesMes?: Carta[];
  /** Las puertas, si el adviento es de ese año. */
  puertas?: readonly PuertaAdviento[];
  canjeados?: ReadonlySet<string>;
  canciones?: Cancion[];
}

const delAnio = (anio: number) => (fecha: string | undefined) => !!fecha && fecha.startsWith(`${anio}-`);

/** Los números del resumen de "anio", contados hasta "ahora" (como mucho, hasta el 31 de diciembre). */
export function datosResumen(
  anio: number,
  ahora: Date,
  {
    inicioRelacion = CONFIG.fechas?.inicioRelacion,
    lineaTiempo = CONFIG.lineaTiempo ?? [],
    cartas = CARTAS_BOVEDA,
    mensajesMes = CONFIG.mensajesMes ?? [],
    puertas = CONFIG.adviento?.anio === anio ? PUERTAS : [],
    canjeados = leerCanjeados(),
    canciones = CONFIG.musica?.canciones ?? []
  }: FuentesResumen = {}
): DatosResumen {
  const finDelAnio = new Date(anio, 11, 31, 23, 59, 59);
  const fin = ahora < finDelAnio ? ahora : finDelAnio;
  const inicio = inicioRelacion ? new Date(inicioRelacion) : new Date(anio, 0, 1);
  const esDelAnio = delAnio(anio);
  const yaAbiertas = (fecha: Date) => fecha.getFullYear() === anio && fecha <= fin;

  const delaBoveda = cartas.filter((c) => yaAbiertas(c.fecha)).length;
  const delMes = mensajesMes.filter(
    (m) => !m.borrador && (m.mensaje || m.mensajeSellado) && esDelAnio(m.fecha) && new Date(m.fecha) <= fin
  ).length;
  const conAlgo = puertas.filter((p) => !p.borrador && (p.mensajeSellado || p.valeSellado));

  return {
    anio,
    inicio,
    dias: Math.max(0, diasCalendario(inicio, fin)),
    meses: Math.max(0, mesesEntre(inicio, fin)),
    fotos: lineaTiempo.filter((f) => f.src && esDelAnio(f.mes)).sort((a, b) => a.mes.localeCompare(b.mes)),
    cartas: delaBoveda + delMes,
    puertas: conAlgo.length,
    vales: conAlgo.filter((p) => p.valeSellado).length,
    canjeados: [...canjeados].filter(esDelAnio).length,
    cancion: canciones.find((c) => c.src) ?? null
  };
}

/** Cuántas estrellas tiene el cielo (Firestore). null si no se puede saber (sin conexión, sin nube). */
export async function contarEstrellas(): Promise<number | null> {
  if (!nubeActiva || !NUBE) return null;
  const cieloId = NUBE.cieloId;
  try {
    return await conFirestore(async (db, firestore) => {
      const consulta = await firestore.getCountFromServer(firestore.collection(db, "cielos", cieloId, "estrellas"));
      return consulta.data().count;
    });
  } catch {
    return null;
  }
}
