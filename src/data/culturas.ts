export type Cultura = {
  id: string;
  nombre: string;
  fechas: string;
  /** Años para dibujar la línea del tiempo; negativos son a.C. Deben coincidir con `fechas`. */
  anios: readonly [number, number];
  lugar: string;
  datos: readonly [string, string, string];
  sabias: string;
  /** Ruta en public, por ejemplo "/culturas/olmecas.jpg". Vacío = el nombre ocupa el espacio. */
  imagen: string;
};

export const culturas: readonly Cultura[] = [
  {
    id: "olmecas",
    nombre: "Olmecas",
    fechas: "1500 a.C. a 400 a.C.",
    anios: [-1500, -400],
    lugar: "Sur de Veracruz y Tabasco.",
    datos: [
      "Tallaron cabezas gigantes en piedra de volcán.",
      "Esa piedra venía de los cerros de los Tuxtlas.",
      "También labraban jade y otras piedras verdes.",
    ],
    sabias: "Algunas cabezas miden más de dos metros.",
    imagen: "",
  },
  {
    id: "mayas",
    nombre: "Mayas",
    fechas: "2000 a.C. a 1521 d.C. Esplendor: 250 a 900 d.C.",
    anios: [-2000, 1521],
    lugar: "Sureste de México y Centroamérica.",
    datos: [
      "Escribían con signos: reyes, cuentas y ritos.",
      "En el esplendor crecieron Palenque y Calakmul.",
      "No desaparecieron. Hoy hay pueblos mayas.",
    ],
    sabias: "Su calendario medía el año muy bien.",
    imagen: "",
  },
  {
    id: "zapotecas",
    nombre: "Zapotecas",
    fechas: "500 a.C. a 1521 d.C.",
    anios: [-500, 1521],
    lugar: "Oaxaca. Su gran ciudad fue Monte Albán.",
    datos: [
      "Monte Albán está en un cerro de Oaxaca.",
      "Aplanaron la punta del cerro para la plaza.",
      "Escribieron en piedra desde hace más de dos mil años.",
    ],
    sabias: "Su nombre se entiende como gente de las nubes.",
    imagen: "",
  },
  {
    id: "teotihuacan",
    nombre: "Teotihuacan",
    fechas: "100 a.C. a 650 d.C.",
    anios: [-100, 650],
    lugar: "Estado de México.",
    datos: [
      "Fue una ciudad enorme, de varios pueblos.",
      "El Sol y la Luna dan a una avenida larga.",
      "No era mexica. Ya estaba en ruinas.",
    ],
    sabias: "El nombre Teotihuacan se lo pusieron después.",
    imagen: "",
  },
  {
    id: "toltecas",
    nombre: "Toltecas",
    fechas: "900 a 1150 d.C.",
    anios: [900, 1150],
    lugar: "Hidalgo. Su ciudad fue Tula.",
    datos: [
      "Tula fue su ciudad principal. También la llamaban Tollan.",
      "Hay columnas de piedra con forma de guerreros.",
      "Miden más que una persona y sostenían un techo.",
    ],
    sabias: "Los mexicas los veían como artesanos.",
    imagen: "",
  },
  {
    id: "purepechas",
    nombre: "Purépechas",
    fechas: "1300 a 1530 d.C.",
    anios: [1300, 1530],
    lugar: "Michoacán. Su capital fue Tzintzuntzan.",
    datos: [
      "Tzintzuntzan está junto al lago de Pátzcuaro.",
      "Trabajaban el cobre: herramientas y cascabeles.",
      "Los mexicas no los conquistaron.",
    ],
    sabias: "Tarascos es un nombre que les pusieron otros.",
    imagen: "",
  },
  {
    id: "mexicas",
    nombre: "Mexicas",
    fechas: "1325 a 1521 d.C.",
    anios: [1325, 1521],
    lugar: "Tenochtitlan, hoy el centro de la Ciudad de México.",
    datos: [
      "Fundaron su ciudad en un islote del lago de Texcoco.",
      "Sembraban en chinampas, sobre el lago.",
      "En 1521 la ciudad cayó ante los españoles y sus aliados.",
    ],
    sabias: "Hoy mucha gente les dice aztecas.",
    imagen: "",
  },
];

/** Llena las direcciones cuando las tengas. Si una queda vacía, no se muestra. */
export const redes = {
  youtube: "https://www.youtube.com/@AlfredoEliasE",
  tiktok: "",
  instagram: "",
  facebook: "",
};
