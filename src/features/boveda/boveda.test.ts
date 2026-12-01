import { describe, expect, it } from "vitest";
import type { Carta } from "../../types/config.ts";
import { cartasDeLaBoveda, cartasDeMeses, matasellos, type CartaBoveda } from "./boveda.ts";

describe("cartasDeLaBoveda (con los mensajes del mes que ya pasaron)", () => {
  const mes = (fecha: string, extra: Partial<Carta> = {}): Carta => ({ fecha, mensajeSellado: "v1.a.b.c", ...extra });
  const MESES = [
    mes("2026-10-08T00:00:00"),
    mes("2026-11-08T00:00:00"),
    mes("2026-12-08T00:00:00", { borrador: true })
  ];
  const CARTA: CartaBoveda = {
    id: "2026-11-20T00:00:00",
    carta: { fecha: "2026-11-20T00:00:00" },
    fecha: new Date(2026, 10, 20)
  };
  const ids = (ahora: Date) => cartasDeLaBoveda(ahora, [CARTA], cartasDeMeses(MESES), MESES).map((c) => c.id);

  it("el mensaje de este mes sigue en la portada; los de antes, en La Bóveda y en orden", () => {
    expect(ids(new Date(2026, 10, 30))).toEqual(["mes-2026-10-08T00:00:00", "2026-11-20T00:00:00"]);
  });

  it("cuando pasa su mes, también queda en La Bóveda (y los borradores nunca)", () => {
    expect(ids(new Date(2026, 11, 8))).toEqual([
      "mes-2026-10-08T00:00:00",
      "mes-2026-11-08T00:00:00",
      "2026-11-20T00:00:00"
    ]);
  });

  it("antes del primer mensaje, solo las cartas de siempre", () => {
    expect(ids(new Date(2026, 9, 1))).toEqual(["2026-11-20T00:00:00"]);
  });

  it("lleva el título de la portada si no tiene uno propio", () => {
    const [octubre] = cartasDeMeses([mes("2026-10-08T00:00:00")]);
    expect(octubre.carta.titulo).toBe("Siete meses");
    expect(cartasDeMeses([mes("2026-10-08T00:00:00", { titulo: "Otro" })])[0].carta.titulo).toBe("Otro");
  });
});

describe("matasellos (el sello con la fecha en el sobre)", () => {
  it("da el día y el mes en tres letras, y el año aparte", () => {
    expect(matasellos(new Date(2026, 2, 8))).toEqual({ diaMes: "8 MAR", anio: "2026" });
    expect(matasellos(new Date(2026, 9, 11))).toEqual({ diaMes: "11 OCT", anio: "2026" });
  });

  it("septiembre queda en tres letras aunque el navegador lo abrevie distinto", () => {
    expect(matasellos(new Date(2026, 8, 8)).diaMes).toBe("8 SEP");
  });
});
