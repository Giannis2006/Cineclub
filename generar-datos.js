// =========================================================
// CineClub — Generador de datos para la página de Recomendaciones
// Responsable: Johan
//
// Lee peliculas-datos.js (Astrid), series-datos.js (Gian) y anime-datos.js (Fernando) y crea
// ranking-datos.js con un catálogo unificado.
//
// Uso (desde la carpeta del repo):   node generar-datos.js
// Si tus compañeros cambian notas o agregan títulos, vuelve a correrlo.
// =========================================================
const fs = require("fs");

const leer = (archivo) => fs.readFileSync(archivo, "utf8");

// Películas: el archivo solo define la constante PELICULAS
const PELICULAS = new Function(leer("peliculas-datos.js") + "\n;return PELICULAS;")();

// Series: Gian movió los datos a series-datos.js (series.js ahora solo tiene el código de la página).
// Si por alguna razón no existe, se intenta con el formato anterior (datos dentro de series.js).
const fs_existe = (a) => fs.existsSync(a);
let SERIES;
if (fs_existe("series-datos.js")) {
  SERIES = new Function(leer("series-datos.js") + "\n;return SERIES;")();
} else {
  const textoSeries = leer("series.js");
  const inicio = textoSeries.indexOf("const SERIES");
  const fin = textoSeries.indexOf("\nconst estado");
  SERIES = new Function(textoSeries.slice(inicio, fin) + "\n;return SERIES;")();
}

// Anime: el archivo solo define la constante ANIMES
const ANIMES = new Function(leer("anime-datos.js") + "\n;return ANIMES;")();

// Nombres de plataformas unificados (Astrid usa "HBO Max", Gian usa "Max")
const normalizar = (n) => (n === "Max" ? "HBO Max" : n);

// Fernando usa "Suspenso" y "Terror"; en las demás páginas son "Suspenso / Thriller" y "Terror / Horror".
// Se unifican para que las listas mezclen bien los tres tipos.
const NOMBRE_GENERO = { "Suspenso": "Suspenso / Thriller", "Terror": "Terror / Horror" };
const unificarGenero = (g) => NOMBRE_GENERO[g] || g;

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
  // La nota puede llamarse "nota" (versión nueva) o "calificacion" (versión anterior)
  const nota = s.nota !== undefined ? s.nota : s.calificacion;
  const paleta = s.paleta || [];
  // Las plataformas pueden ser objetos { nombre, modalidad } o textos simples
  const nombres = (s.plataformas || []).map((p) => normalizar(typeof p === "string" ? p : p.nombre));
  const textoLargo = Array.isArray(s.justificacion) ? s.justificacion[0] : s.justificacion;
  const poster = s.poster && s.poster.trim();
  const hue = (SERIES.indexOf(s) * 47 + 190) % 360; // mismo color de portada que series.js
  catalogo.push({
    id: s.id,
    tipo: "serie",
    titulo: s.titulo,
    anio: s.anio,
    nota: nota,
    generos: s.generos,
    plataformas: nombres,
    temporadas: s.temporadas,
    episodios: s.episodios,
    sinopsis: s.sinopsis,
    porque: s.veredicto || textoLargo || "",
    // Igual que series.js: si hay "poster" se usa ese (puede ser un enlace de internet);
    // si no, imagenes/series/<id>.jpg
    imagen: poster || `imagenes/series/${s.id}.jpg`,
    c1: paleta[0] || `hsl(${hue} 60% 30%)`,
    c2: paleta[1] || `hsl(${(hue + 40) % 360} 50% 10%)`,
  });
});

ANIMES.forEach((a, i) => {
  const h = (i * 47) % 360; // mismo color de portada que anime.js
  catalogo.push({
    id: a.id,
    tipo: "anime",
    titulo: a.titulo,
    anio: a.anio,
    nota: a.nota,
    generos: a.generos.map(unificarGenero),
    // se descartan valores como "Sin confirmar"
    plataformas: a.plataformas.filter((p) => !p.startsWith("Sin confirmar")),
    episodiosTxt: a.episodios, // texto original, ej. "148 episodios"
    episodios: parseInt(a.episodios, 10) || 0, // número, para filtrar maratones
    estudio: a.estudio,
    sinopsis: a.sinopsis,
    porque: a.justificacion,
    imagen: `imagenes/${a.id}.jpg`,
    c1: `hsl(${h} 60% 30%)`,
    c2: `hsl(${h + 40} 50% 10%)`,
  });
});

const salida =
  "// Archivo generado con generar-datos.js. No lo edites a mano.\n" +
  "const CATALOGO = [\n" +
  catalogo.map((x) => " " + JSON.stringify(x)).join(",\n") +
  "\n];\n";

fs.writeFileSync("ranking-datos.js", salida);
console.log(`ranking-datos.js listo: ${PELICULAS.length} películas + ${SERIES.length} series + ${ANIMES.length} anime = ${catalogo.length} títulos`);
