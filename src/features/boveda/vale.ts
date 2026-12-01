import { useEffect, useState } from "react";
import { abrirSello } from "../../lib/sello.ts";
import type { Carta } from "../../types/config.ts";

/*
  VALE DE UNA PUERTA DEL ADVIENTO
  Una puerta puede traer un vale (un cupón) además de su mensaje, o en lugar
  de él. Va sellado como las cartas, en "valeSellado": es el JSON
  {"por": "…", "detalle": "…", "cuando": "…"}. Los vales no caducan, así que
  no tienen fecha de vencimiento.
*/
export interface Vale {
  /** "Vale por…": lo que regala. */
  por: string;
  /** Qué incluye o cómo se pide. */
  detalle?: string;
  /** Cuándo se usa ("Cuando bajes"). Si falta, la ventana dice "Cuando quieras". */
  cuando?: string;
}

/** El vale que trae el texto de un sello, o null si no tiene la forma de un vale. */
export function leerVale(texto: string): Vale | null {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return null;
  }
  if (typeof datos !== "object" || datos === null) return null;
  const { por, detalle, cuando } = datos as Record<string, unknown>;
  if (typeof por !== "string" || !por.trim()) return null;
  const opcional = (valor: unknown) => (typeof valor === "string" && valor.trim() ? valor.trim() : undefined);
  return { por: por.trim(), detalle: opcional(detalle), cuando: opcional(cuando) };
}

/** Abre el vale de una carta. null si no trae vale; "error" si el sello no se puede abrir. */
export async function valeDeCarta(carta: Carta): Promise<Vale | "error" | null> {
  if (!carta.valeSellado) return null;
  try {
    return leerVale(await abrirSello(carta.valeSellado)) ?? "error";
  } catch {
    return "error";
  }
}

/**
 * Descifra el vale de una carta cuando la ventana lo muestra. Devuelve
 * undefined mientras se abre el sello; null si la carta no trae vale.
 */
export function useValeCarta(carta: Carta | null): Vale | "error" | null | undefined {
  // Como useTextoCarta: se guarda de qué carta es, para no mostrar ni un
  // instante el vale de la carta anterior.
  const [resultado, setResultado] = useState<{ carta: Carta; vale: Vale | "error" | null } | null>(null);

  useEffect(() => {
    if (!carta?.valeSellado) return undefined;
    let vigente = true;
    void valeDeCarta(carta).then((vale) => {
      if (vigente) setResultado({ carta, vale });
    });
    return () => {
      vigente = false;
    };
  }, [carta]);

  if (!carta?.valeSellado) return null;
  return resultado?.carta === carta ? resultado.vale : undefined;
}

/** El número del vale, como en un talonario: el día del mes con tres cifras ("004"). */
export const folioDeVale = (fecha: Date): string => String(fecha.getDate()).padStart(3, "0");

// Los vales ya canjeados en este celular, por la fecha de su puerta ("2026-12-04").
const CLAVE_CANJEADOS = "vales-canjeados";

/** Los vales canjeados en este celular (si no se puede leer, ninguno). */
export function leerCanjeados(): Set<string> {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE_CANJEADOS) ?? "[]");
    return new Set(Array.isArray(guardado) ? guardado.filter((dia): dia is string => typeof dia === "string") : []);
  } catch {
    return new Set();
  }
}

/** Guarda qué vales se canjearon. Si el navegador no deja guardar, solo se pierde ese recuerdo. */
export function guardarCanjeados(canjeados: ReadonlySet<string>): void {
  try {
    localStorage.setItem(CLAVE_CANJEADOS, JSON.stringify([...canjeados].sort()));
  } catch {
    // Modo privado o sin espacio: el sello de "Canjeado" se ve igual mientras la ventana siga abierta.
  }
}
