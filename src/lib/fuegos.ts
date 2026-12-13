/*
  FUEGOS ARTIFICIALES (Año Nuevo)
  -------------------------------
  Como el confeti: un <canvas> propio encima de todo y sin bloquear los
  clics. Cohetes que suben desde abajo y estallan en chispas de los colores
  del sitio durante unos segundos. Con "reducir movimiento" activado en el
  dispositivo no hace nada. Se carga aparte (import()), solo cuando hace falta.

    lanzarFuegos(duracionMs)   cohetes durante ese tiempo (por defecto, 9 s)
*/
import { leerTokens } from "./tokens.ts";

// Los colores de los tokens; si falta uno, el del café.
const COLORES_POR_DEFECTO = {
  gold: "#f1dcae",
  rose: "#e6b07e",
  lilac: "#d6a198",
  mint: "#bcd19c",
  text: "#fbf2e6"
};
const GRAVEDAD = 160;
// Los cohetes frenan más: así llegan arriba en poco más de un segundo.
const GRAVEDAD_COHETE = 620;
const ROCE = 0.986;

interface Chispa {
  x: number;
  y: number;
  /** Dónde estaba en el cuadro anterior: de ahí a aquí se dibuja su estela. */
  px: number;
  py: number;
  vx: number;
  vy: number;
  color: string;
  grosor: number;
  edad: number;
  vida: number;
  /** Un cohete sube hasta "estalla" (una altura) y ahí se vuelve chispas. */
  cohete: boolean;
  estalla: number;
}

let colores: string[] = [];
let lienzo: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let ancho = 0;
let alto = 0;
let chispas: Chispa[] = [];
let cuadro = 0;
let ultimo = 0;
let programados: ReturnType<typeof setTimeout>[] = [];

const reducirMovimiento = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const azar = (min: number, max: number) => min + Math.random() * (max - min);
const unColor = () => colores[Math.floor(Math.random() * colores.length)];

function ajustarTamano() {
  if (!lienzo || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ancho = window.innerWidth;
  alto = window.innerHeight;
  lienzo.width = Math.round(ancho * dpr);
  lienzo.height = Math.round(alto * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function asegurarLienzo(): CanvasRenderingContext2D | null {
  if (ctx) return ctx;
  colores = Object.values(leerTokens(COLORES_POR_DEFECTO));
  lienzo = document.createElement("canvas");
  lienzo.setAttribute("aria-hidden", "true");
  Object.assign(lienzo.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "95"
  });
  document.body.appendChild(lienzo);
  ctx = lienzo.getContext("2d");
  ajustarTamano();
  window.addEventListener("resize", ajustarTamano);
  return ctx;
}

function cohete(): Chispa {
  const x = ancho * azar(0.15, 0.85);
  const estalla = alto * azar(0.14, 0.42);
  // La velocidad justa para llegar a su altura (con la gravedad).
  const vy = -Math.sqrt(2 * GRAVEDAD_COHETE * (alto - estalla));
  return {
    x,
    y: alto,
    px: x,
    py: alto,
    vx: azar(-25, 25),
    vy,
    color: unColor(),
    grosor: 2.2,
    edad: 0,
    vida: 4,
    cohete: true,
    estalla
  };
}

function estallar(origen: Chispa) {
  const cantidad = Math.round(azar(60, 90));
  const fuerza = azar(150, 260);
  const segundo = Math.random() < 0.5 ? unColor() : origen.color;
  for (let i = 0; i < cantidad; i += 1) {
    const angulo = (i / cantidad) * Math.PI * 2 + azar(-0.05, 0.05);
    const velocidad = fuerza * azar(0.55, 1);
    chispas.push({
      x: origen.x,
      y: origen.y,
      px: origen.x,
      py: origen.y,
      vx: Math.cos(angulo) * velocidad,
      vy: Math.sin(angulo) * velocidad,
      color: i % 3 === 0 ? segundo : origen.color,
      grosor: azar(1.4, 2.4),
      edad: 0,
      vida: azar(1.1, 1.9),
      cohete: false,
      estalla: 0
    });
  }
}

function dibujar(tiempo: number) {
  if (!ctx) return;
  const c = ctx;
  const dt = Math.min(0.033, (tiempo - ultimo) / 1000 || 0.016);
  ultimo = tiempo;
  c.clearRect(0, 0, ancho, alto);
  c.globalCompositeOperation = "lighter";
  c.lineCap = "round";

  const siguen: Chispa[] = [];
  const estallan: Chispa[] = [];
  for (const p of chispas) {
    p.edad += dt;
    p.px = p.x;
    p.py = p.y;
    if (p.cohete) {
      p.vy += GRAVEDAD_COHETE * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y <= p.estalla || p.vy >= 0) {
        estallan.push(p);
        continue;
      }
    } else {
      p.vx *= ROCE;
      p.vy = p.vy * ROCE + GRAVEDAD * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.edad > p.vida) continue;
    }
    const brillo = p.cohete ? 1 : Math.max(0, 1 - p.edad / p.vida);
    c.globalAlpha = brillo;
    c.strokeStyle = p.color;
    c.lineWidth = p.grosor;
    c.beginPath();
    // La estela: un poco más larga que lo que avanzó en este cuadro.
    c.moveTo(p.px - (p.x - p.px) * 1.5, p.py - (p.y - p.py) * 1.5);
    c.lineTo(p.x, p.y);
    c.stroke();
    siguen.push(p);
  }
  // Los cohetes que llegaron arriba se vuelven chispas (se dibujan desde el cuadro siguiente).
  chispas = siguen;
  for (const p of estallan) estallar(p);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";

  if (chispas.length || programados.length) {
    cuadro = requestAnimationFrame(dibujar);
  } else {
    cuadro = 0;
    c.clearRect(0, 0, ancho, alto);
  }
}

function arrancar() {
  if (!cuadro) {
    ultimo = performance.now();
    cuadro = requestAnimationFrame(dibujar);
  }
}

/** Cohetes durante "duracionMs" (por defecto, 9 s). Si ya había fuegos, se suman. */
export function lanzarFuegos(duracionMs = 9000): void {
  if (reducirMovimiento() || !asegurarLienzo()) return;
  let espera = 0;
  while (espera < duracionMs) {
    // Al principio, varios juntos; después, uno cada tanto.
    const tanda = espera === 0 ? 3 : 1;
    const t = setTimeout(() => {
      programados = programados.filter((otro) => otro !== t);
      for (let i = 0; i < tanda; i += 1) chispas.push(cohete());
      arrancar();
    }, espera);
    programados.push(t);
    espera += azar(280, 700);
  }
  arrancar();
}
