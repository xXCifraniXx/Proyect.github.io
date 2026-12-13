import { describe, expect, it } from "vitest";
import { momentoAnioNuevo } from "./anioNuevo.ts";

describe("momentoAnioNuevo", () => {
  const sinVista = { activo: true, vista: null };

  it("el 31 de diciembre es la cuenta regresiva al año que empieza", () => {
    expect(momentoAnioNuevo(new Date(2026, 11, 31, 8, 0), sinVista)).toEqual({
      estado: "cuenta",
      anio: 2027,
      objetivo: new Date(2027, 0, 1)
    });
  });

  it("el 1 de enero es «¡Feliz año!», todo el día", () => {
    expect(momentoAnioNuevo(new Date(2027, 0, 1, 0, 0), sinVista)?.estado).toBe("feliz");
    expect(momentoAnioNuevo(new Date(2027, 0, 1, 23, 59), sinVista)?.anio).toBe(2027);
  });

  it("los demás días no hay nada, y apagado tampoco", () => {
    expect(momentoAnioNuevo(new Date(2026, 11, 30, 23, 59), sinVista)).toBeNull();
    expect(momentoAnioNuevo(new Date(2027, 0, 2), sinVista)).toBeNull();
    expect(momentoAnioNuevo(new Date(2026, 11, 31), { activo: false, vista: null })).toBeNull();
  });

  it("la vista previa cuenta 15 segundos desde que se abre la página", () => {
    const arranque = new Date(2026, 11, 12, 10, 0, 0).getTime();
    const cuenta = momentoAnioNuevo(new Date(arranque + 5000), { activo: true, vista: "cuenta", arranque });
    expect(cuenta).toEqual({ estado: "cuenta", anio: 2027, objetivo: new Date(arranque + 15000) });
    expect(momentoAnioNuevo(new Date(arranque + 15000), { activo: true, vista: "cuenta", arranque })?.estado).toBe(
      "feliz"
    );
    expect(momentoAnioNuevo(new Date(arranque), { activo: true, vista: "feliz", arranque })?.estado).toBe("feliz");
  });
});
