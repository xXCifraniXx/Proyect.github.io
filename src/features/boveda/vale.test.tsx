import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { sellar } from "../../lib/sello.ts";
import { folioDeVale, leerCanjeados, leerVale, valeDeCarta } from "./vale.ts";
import ValeCupon from "./ValeCupon.tsx";

// React necesita saber que está corriendo dentro de pruebas para usar act().
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("leerVale", () => {
  it("lee el vale del sello y limpia los espacios", () => {
    expect(leerVale('{"por": " Un snack ", "detalle": "Fruta", "cuando": ""}')).toEqual({
      por: "Un snack",
      detalle: "Fruta",
      cuando: undefined
    });
  });

  it("sin «por», o si no es un vale, no hay vale", () => {
    expect(leerVale('{"detalle": "Fruta"}')).toBeNull();
    expect(leerVale('{"por": "   "}')).toBeNull();
    expect(leerVale("Querida Anthu")).toBeNull();
    expect(leerVale("[]")).toBeNull();
  });
});

describe("valeDeCarta", () => {
  it("abre el vale sellado; sin vale, null; con un sello roto, error", async () => {
    const valeSellado = await sellar(JSON.stringify({ por: "Una película" }));
    expect(await valeDeCarta({ fecha: "2026-12-06T00:00:00", valeSellado })).toEqual({ por: "Una película" });
    expect(await valeDeCarta({ fecha: "2026-12-06T00:00:00" })).toBeNull();
    expect(await valeDeCarta({ fecha: "2026-12-06T00:00:00", valeSellado: "v1.roto" })).toBe("error");
  });

  it("el número del vale es el día con tres cifras", () => {
    expect(folioDeVale(new Date(2026, 11, 4))).toBe("004");
    expect(folioDeVale(new Date(2026, 11, 24))).toBe("024");
  });
});

describe("ValeCupon", () => {
  let caja: HTMLDivElement;
  let raiz: Root;

  beforeEach(() => localStorage.clear());
  afterEach(() => act(() => raiz.unmount()));

  // Espera a que se abra el sello (es asíncrono) y React dibuje el vale.
  const esperarVale = async () => {
    for (let i = 0; i < 50 && !caja.querySelector(".vale"); i++) {
      await act(() => new Promise((listo) => setTimeout(listo, 20)));
    }
  };

  it("muestra el ticket sin vencimiento, y Canjear le pone el sello y lo recuerda", async () => {
    const valeSellado = await sellar(JSON.stringify({ por: "Un snack hecho por mí", detalle: "Fruta con yogurt" }));
    caja = document.createElement("div");
    raiz = createRoot(caja);
    act(() =>
      raiz.render(
        <ValeCupon carta={{ fecha: "2026-12-04T00:00:00", icono: "🍓", valeSellado }} fecha={new Date(2026, 11, 4)} />
      )
    );
    await esperarVale();

    const vale = caja.querySelector(".vale") as HTMLElement;
    expect(vale.getAttribute("aria-label")).toBe("Vale por Un snack hecho por mí");
    expect(vale.textContent).toContain("Fruta con yogurt");
    expect(vale.textContent).toContain("No caduca");
    expect(vale.textContent).toContain("Cuando quieras");
    expect(vale.textContent).toContain("004");
    expect(caja.querySelector(".vale-sello")?.textContent).toBe("");

    const boton = () => caja.querySelector("button") as HTMLButtonElement;
    expect(boton().textContent).toBe("Canjear");
    act(() => boton().click());
    expect(caja.querySelector(".vale-sello")?.textContent).toBe("Canjeado");
    expect(leerCanjeados().has("2026-12-04")).toBe(true);

    // Deshacer, por si se tocó sin querer.
    expect(boton().textContent).toBe("Deshacer");
    act(() => boton().click());
    expect(caja.querySelector(".vale-sello")?.textContent).toBe("");
    expect(leerCanjeados().has("2026-12-04")).toBe(false);
  });
});
