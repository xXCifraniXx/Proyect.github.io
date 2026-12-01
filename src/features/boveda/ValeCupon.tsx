import { clsx } from "clsx";
import { useState } from "react";
import { TEXTOS } from "../../lib/contenido.ts";
import { claveDia } from "../../lib/fechas.ts";
import { rellenar } from "../../lib/rellenar.ts";
import type { Carta } from "../../types/config.ts";
import { folioDeVale, guardarCanjeados, leerCanjeados, useValeCarta } from "./vale.ts";

interface ValeCuponProps {
  /** La carta (puerta del adviento) que trae el vale en valeSellado. */
  carta: Carta;
  /** El día en que se abrió: va en el talón y marca el vale como canjeado. */
  fecha: Date;
}

const MES_CORTO = new Intl.DateTimeFormat("es", { month: "short" });

/*
  EL VALE DE UNA PUERTA (dentro de la ventana de carta)
  Un ticket de papel con talón y perforación: en el talón, el ícono y el día;
  en el cuerpo, "Vale por…", el detalle y cuándo se usa. No caduca.
  "Canjear" le pone el sello de "Canjeado" y lo recuerda en este celular;
  "Deshacer" se lo quita, por si se tocó sin querer.
*/
export default function ValeCupon({ carta, fecha }: ValeCuponProps) {
  const vale = useValeCarta(carta);
  const clave = claveDia(fecha);
  const [canjeado, setCanjeado] = useState(() => leerCanjeados().has(clave));

  // Mientras se abre el sello no se muestra nada (es un instante).
  if (vale === null || vale === undefined) return null;
  if (vale === "error") return <p>{TEXTOS.valeError}</p>;

  const alternar = () => {
    const canjeados = leerCanjeados();
    if (canjeado) canjeados.delete(clave);
    else canjeados.add(clave);
    guardarCanjeados(canjeados);
    setCanjeado(!canjeado);
  };

  return (
    <div className="vale-bloque">
      <div className="vale-sombra">
        <article
          className={clsx("vale", canjeado && "is-canjeado")}
          aria-label={rellenar(TEXTOS.ariaVale, { por: vale.por })}
        >
          <div className="vale-talon" aria-hidden="true">
            <span className="vale-talon-icono">{carta.icono || TEXTOS.cartaIcono}</span>
            <span className="vale-talon-dia">{fecha.getDate()}</span>
            <span className="vale-talon-mes">{MES_CORTO.format(fecha).replace(".", "")}</span>
          </div>
          <div className="vale-cuerpo">
            <div className="vale-cabeza">
              <span className="vale-eyebrow">{TEXTOS.valeEyebrow}</span>
              <span className="vale-sin-fin">{TEXTOS.valeNoCaduca}</span>
            </div>
            <h4 className="vale-titulo">{vale.por}</h4>
            {vale.detalle && <p className="vale-detalle">{vale.detalle}</p>}
            <div className="vale-pie">
              <span>
                <b>{TEXTOS.valeCuando}</b>
                {vale.cuando ?? TEXTOS.valeCuandoQuieras}
              </span>
              <span className="vale-folio">
                <b>{TEXTOS.valeFolio}</b>
                {folioDeVale(fecha)}
              </span>
            </div>
          </div>
          {/* El sello se anuncia al aparecer; vacío, no se ve. */}
          <span className="vale-sello" aria-live="polite">
            {canjeado ? TEXTOS.valeCanjeado : ""}
          </span>
        </article>
      </div>
      <button className={clsx("btn", canjeado ? "btn-ghost" : "btn-primary")} type="button" onClick={alternar}>
        {canjeado ? TEXTOS.valeDeshacer : TEXTOS.valeCanjear}
      </button>
    </div>
  );
}
