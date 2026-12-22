import type { Boveda } from "../types/config.ts";

/* -------------------------------------------------------------------------
   LA BÓVEDA
   Cartas que se desbloquean solas en la fecha indicada. Antes de esa fecha
   se ven selladas con una cuenta regresiva; después se pueden abrir y leer.

   Campo opcional "accion":
     { destino: "constelacion", etiqueta: "..." }
   añade un botón dentro de la carta que lleva a esa sección de la página
   (destino = id de la sección: "constelacion", "juego", "cumple"...).

   Texto de la carta: "mensajeSellado" (cifrado, recomendado) o "mensaje"
   (texto normal, se puede leer mirando el código de la página antes de la
   fecha). Para sellar, leer o corregir una carta usa
   herramientas/sellar-carta.html.

   "borrador: true" oculta una carta que todavía no tiene texto.

   La carta de cumpleaños NO se escribe aquí: se agrega sola desde
   "cumpleanos.carta" con la fecha del cumpleaños.
------------------------------------------------------------------------- */
export const boveda: Boveda = {
  cartas: [
    {
      fecha: "2026-03-08T00:00:00",
      icono: "💌",
      titulo: "Para cuando abras esto por primera vez",
      mensajeSellado:
        "v1.rQ2w+ouOXQH/rAEYlKzfrg==.hpjmeSlpDjgNT7tt.1H5Vv4UaayUI37yKM1+QZWJwvD0ehWURRdrWYI3t7FjDL62Yjiq+vQXY4pwKI71hXhQvqlNXWAABMRJkTBmnWJWhZiC7Qz5uMb6CRBAZ7JvhpNzdRH2/qUk+hX+t3UCxhNhQ0paNWzOym8U8aUf7xvrCTO6Wk9qg+LKaV+bn8RcBBzt9/rHnEwGJKZR8jhd/EgXaXpJ9mC3aqEEsFwkvoxTXqfC9r3IeV36UWTreL+T68bib9EeUzyOR6FkBMH9gCuPzBMB0Py5sfawfUQ=="
    },
    {
      fecha: "2026-09-08T00:00:00",
      icono: "💜",
      titulo: "Seis meses contigo",
      mensajeSellado:
        "v1.oD5l7vKoHF95dIwPjgWieA==.7e4o0S8LR7CVgcCZ.LrGwJf1C8mb9d/uttl89BFcj6HqTwU/t2Oqsy8lmAHQkuMNvgV7AHV51IROoWHahGzpqfdJ13MQ+aVH3iHhlrU5tY4hBes8+wVl6xHU9ArRZoLgydeu0zKLKDEoTim9L4AIyb+6BMRe5wNnj25S46/v3mSdPWJgGUhTq0lFqfMBJ+XUr5NzXJO3rKA/mirsW6WrQccJ+sAB7tOzbPInfatCV0Raez/a04+nSk2kNnN7u1ok9X+hMcO7NNCCd1m1WyHd9EFp1CWydnAWx4MJG2EnguS6XULDcQNoSOEHJrDFZt0WiKa9FPqwBiVin9FQrtJ7kCHWDEKuOPzrVpSW1zarpietmj+ONci9WFAD/bCEKkEbVeUi2GLaZE69XgkM6qdt2aB7mmvHjQpSU5kMwgQdDcJHCT5NOJn3PIXyITDOKKZiwcuV8EovD8YWrdaWMXAEcv7BseOg3nnycIF9eMejk3bxMRC7gN7Ccq0wYAsUj0xuPJ0wsRAtYwBI20WtS8kMmWbNpVBE=",
      accion: { destino: "constelacion", etiqueta: "Ir a nuestra constelación ✦" }
    },
    {
      // Se abre a la medianoche de Nochebuena, la hora del abrazo de Navidad (lo eligió Jorge).
      fecha: "2026-12-25T00:00:00",
      icono: "🎄",
      titulo: "Feliz Navidad, mi vida",
      mensajeSellado:
        "v1.uDiXf0d5lxIeLgGaxQkYeA==.FM4VxhG3XJKqvM+D.l9J1Un0N/2h0Ep3CjZayipcuSpr9Dg2g4H99Mg9zE1E01DnKNrTiwekThmY9awcSyTQx/LhdTc75TZXsV7Apxz1tDgeCl+UEK9wsVSst3JdC4eEIOSKRsVL8+FR+HXuPv0KgyEeCQNBxqqOunmf1BbaAP9+p5Qd/SRwq3RzRE9p1tosa8cCV5+2b+iza+38M1jNyKXtrQHoRuY5N36PEcdoUN0vYBWD8yp0HQixEE1rBKHti8KOO4A9/TP9XlvTzivyvif2nAANPEqehCD5D4PW1oG42iv7RF32hQ4uc1I3+1qt1BzyacvOHna1rve6TxA8bwakdGKTdIaSBYbHVwXCvZST3mudw52QszMBIns4MdS39MpzIOiK4iUcaYFSmZm5QZhI1lggxxo1lQ5z2Ra5+YlzgihEC0mHLQv0ER+kvs9OB3e3iZXRz7Zavlt6pz0ptReOTQ/g0sHb0N9Te4MyikV7nocxVJffSlopTq/KQiEdOrUxyIg6bQNI6Id9kWCzstHUDOJXRcKYMTkLRrGLHmqRgXIk3dXYZZzQTORSyE2AcLBv1DQF9oWnmQuOTeprvNl6rypQJUiqMHQMWYyTxOoY/4JSWRNUyywhvugENn372RAfWIHRlOFEYD4lWLLaAK9FwVKR3v1L9oczy8kvY3Xlov3RWH2khmQcftNz0HnzY/Ld+MnVDYwm5gQJVKWGAscXIrBOGtpAhk+U6uweVth1Ugkx3+xfhWii/uI1VNvks7SmCT1K+F9ZicsC16Iyxz10uSr6QZC83t9cA0lStVjk0k/SifeKWgbWliGlBCwqWdhBmbUPj+OMgs1yf/juB90YoMJY2YjLHf541rZFoBtwBDW6hvkWoSgBsEeUgsruIu3gQg2OX8DN8Bc0mJIeWWtOvGn5EMoWFeCXawZ9NzWRrIYtELYfuUePC9K+3OuU75fMUCwIZZyDQEYv1lKWp828Z+RItAqgiY7akD7adVgJBwZ+K4JnVPtT3JOtF7s5lAPY1yYLz7lb94ABN82DjCtt5L/iGoLithbnr+TkPL1ebViULvR1zQi5Ez3MDNHG0K6Ofip07fw0f06tV7Tk4qDO/bSh3mY5ez+3juJ83d97Roq24Obd4Lz2yVAS2SQPTEfCEP+YrUNOMLytS+DwTu8U7r9qJnyJhQ8AfkHYdA75GTOAhaAeL8q4oe7igx/tgZ2AmKpBH3I+GPSDGJvttxXbdnXzgi4y0c52lRf5Ql1xDjdLNNQqIBZcpVqfwiMU="
    }
  ]
};
