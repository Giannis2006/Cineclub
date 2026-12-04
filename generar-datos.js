// =========================================================
// CineClub — Generador de datos para la página de Recomendaciones
// Responsable: Johan
//
// Lee peliculas-datos.js (Astrid) y series.js (Gian) y crea
// ranking-datos.js con un catálogo unificado.
//
// Uso (desde la carpeta del repo):   node generar-datos.js
// Si tus compañeros cambian notas o agregan títulos, vuelve a correrlo.
// =========================================================
const fs = require("fs");

const leer = (archivo) => fs.readFileSync(archivo, "utf8");

// Películas: el archivo solo define la constante PELICULAS
const PELICULAS = new Function(leer("peliculas-datos.js") + "\n;return PELICULAS;")();

// Series: series.js mezcla datos y código de la página, así que solo
// tomamos el bloque donde se define SERIES.
const textoSeries = leer("series.js");
const inicio = textoSeries.indexOf("const SERIES");
const fin = textoSeries.indexOf("\nconst estado");
const SERIES = new Function(textoSeries.slice(inicio, fin) + "\n;return SERIES;")();

// Nombres de plataformas unificados (Astrid usa "HBO Max", Gian usa "Max")
const normalizar = (n) => (n === "Max" ? "HBO Max" : n);

const catalogo = [];

PELICULAS.forEach((p, i) => {
  const h = (i * 47) % 360; // mismo color de portada que peliculas.js
  catalogo.push({
    id: p.id,
    tipo: "pelicula",
    titulo: p.titulo,
    anio: p.anio,
    nota: p.nota,
    generos: p.generos,
    plataformas: p.plataformas.map(normalizar),
    duracion: p.duracion,
    sinopsis: p.sinopsis,
    porque: p.justificacion,
    imagen: `imagenes/${p.id}.jpg`,
    c1: `hsl(${h} 60% 30%)`,
    c2: `hsl(${h + 40} 50% 10%)`,
  });
});

SERIES.forEach((s) => {
  catalogo.push({
    id: s.id,
    tipo: "serie",
    titulo: s.titulo,
    anio: s.anio,
    nota: s.calificacion,
    generos: s.generos,
    plataformas: s.plataformas.map((p) => normalizar(p.nombre)),
    temporadas: s.temporadas,
    episodios: s.episodios,
    sinopsis: s.sinopsis,
    porque: s.veredicto,
    imagen: s.poster || "",
    c1: (s.paleta || [])[0] || "#111D35",
    c2: (s.paleta || [])[1] || "#071225",
  });
});

const salida =
  "// Archivo generado con generar-datos.js. No lo edites a mano.\n" +
  "const CATALOGO = [\n" +
  catalogo.map((x) => " " + JSON.stringify(x)).join(",\n") +
  "\n];\n";

fs.writeFileSync("ranking-datos.js", salida);
console.log(`ranking-datos.js listo: ${PELICULAS.length} películas + ${SERIES.length} series = ${catalogo.length} títulos`);
