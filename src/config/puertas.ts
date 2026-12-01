import type { PuertaAdviento } from "../types/config.ts";

/* -------------------------------------------------------------------------
   PUERTAS DEL CALENDARIO DE ADVIENTO (ver adviento.ts)
   Una por día, del 1 al 24 de diciembre. Cada puerta es como una carta de
   La Bóveda:

     {
       dia: 1,
       icono: "⭐",
       titulo: "Un título corto",
       mensajeSellado: "v1.…",                      ← el texto, sellado
       foto: "assets/images/adviento/01.webp",      ← opcional
       accion: { destino: "boveda", etiqueta: "Abrir tu carta de Navidad 🎄" }  ← opcional
     }

   - El texto va SIEMPRE sellado: escríbelo en herramientas/sellar-carta.html,
     pulsa "Sellar" y copia el resultado en "mensajeSellado".
   - La foto (opcional) va en public/assets/images/adviento/, mejor en .webp de
     unos 1080 px. No se cifra: no se ve ni se descarga antes del día, pero el
     archivo está publicado.
   - "borrador: true" = la puerta se ve cerrada y no se abre, aunque haya
     llegado su día. Quítalo cuando tenga su texto sellado.
   - Si falta un día, su puerta se ve como borrador.

   Este archivo se descarga solo al abrir la página del calendario: así los
   24 mensajes sellados no pesan en la primera carga del sitio.
------------------------------------------------------------------------- */
export const puertas: PuertaAdviento[] = [
  {
    dia: 1,
    icono: "⭐",
    titulo: "Bienvenida a tu Calendario Digital!",
    mensajeSellado:
      "v1.OCHHjr2cd42jL59Uwo1krg==.AwrWfB07uJi1D2DZ.KQ+eYm4SobJn2NRAv63MhBubj1k4FyCabKB+NM+0vGGQjrAgS4rhgyrEgLBHcP9p/2ygeEmya5N1FLTrwHrGWW81PcnMTOKVJHs6NaSgqQcjOInB1PXtF4+uLUQ+lR45+V9KVBQNysCjiJXlxuTWunMlFFAO7QztWexgnsDtoU3rL5GqEWfy1LaJDFHf2AtB3l1vLSCzFgJsUQWVJILRl+MQRrUnX4dV3lGLs2z3aTJm91/rybqWxSyjIQ+RK1DGhS9xFIKhpmOlHaNuOg=="
  },
  {
    dia: 2,
    icono: "🎄",
    titulo: "Recuerdo de nuestros domingos en casa",
    mensajeSellado:
      "v1.3Glbp941ZgMlm0x+O65opA==.7XdEdRTdlMK6JpE/.dzacrQYTW9RsLEkxRujfanLaoqWLL6jrD1DJSvj/w7G3hh3qKU4wDNYPt0ooyMWdijjkJsreOLbFWOFoTLNALeFszN5JhphtvAIhM67cyd88U48NDrPIFaWpr/DgIbRYbLhCxLo=",
    foto: "assets/images/adviento/02.webp"
  },
  {
    dia: 3,
    icono: "❄️",
    titulo: "Hoy es tu bajada!",
    mensajeSellado:
      "v1.T+zFZQcmZuNRlIc9fj8t3g==.VWDpJbpg3fMpP3s+.Ta2PnD3A+hH9YcpIIoJABbYduga8793tjBK8WEpF7HE9zSd8pGKWc3MqLffSrQ5ySA2LYfHS0d32m25FhAb1vJVd2z+BQshGFLcH98RBSkbwCLEZHKYGx1DvGByxTg73AcX/6O09/RtglaVDaAzn0oA5ZLb927M+bPxf36sbO79dd7rglaRbm0rHu2AOmNhBK8chXrCN+EmBO3gHdQubH7srSaXhyxNrV1pODxaUO2NyhbYa0vDRTXeNK4mquFFJIUw="
  },
  {
    dia: 4,
    icono: "🍓",
    titulo: "Comida gratis!",
    mensajeSellado:
      "v1.4A23+MdZEKAOJ1pshwj5nw==.y1lbeuZMFdjRmGnr.8Ruu6BbubDrwEKVU9ZK2HC2/NwZkFeNMKppZ97ULjn+m13Gu7BhfsYqBSyVYIQK5ZhJltg==",
    valeSellado:
      "v1.n4722qJI7pKBh7TNlnme6w==.wv77jbrvasmeVFwR.vz9XTAnC71pkKKCQPvE6l0ZPKI6wGruxZYpd7kyekOJWE/IhRKuIu3HTXEHVEw9E8lyS6THT+q+E8107ae486k24LL2gax6zjYvUEKJgKWXTufC3L7QXgErds3rXqDNYsNVl7OeBCg8zRsLPXQCMU6cIgN/FgM/SNO6fy86Kj1Cmc+DWDImkmhg="
  },
  {
    dia: 5,
    icono: "🎮",
    titulo: "Recuerdo nuestro",
    mensajeSellado:
      "v1.0j1bPt/i8VZ/lAEBu/U9uQ==.CY2HhBC4XZgN68XW.KYlUVqvJJvprvaAUmyLJ2v8qbSS0H2IJM3Pytp0cFGxKJiBZFD+TKRTdtd8AHVOjPSkYuE4eRD7QMj4Lwxc7tGViORFRFk27V7yjW4iD+OqUkF6S0W92qTYkX4LWU78xfnHR2TdzURdXgzKH2U86FxBPZnYBSwIHWbU2/+YVb+0s3ixcdrLQBhEXnuKj0951srfr+5WtAfEsNI/EQShCoQ==",
    foto: "assets/images/adviento/05.webp"
  },
  {
    dia: 6,
    icono: "🕯️",
    titulo: "Noche de película",
    valeSellado:
      "v1.Xq9dWUz1HVlc4IPHwA/WIA==.Z/lWj5twZrrhPCG/.ogfFyHFUY3FLW4ZQUuA1fRFVApaFMj4EIYMF75WDdM9cwYmFioSqaky4hlowSRFmY2Cjrx3Kx7E6IoYIivTgjGZkHLnbW2TW9BsqGU3PAW/kb1nG7uC3z14lQoP4v/ht6XCTnH4lIaZG+nhFDaCXulCw536i0BobgJGbP2z+tnhFKkkwb8AwBaumzh2IaAScqvBHGlm2iTkAAQnm1VvWAWhxBg=="
  },
  {
    dia: 7,
    icono: "💌",
    titulo: "Mensaje que me enamoraron",
    mensajeSellado:
      "v1.kduWlVpEsx4m4MSRNA4wJA==.5YpmKwV+XPdnMBc+.wBaKX6H5DdCmaIkbmGXhMoofijq4wuf8FZ/RTcpgOjTm6Ik9nWLGFoCelSyahrVx33dAeujwDg2nyfkRCDdajlvjMhe7dQODD0CX5oxjIceW+YIce+wm7FuUMk//qlA/BXvOooV8CjISDCwEtq2Vs/pjXzkLeV5cillzv3qOC2Kx+ncObuFs6vDS9JrYnObPVWtY9nnfODOXn0yVlvi/76Ml6Lw=",
    foto: "assets/images/adviento/07.webp"
  },
  {
    dia: 8,
    icono: "💜",
    titulo: "¡Nueve meses a tu lado!",
    mensajeSellado:
      "v1.B/rZHb//5Kw7VhAs2f8jQQ==.msTnwYvJRVMMH9lU.Uy5Ys/glF64Ul1wNH5SHLOHKJJZAgDWVXKllYLBVscltb2D9cfVUUFPnpahe6vQP8ZCvfPVBxk4oN+LWNxRQ8W9wJk1jj71JCBe8vTNyFPwvYycKdryIQBLCk8V23N2fGxRb0w0jRWldZU76uTVZ7KWsYBh6KO2YhRa/nfhbJxVazKoU4E4VYJ+RHPdTlObUT6S5uE3NBBFkglgFtOXrdSVO+t4e28jaqFiDjhy8SeGapxScI9fph+Kb9MQjb8WruEURZyAdXb/QO2pNkUGXSH5im5uYKASqB5WbVyUvpvzkqgjjPfJc5XbDlqCJHqCX53uZ9da1wjVh/ytpbfS06O6YGRD7jhaWzR5+W/L+/U/JsDTOHCNSvILneY6k0luqbeb1HkoZ6Cl3LevJtehOatO6R9+X/61ISsxtOWnH+Ch7dqgyxynizAExCHeErgwfycqOxA==",
    valeSellado:
      "v1.QnSPtuoMXaWlxAbzW6gZlA==.BVuXKR7f62JowGEx.fqwEMysyCMVaGz5TaeIgm1+3BJ6s5HPvM+WKvVUYPP6ASIeZbly/bFC2OBOZFCN3NCa7QZPD3T3YlUoc836WEpSswRQIDhG90k+CUjRbecJpBv03K7OmSGovW3wQn/0oMQtbBgD9eXZEV59uzNelfEH054pG3rWpHNIKFC9gFr2VrVjYr0vPH1GYOao6581rqoOr0g==",
    accion: { destino: "mensaje-mes", etiqueta: "¡Abre tu carta!" }
  },
  {
    dia: 9,
    icono: "🛣️",
    titulo: "Pequeño viaje juntos",
    mensajeSellado:
      "v1.vzsHgy+A0uewv1bimzYWwQ==.L9lW0/ck8oebCfE/.NVcPzQpJGgDKiyrU6nrsGO0lD2ZXzJM3YrqsQu4KbFrYz4Fb4fB0KhuNY6wcKh3hKWb/wA5CYVPsXJa9sunuCYtpgFty3sa1NRAViotBc+UThvl+cGZDmYHDIotYRJDU8eJkhUCXqZ8yBAn8Gr44gtHjKrdxJHyyfDtBR8oZePBKvX5Z1UVaw6NVIBOV7yqLZ6MV3/FJpIbdIVlE1sGgGDzrvZVSsKB2NlJrTqKKSLE4+FQng4HSco9wBo2fPF4hns1qkUgiXo5CH7JVpE1WQEc7n9cWDzexF+V5ay6Q4FB3QQRW6jDFcopacKDdLEDroVObHvdpiNdbW/ECyW5gwfRmmHnIJnzIBzKw3tbjYQ=="
  },
  {
    dia: 10,
    icono: "🌙",
    titulo: "Buenos días cariño, estoy llegando 💜!",
    mensajeSellado:
      "v1.mV5Duos0H5RKYY1XQb3NZQ==.ufypQuD2Jxl6AWHG./ceBE8EkroVYBDP3Dx0qWBa/zgs2Ys1kqIEG2pvpQUeOmE4uFgJ6+zXt2goPKR9zgl5s3YaxtoFB4WkAnRDN2/W6bANLcvBhBDbWfed55F+l9ezVA7DtgBokkhkKACMLu7aG7PltXCjr0Isx0SrdzGJgrPLVzpUJHVH1k42OtaR6pPKUb45GT6GbkMx5nZFIl/cmGL+uv7NTqGd26n2mf/Q="
  },
  {
    dia: 11,
    icono: "💡",
    titulo: "Tres cosas que amo de ti",
    mensajeSellado:
      "v1.2r8xSkBqbjM2Y4Cz98Jbag==.1Xc0ktAhcMJPubqk.FGAK272qbmQ0mCAW3L6nVHPuLu93y4xhmKm4bllSZ7U5MBbVvioF2P2+HlncM1Ey5q3ziNCW82rKbZibgKlUr6YW82JSiEAiC5RZeK25ToREI/s7lk7qIt9l/4xRusVi/4WLnJQulpkv8rUc7ORgFzE1Lvonb+6mOyEVCu80Io0hlsuBP75RDkPcD9zU4XgG97gr74B8HR0BYLvR7iyaz2JlYQekqfeo24bnijzBpQZHrkna8z3k6srDe9yZ/OyYpY0+dMkpcVJD9NTKmRLbkA30bsh92nfomOmBl/BE7XG8G7ZUh/pFKPATHfidn0LTu0iZKTEABkPtkdkzWKCqTdyipbvb1VphrfQE/UCsrWhkIK0a0VyubQ5l0ODW/uA+"
  },
  {
    dia: 12,
    icono: "🧣",
    titulo: "Dia de relajación",
    valeSellado:
      "v1.UcpTws0TerwVb54nKTd85w==.l5+/5Srl93YOhj8d.kn8xKApLClZfqFI7D4/69dGkZ8723p9oS6OQSlj5q5nj1zCMhMnGGY75dhfmwMBWD62nXleoaifPgubGiwrSIfSTAkwZa8Klqw3XSVmn36WF05kuKgji7eXdWwrVeTdqTM1ZFxmBKdhZaEqTXIqyQ2jx3UaMJgM08YVsDEA4ToXqedpZivmISgX/rjufBtdR"
  },
  {
    dia: 13,
    icono: "✨",
    titulo: "Un respiro en medio de la rutina",
    mensajeSellado:
      "v1.ScaBZwZL02Tb1mE0s/9Ofw==.Fy421KdCnugvWCB0.wpM0jVkAzDdyo+m4pXMlPETp4eBvoYkwQnL9dC2TDKdARVFE9I+xoD+3HwBoLqJZpQi9ez/+Z0A+TfufBMUFfwlOa+Ax9gV8+hDze3nsjRWwVokww/6J3dxNkS5bnjL9WBZXixMgBe6IeF8VCAW+UgAz2ZPqm4fjvG90iiRNt/90KW9jgUGeCOwS3NG/73eJILHaSmGG"
  },
  {
    dia: 14,
    icono: "💕",
    titulo: "Un día como hoy",
    mensajeSellado:
      "v1.JW5zxhiK1ah5je8RaouhaA==.l0XlO6ws+CoFodDC.d7S52F94Ie/oxqYBsHBO58O3+bdxrTzV1s2lWwB2FWGtuDYM4wloA5kp/MX9LBOCfhd77DImcTjstCiaKwBK5+JLBAZegBqqnpt2ItdYZ2qayE60RWWIxg7auG1XwgGcSgXgfZChIsjCYM8CBhkk470CEalkJF9fm3yntl275UZPuws0qT/4MCcJc7dqvR5ocKK2GWlebe7QN2V8xBtnEB1e2572sLz6bQid2Kx96/1LGf0Lh8ivkMifExEf3SyIP3N4QIWaW14D7WZ61bsIOH/q3ctcjUnv0zFkrX+oiNNJ7i2zo3fu6kE3RnVmBg1dSjnuyRzDxEgA0vbxPrfIjMKKdxv3kKiZaMW++sOhj7eGLZcoZBeQx532tpvryL4lOOaVXSs2WWRpjyO64/4JHj0r/i3f8ZJh74ac3ONC/58JL1GmJKIrebyaOZ/TPjzBhAY/H9PClEoR6MbUXWMGFpaT/4kqkwiJBrppbFcEgfMAyoEj87nk1OOMuHgVHsozr44EEN0jcKmNjEoXoDKU3YzgzPX367NYIFeUJxp2qzbF",
    valeSellado:
      "v1.uixLTAuHfVol9MXshej5sg==.VZkhi8eIxbBCJuxI.n1a3cIdRpISxQun0yVdIqQIKmrp13ivog6NaYva1INIYVSdlzLtrO+YEw7zDvMozElSG5FlzohojbYXY76GRkcO4n4afjI7wnl6awFcG2ZqB0qTLUGHypB5UMtT4HaiME7pIc4wzUviG/OsI+b/NaOMQoRf2c6qHzfTWxpnQp/MJXNQUEpE3hECRHmK95OHCR53OTA8zVIu572Jk6UgYSE7N+w4gC8xEnVeXKqo=",
    foto: "assets/images/adviento/14.webp"
  },
  {
    dia: 15,
    icono: "🖼️",
    titulo: "Una foto que me encanta",
    mensajeSellado:
      "v1.AloJaxdahLt0Is3Sdf8+UA==.Xf6OBpczhXy6zOmT.4pVVP6nfskFY4MVN7C72VMkiD0p27qP1gJRbFUinZSfN8G++ZEAsUTdey5tNyNcl+HYnZ5MKGc3X/YdXT9QEFRU6ZCn7lLy5R7CwLgLy7KR14uXlxDTQojj5PFrL2jfNx7BHoHYNPm3GkDixSGq5kSZn74sUzgGtYoAiS1ySxWCeYmUhqmUvSrtcbztTrzBBF/o07h36F71vbdP0TuE2RWg7Op1yKkKkHKLhNNyVGXPCZDMcQDNrhA+OrgrY+61HUT9JpcK9nNqPWW/b",
    foto: "assets/images/adviento/15.webp"
  },
  {
    dia: 16,
    icono: "🍦",
    titulo: "Dia de antojos",
    valeSellado:
      "v1.5FMMxDo/aNfm8+invZu0Aw==.Lr6PUa01Q1R/Ur57.y7WHG5XJjsNWFKnrFW2b+F0qjs5QHGaHn0QLBvJ0c+FRwsvehGAspDk4iJnIfNu9SXl0cPTj1Yn2nLJmVh0bG/K9k0rkObKc5Jwu4cD4PAxLPwz476Xne+UAbjcU6a99JTMcPLfTZV4nCOAsqhj3Gz7dhpOJXyfoD22Qz5YHFoXnoH7rOdeK0O5lf+5qIRHidqwU"
  },
  {
    dia: 17,
    icono: "🌟",
    titulo: "Tu bajada esta cerca",
    mensajeSellado:
      "v1.6JDXtVf6QpNCO2/5+SLvRw==.4SM+IvTzvHJKgbeP.Z1LIPGTJsrklhHZcVznoVqx1UQjhjPm8F+0PnJPhJzIw6HSpyJ9ug4kshp7Rzt+F5RMWj2rCs4QRMs7etniX6VY8P3h57Ec/HGvMpKdEVEjSzan0oskR0hgi7SXxhCbTZcN3Gslx7Nn1ZzXX8FlknMU2Vsz7v4dwfntBquUeaSKbHuK0CRuFqtARj16FuGcK2WjgRwG3K1v/zZuvMAZfOKNU8UyRQZo8oVEK3ElUf/Appj7KAFt8sttP5PHJu1dY"
  },
  {
    dia: 18,
    icono: "🎀",
    titulo: "¡Lo que admiro de ti!",
    mensajeSellado:
      "v1.aRVpTCiFNK6UkUSnuPialw==.OZ7T5SGI7XY+UcJs./pXbldeTe/LjbFGOocM9apRqzvtzVaMCEwaoxRsXpgeHGDHMg3SGlde4vmWO9AiItsoNw+bkBBomCoP/xIDCDbgAc0B9P2DzAnVjcQ79gnaGf96ENgDgCPrHI5E2n2bB7qXlaw+1MNbFmqCSWHHA9tSuhaCiTQaU9k0l/N7QT0DMp0FgEcdcpZ1B05w0LvFsaunJajNUb4imlg2913/IuzsNHzS9NONWWWKkwavpqQ+vIjT73eoUWt0nd9Wpj8wm1bs2fGXvf1nYXbjzTdvJ6boXDAuxbpPeSQVr9Af8MPeLQ88VoEIn6E0pvg7V86HFtVoGkhjHV2avZhZopKl2XgngodeQee3rBR8ExsJgKs1C73xV093NLUwZPw3Y6i8PJjyGZyR8VJbwqn0Ic3/5KZMzWKUW8/JX0IJ9mo1FPTAadWfCSu31c3PyhDWKunrMZdqPW/A0er01V9o/JsLlZ+4zNkoE7oVclCqBFCuo6c+xSI5Ja0MzWiCPt4cM6R45r3Esjps="
  },
  {
    dia: 19,
    icono: "🧸",
    titulo: "Buenas noches amorcito",
    valeSellado:
      "v1.Q0PNqZHUDpsrQW9560N16A==.YGfoFx9wNsCqbZVj.AYjXjg+8qVpYF+lavvDJowHQMrYhBtQ/qm5na6rzx5lmAhLRdCLOqhf/hlZck9F2lhrFk5OFkobenz7W75KTaJpDXxQ8gy7rX0wI6nLtaMWI6dq4XFSX47rm3tuet/GbXeFtMyLWHSSXawehbYZoQIPkHScqwjdr4LcatJJFw95KyMIySt6uZJOMj4Y5Uoo+WoIu/LxxS6P/bkcn"
  },
  {
    dia: 20,
    icono: "🔔",
    titulo: "¡Cuenta regresiva!",
    mensajeSellado:
      "v1.XPhZBJva1aM0QoFDMgTYDQ==.1DKv+Tzs9122Emqd.Pq8fJJdHIceiyRwfPehqaDsDK8teZZi5qadut/2STNk+4QDaPjvBcZGSDX+JB2FI4rXFWW+3JkxMmA97n+ZWMBLphU3ptYmgINL2n9oZoCcZy1ZICf/46DZ4ipqaGmXaky8hjncgZV7wx7IhT8NJmyYjTBOYVD9VPS8UmeZMCoVpxHxuW5eulLV/uvf6gvxidAdQd6Kk6f0dROE6BEoCtwEbTsSW38mSdJ+oGeX+fzpJg5lsgcu7e4Y02F/JyeXj0IiZOJbN5vBI6J78MCnVjox7gY5sHw=="
  },
  {
    dia: 21,
    icono: "🌠",
    titulo: "Pídeme un deseo",
    mensajeSellado:
      "v1.0PXXacnURoL9ra8jKKpXMw==.ec6ZD4lF3t3cTq3R.xRdIE5b+GuhYESiPLArCRHtmAMmXD+VC1+IF9AO8m+YdKBHoGAlmjynJKGG+Ftc3rsh1n3BtMTUaYeSNcqSCcCjQtk7RAka64Fq3fkJTLjmQC0iUkbwxAiLcQI8XKaHylS2vnvihEvP7AIp9gT/o3xng5TrxFfcXb+B5mv/P5r21tL2d9ckpCImsXxSWlEpXiB8jski98AtuQk3WGeWDd2b7Ciy/rNIEHNB32ykgQpCOQDDoOr6lIi8TGyOvJnWYgULhgHbRxelvk9+GLVdjnDWBzPB27x3ortAZXXNcZNL2rOR+fwf7t+qVif2MynyPC7qjfn28Vw=="
  },
  {
    dia: 22,
    icono: "💝",
    titulo: "Bienvenida de nuevo amorcito",
    valeSellado:
      "v1.l6pNy+bOqUHkQvY9X8NOxw==.Q12RoWHWKrXjVusn.S1ahFQPEl6ZK5EoN5FhE+qF+GhJIMXlj7Z/R56DTkX36wzH828ROyQeKNqIqkWdrp+CGIAU6tzbUT+lG5iAwDySY0Ewjpelcb4pfEXaYmo0frHt7tkXDl69PH34Lh81eyfBxtbkS6vd+3SFEnuzcIhRMyFFPLA56y2zL5qteF08aeHpOiA=="
  },
  {
    dia: 23,
    icono: "🎅",
    titulo: "Mañana es Navidad",
    mensajeSellado:
      "v1.GZQ1r66QDEGpSUje2fxPMA==.U6mNVTEQ72DbLJQM./a0ldwaNLEfOgZlzgErVkWmW0d7lzWbOdYNAA/0UHJwH4sf6ELKbPPEqNWlNr4/ZrdcbyC9RpHrngeLcOgb2+jWRIxX/KwEeiHgFZC2jPZb/c5+EXcvYgM084BXOgZt9zL93/yAG8fVpQrnc8y5fDWInQvtjrSyimm3h1UYgKuyicNgRx/PukQjriZr1hd9PCXDg1g5MoErgoTdLmm1K6ZNzt+sdFH62GKNmsFzbJ6NdiyaDAI8QeZE3yu6JEpqQJy7EUSVtkw0qmqvFY1/AjjUGQs7e6QZpDYsaDvoJXiq/8m+KuYzG9Gp63kplI3moEERt5RMKsZBaNmB+2e/Sp7/MT+ephBKbZRyvXHK9EGhcBcPwUFtEvMi7y35NN/gyulQ4nDmiZTrilJTxENodWlEry0fvNpCbGTrSFi3sWU703w==",
    foto: "assets/images/adviento/23.webp"
  },
  {
    dia: 24,
    icono: "🎄",
    titulo: "¡Feliz Navidad mi amor!",
    valeSellado:
      "v1.7VbSqRyoEfiL2E72RdKi4g==.qDUMPcIGlWMcyM6Z.s3VuPtGALpUcxOqRqP1E6ECbBwtX78okz1thfIL9qIAoGnCx225LQMuO5bnlBDG+raCnxE7FOcubsv9q9zGoMhtQ5y5UB52ZGzvtdvEPvnVXzaNPcWGlc+FX4p6ITPWlzysnnQ6N/MNQjsLgOdwAh8XDbFzLgKh4O9l1PQhlOghVeQtPDPquh6F73s/oRe7kZe+WDdg6Vln66HTuNFNbZOuUkLfdGWUh9l9rjtK4UutkPqmuI1qP+A=="
  }
];
