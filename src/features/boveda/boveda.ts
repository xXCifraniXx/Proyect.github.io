import type { CartaConEdad } from "../../lib/cartas.ts";
import { CONFIG } from "../../lib/contenido.ts";
import { cartaDeCumple } from "../../lib/cumple.ts";
import type { Carta } from "../../types/config.ts";
import { mensajeMesVigente, tituloDelMes } from "../mensaje-mes/index.ts";

/** Carta de La Bóveda lista para mostrar, con su fecha ya convertida. */
export interface CartaBoveda {
  /** Para la key de React: "cumple", la fecha o "mes-" y la fecha (un mensaje del mes). */
  id: string;
  carta: CartaConEdad;
  fecha: Date;
}

/** El matasellos del sobre: "8 MAR" y "2026" (el mes, en tres letras). */
export function matasellos(fecha: Date): { diaMes: string; anio: string } {
  const mes = new Intl.DateTimeFormat("es", { month: "short" }).format(fecha).replace(".", "").slice(0, 3);
  return { diaMes: `${fecha.getDate()} ${mes.toUpperCase()}`, anio: String(fecha.getFullYear()) };
}

/**
 * Un recuerdo de La Bóveda: algo que ya pasó y se puede volver a ver en su
 * página (el cumpleaños en sus días de después, el adviento cuando terminó).
 * Lo arma App, que sabe en qué fecha estamos.
 */
export interface Recuerdo {
  id: string;
  icono: string;
  titulo: string;
  detalle: string;
  /** Ruta de su página (no está en el menú). */
  ruta: string;
}

/** Lo que necesita la ventana para mostrar una carta abierta. */
export interface CartaAbierta extends CartaBoveda {
  /** Texto ya descifrado (si se tiene); si no, la ventana lo descifra. */
  texto?: string;
  /** Sin el botón "ir a…" (p. ej. al abrirla desde el pastel). */
  sinAccion?: boolean;
}

/*
  Cartas de config.boveda más la de cumpleaños (que trae su propia fecha),
  ordenadas por fecha. Las marcadas como borrador no se muestran.
  Se arma una vez al cargar la página: así cada carta es siempre el mismo
  objeto y no se vuelve a descifrar en cada render.
*/
function armarCartas(): CartaBoveda[] {
  const delConfig = (CONFIG.boveda?.cartas ?? [])
    .filter((carta) => !carta.borrador && carta.fecha)
    .map((carta): CartaBoveda => ({ id: carta.fecha, carta, fecha: new Date(carta.fecha) }));
  const cumple = cartaDeCumple();
  const todas = cumple ? [...delConfig, { id: "cumple", carta: cumple, fecha: new Date(cumple.fecha) }] : delConfig;
  return todas.filter((c) => !Number.isNaN(c.fecha.getTime())).sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
}

export const CARTAS_BOVEDA = armarCartas();

const porFecha = (a: CartaBoveda, b: CartaBoveda) => a.fecha.getTime() - b.fecha.getTime();

/**
 * Los mensajes del mes (config.mensajesMes) como cartas de La Bóveda, con su
 * título de la portada ("Ocho meses"). Se arman una vez, como las otras.
 */
export function cartasDeMeses(lista: readonly Carta[] = CONFIG.mensajesMes ?? []): CartaBoveda[] {
  return lista
    .filter((mensaje) => !mensaje.borrador && mensaje.fecha && (mensaje.mensaje || mensaje.mensajeSellado))
    .map((mensaje): CartaBoveda => {
      const fecha = new Date(mensaje.fecha);
      return { id: `mes-${mensaje.fecha}`, carta: { ...mensaje, titulo: tituloDelMes(mensaje.titulo, fecha) }, fecha };
    })
    .filter((c) => !Number.isNaN(c.fecha.getTime()));
}

const CARTAS_DE_MESES = cartasDeMeses();

/*
  Las cartas de La Bóveda de hoy: las de siempre y, además, los mensajes del
  mes que ya dejaron la portada (pasó su mes o llegó el siguiente), para que
  se puedan volver a leer. El de este mes no se repite: sigue en la portada.
  Cada carta es siempre el mismo objeto; solo cambia cuáles se muestran.
*/
export function cartasDeLaBoveda(
  ahora: Date,
  cartas: readonly CartaBoveda[] = CARTAS_BOVEDA,
  meses: readonly CartaBoveda[] = CARTAS_DE_MESES,
  lista: Carta[] = CONFIG.mensajesMes ?? []
): CartaBoveda[] {
  const vigente = mensajeMesVigente(lista, ahora);
  const pasados = meses.filter((mes) => mes.fecha <= ahora && mes.carta.fecha !== vigente?.fecha);
  return pasados.length === 0 ? [...cartas] : [...cartas, ...pasados].sort(porFecha);
}

/** La carta de cumpleaños de este año, si está en La Bóveda. */
export const CARTA_CUMPLE = CARTAS_BOVEDA.find((c) => c.id === "cumple") ?? null;
