import { clsx } from "clsx";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Seccion } from "../../components/ui/index.ts";
import { useDia } from "../../hooks/useAhora.ts";
import { CONFIG, NOMBRES, TEXTOS } from "../../lib/contenido.ts";
import { RELOJ_CUMPLE } from "../../lib/cumple.ts";
import { diaMesYAnio, nombreMesCorto } from "../../lib/fechas.ts";
import { rellenar } from "../../lib/rellenar.ts";
import { useMusica } from "../musica/index.ts";
import { contarEstrellas, datosResumen } from "./resumen.ts";

// Sin año en config/resumen.ts, el del celular.
const ANIO = CONFIG.resumen?.anio ?? new Date().getFullYear();

interface Diapositiva {
  id: string;
  contenido: ReactNode;
}

/*
  NUESTRO 2026 (página /resumen)
  Una historia que se pasa tocando, como las de Instagram: a la derecha
  sigue, a la izquierda vuelve (y con los botones de abajo, también con
  teclado). Arriba, una rayita por página. Los números salen del contenido
  del sitio (resumen.ts); las estrellas se cuentan al abrirla. Una página
  sin datos (sin fotos, sin adviento, sin canción) no se muestra.
*/
export default function Resumen() {
  const dia = useDia(RELOJ_CUMPLE);
  const datos = useMemo(() => datosResumen(ANIO, dia), [dia]);
  const musica = useMusica();
  const [estrellas, setEstrellas] = useState<number | null>(null);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    let vigente = true;
    void contarEstrellas().then((total) => {
      if (vigente) setEstrellas(total);
    });
    return () => {
      vigente = false;
    };
  }, []);

  const valores = { anio: datos.anio };
  const diapositivas: Diapositiva[] = [
    {
      id: "portada",
      contenido: (
        <>
          <span className="eyebrow small">{TEXTOS.resumenEyebrow}</span>
          <p className="resumen-grande" aria-hidden="true">
            {datos.anio}
          </p>
          <h2 className="resumen-titulo">{rellenar(TEXTOS.resumenPortadaTitulo, valores)}</h2>
          <p className="resumen-texto">{TEXTOS.resumenPortadaTexto}</p>
        </>
      )
    },
    {
      id: "dias",
      contenido: (
        <>
          <p className="resumen-grande">{datos.dias}</p>
          <h2 className="resumen-titulo">{TEXTOS.resumenDiasTitulo}</h2>
          <p className="resumen-texto">
            {rellenar(TEXTOS.resumenDiasTexto, { fecha: diaMesYAnio(datos.inicio), meses: datos.meses })}
          </p>
        </>
      )
    }
  ];

  if (datos.fotos.length > 0) {
    diapositivas.push({
      id: "fotos",
      contenido: (
        <>
          <h2 className="resumen-titulo">{TEXTOS.resumenFotosTitulo}</h2>
          {/* Con 10 o más meses, en filas de 4 (con 3, la última quedaría casi vacía). */}
          <ul className={clsx("resumen-fotos", datos.fotos.length > 9 && "is-muchas")}>
            {datos.fotos.map((foto) => (
              <li key={foto.mes}>
                <img src={foto.src} alt={foto.titulo || nombreMesCorto(foto.mes)} loading="lazy" decoding="async" />
                <span aria-hidden="true">{nombreMesCorto(foto.mes)}</span>
              </li>
            ))}
          </ul>
          <p className="resumen-texto">{rellenar(TEXTOS.resumenFotosTexto, { n: datos.fotos.length })}</p>
        </>
      )
    });
  }

  diapositivas.push({
    id: "cartas",
    contenido: (
      <>
        <h2 className="resumen-titulo">{TEXTOS.resumenCartasTitulo}</h2>
        <ul className="resumen-numeros">
          <li>
            <strong>{datos.cartas}</strong>
            <span>{TEXTOS.resumenCartas}</span>
          </li>
          {datos.puertas > 0 && (
            <li>
              <strong>{datos.puertas}</strong>
              <span>{TEXTOS.resumenPuertas}</span>
            </li>
          )}
          {datos.vales > 0 && (
            <li>
              <strong>{datos.vales}</strong>
              <span>{TEXTOS.resumenVales}</span>
            </li>
          )}
        </ul>
        {datos.vales > 0 && (
          <p className="resumen-texto">
            {datos.canjeados > 0
              ? rellenar(TEXTOS.resumenCanjeados, { n: datos.canjeados, total: datos.vales })
              : TEXTOS.resumenSinCanjear}
          </p>
        )}
      </>
    )
  });

  diapositivas.push({
    id: "estrellas",
    contenido:
      estrellas !== null && estrellas > 0 ? (
        <>
          <p className="resumen-grande">{estrellas}</p>
          <h2 className="resumen-titulo">{TEXTOS.resumenEstrellasTitulo}</h2>
          <p className="resumen-texto">{TEXTOS.resumenEstrellasTexto}</p>
        </>
      ) : (
        <>
          <p className="resumen-grande" aria-hidden="true">
            ✦
          </p>
          <h2 className="resumen-titulo">{TEXTOS.resumenEstrellasSinDato}</h2>
        </>
      )
  });

  if (datos.cancion) {
    diapositivas.push({
      id: "cancion",
      contenido: (
        <>
          <span className="eyebrow small">{TEXTOS.resumenCancionTitulo}</span>
          <h2 className="resumen-titulo">{datos.cancion.titulo}</h2>
          {datos.cancion.artista && <p className="resumen-texto">{datos.cancion.artista}</p>}
          {musica.disponible && (
            <button className="btn btn-primary resumen-encima" type="button" onClick={musica.alternar}>
              {musica.sonando ? TEXTOS.resumenCancionPausar : TEXTOS.resumenCancionTocar}
            </button>
          )}
        </>
      )
    });
  }

  diapositivas.push({
    id: "cierre",
    contenido: (
      <>
        <p className="resumen-grande" aria-hidden="true">
          {datos.anio + 1}
        </p>
        <h2 className="resumen-titulo">{TEXTOS.resumenCierreTitulo}</h2>
        <p className="resumen-texto">{TEXTOS.resumenCierreTexto}</p>
        <p className="resumen-firma">{TEXTOS.mesFirma || NOMBRES.autor}</p>
        <button className="btn btn-ghost resumen-encima" type="button" onClick={() => setIndice(0)}>
          {TEXTOS.resumenOtraVez}
        </button>
      </>
    )
  });

  const total = diapositivas.length;
  const actual = diapositivas[Math.min(indice, total - 1)];
  const ir = (paso: number) => setIndice((i) => Math.min(Math.max(i + paso, 0), total - 1));

  return (
    <Seccion id="resumen" className="resumen-section">
      <div className="resumen-historia" role="group" aria-label={rellenar(TEXTOS.ariaResumen, valores)}>
        <div className="resumen-progreso" aria-hidden="true">
          {diapositivas.map((d, i) => (
            <span key={d.id} className={clsx(i <= indice && "is-hecho")} />
          ))}
        </div>
        {/* key: cada página entra con su animación. aria-live: el lector de pantalla la lee al cambiar. */}
        <div key={actual.id} className="resumen-diapositiva" aria-live="polite">
          {actual.contenido}
        </div>
        {/* Tocar a la izquierda vuelve, como en una historia; con teclado, el botón "Anterior" de abajo. */}
        {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div className="resumen-zona resumen-zona-atras" onClick={() => ir(-1)} />
        {/* Tocar a la derecha sigue; con teclado, el botón "Siguiente" de abajo. */}
        {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div className="resumen-zona resumen-zona-adelante" onClick={() => ir(1)} />
      </div>
      <div className="resumen-controles">
        <button className="btn btn-ghost" type="button" onClick={() => ir(-1)} disabled={indice === 0}>
          {TEXTOS.resumenAnterior}
        </button>
        <span className="resumen-paso">{rellenar(TEXTOS.resumenPaso, { n: indice + 1, total })}</span>
        <button className="btn btn-ghost" type="button" onClick={() => ir(1)} disabled={indice >= total - 1}>
          {TEXTOS.resumenSiguiente}
        </button>
      </div>
    </Seccion>
  );
}
