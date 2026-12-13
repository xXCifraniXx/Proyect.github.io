import { describe, expect, it } from "vitest";
import { estadoResumen } from "../../lib/resumen.ts";
import type { PuertaAdviento } from "../../types/config.ts";
import type { CartaBoveda } from "../boveda/index.ts";
import { datosResumen } from "./resumen.ts";

describe("estadoResumen (cuándo existe la página)", () => {
  const config = { anio: 2026, desde: "2026-12-31T00:00:00", hasta: "2027-02-01T00:00:00" };

  it("en el menú desde el 31 de diciembre; después, de recuerdo", () => {
    expect(estadoResumen(new Date(2026, 11, 30), config, false)).toBeNull();
    expect(estadoResumen(new Date(2026, 11, 31), config, false)).toBe("vigente");
    expect(estadoResumen(new Date(2027, 0, 31, 23, 59), config, false)).toBe("vigente");
    expect(estadoResumen(new Date(2027, 1, 1), config, false)).toBe("pasado");
  });

  it("con ?resumen=ver se ve antes de tiempo", () => {
    expect(estadoResumen(new Date(2026, 11, 12), config, true)).toBe("vigente");
  });
});

describe("datosResumen (los números de la historia)", () => {
  const carta = (fecha: Date): CartaBoveda => ({ id: fecha.toISOString(), carta: { fecha: "" }, fecha });
  const puerta = (dia: number, extra: Partial<PuertaAdviento> = {}): PuertaAdviento => ({
    dia,
    mensajeSellado: "v1.a.b.c",
    ...extra
  });
  const fuentes = {
    inicioRelacion: "2026-03-08T00:00:00",
    lineaTiempo: [
      { mes: "2026-04", src: "b.webp" },
      { mes: "2026-03", src: "a.webp" },
      { mes: "2026-05" },
      { mes: "2027-01", src: "c.webp" }
    ],
    cartas: [carta(new Date(2026, 2, 8)), carta(new Date(2026, 11, 25)), carta(new Date(2027, 2, 8))],
    mensajesMes: [
      { fecha: "2026-11-08T00:00:00", mensajeSellado: "v1.a.b.c" },
      { fecha: "2026-12-08T00:00:00", borrador: true }
    ],
    puertas: [
      puerta(1),
      puerta(4, { valeSellado: "v1.d.e.f" }),
      puerta(5, { borrador: true, mensajeSellado: undefined })
    ],
    canjeados: new Set(["2026-12-04", "2025-12-01"]),
    canciones: [{ titulo: "Sin archivo" }, { titulo: "The First Time", src: "a.mp3" }]
  };

  it("al 31 de diciembre: días, meses, fotos en orden, cartas abiertas, puertas, vales y canción", () => {
    const datos = datosResumen(2026, new Date(2026, 11, 31, 22, 0), fuentes);
    expect(datos.dias).toBe(298);
    expect(datos.meses).toBe(9);
    expect(datos.fotos.map((f) => f.mes)).toEqual(["2026-03", "2026-04"]);
    expect(datos.cartas).toBe(3); // 8 de marzo, Navidad y el mensaje de noviembre
    expect(datos.puertas).toBe(2);
    expect(datos.vales).toBe(1);
    expect(datos.canjeados).toBe(1);
    expect(datos.cancion?.titulo).toBe("The First Time");
  });

  it("antes de terminar el año cuenta hasta hoy, y en enero se queda en el 31", () => {
    expect(datosResumen(2026, new Date(2026, 11, 12, 12, 0), fuentes).dias).toBe(279);
    expect(datosResumen(2026, new Date(2026, 11, 12, 12, 0), fuentes).cartas).toBe(2);
    expect(datosResumen(2026, new Date(2027, 0, 15), fuentes).dias).toBe(298);
  });
});
