// =========================================================
// CineClub — Recomendaciones: tops, listas temáticas y sorpresa
// Responsable: Johan
// Usa CATALOGO (ranking-datos.js), generado con generar-datos.js
// a partir de las películas de Astrid, las series de Gian y el anime de Fernando.
// =========================================================

const $ = (id) => document.getElementById(id);

const GENEROS = ["Acción", "Aventura", "Ciencia ficción", "Comedia", "Drama", "Fantasía", "Animación", "Romance", "Suspenso / Thriller", "Terror / Horror"];
const PLATAFORMAS = ["Netflix", "Prime Video", "HBO Max", "Disney+", "Paramount+", "Crunchyroll"];
// Géneros propios del anime (solo se usan en el filtro de Sorpréndeme)
const GENEROS_ANIME = ["Shonen", "Seinen", "Mecha", "Isekai", "Sobrenatural"];

// ---------- Utilidades ----------
const esc = (t) => String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const porNota = (a, b) => b.nota - a.nota || b.anio - a.anio || a.titulo.localeCompare(b.titulo, "es");
const mejores = (lista, n) => [...lista].sort(porNota).slice(0, n);
const tieneGenero = (x, g) => x.generos.includes(g);
const ETIQUETAS = { pelicula: "PELÍCULA", serie: "SERIE", anime: "ANIME" };
const PAGINAS = { pelicula: "peliculas.html", serie: "series.html", anime: "anime.html" };
const etiqueta = (x) => ETIQUETAS[x.tipo];
const enlace = (x) => `${PAGINAS[x.tipo]}#${x.id}`;
const duracionTxt = (min) => `${Math.floor(min / 60)} h ${min % 60} min`;
const detalle = (x) => {
  if (x.tipo === "serie") return `${x.temporadas} ${x.temporadas === 1 ? "temporada" : "temporadas"} · ${x.episodios} episodios`;
  if (x.tipo === "anime") return x.episodiosTxt;
  return duracionTxt(x.duracion);
};

const PELICULAS = CATALOGO.filter((x) => x.tipo === "pelicula");
const SERIES = CATALOGO.filter((x) => x.tipo === "serie");
const ANIMES = CATALOGO.filter((x) => x.tipo === "anime");
const POR_TIPO = { pelicula: PELICULAS, serie: SERIES, anime: ANIMES };

// ---------- Componentes ----------
function poster(x, conTitulo = true) {
  const src = (x.imagen && x.imagen.trim()) ? x.imagen.trim() : `imagenes/${x.id}.jpg`;
  const img = `<img src="${esc(src)}" alt="Póster de ${esc(x.titulo)}" loading="lazy"
         onload="this.parentElement.classList.add('con-imagen')" onerror="this.remove()">`;
  return `<div class="poster" style="--c1:${x.c1};--c2:${x.c2}">
    <span class="tag">${etiqueta(x)}</span>
    ${conTitulo ? `<span class="poster-titulo">${esc(x.titulo)}</span>` : ""}
    ${img}
  </div>`;
}

function tarjeta(x, puesto) {
  const num = puesto ? `<span class="puesto"><small>#</small>${puesto}</span>` : "";
  return `<a class="card" href="${enlace(x)}">
    ${poster(x)}${num}
    <div class="info">
      <div>
        <h3>${esc(x.titulo)}</h3>
        <p>${x.anio} · ${esc(x.generos.slice(0, 2).join(" / "))}</p>
        ${x.plataformas.length ? `<span class="plat">${esc(x.plataformas.join(" · "))}</span>` : ""}
      </div>
      <span class="nota">★ ${x.nota.toFixed(1)}</span>
    </div>
  </a>`;
}

function mini(x, rotulo) {
  if (!x) return `<div class="sin-dato">Sin ${rotulo.toLowerCase()} en este género</div>`;
  return `<a class="mini" href="${enlace(x)}">
    ${poster(x, false)}
    <div>
      <span class="mini-etq">${rotulo}</span>
      <h4>${esc(x.titulo)}</h4>
      <span class="nota">★ ${x.nota.toFixed(1)}</span>
    </div>
  </a>`;
}

// Pestañas reutilizables: cada botón lleva data-valor
function activarTabs(contenedor, alCambiar) {
  contenedor.addEventListener("click", (e) => {
    const boton = e.target.closest(".tab");
    if (!boton) return;
    contenedor.querySelectorAll(".tab").forEach((b) => {
      const activo = b === boton;
      b.classList.toggle("activo", activo);
      b.setAttribute("aria-selected", String(activo));
    });
    alCambiar(boton.dataset.valor);
  });
}

// ---------- Hero ----------
function renderStats() {
  const promedio = CATALOGO.reduce((s, x) => s + x.nota, 0) / CATALOGO.length;
  $("hero-stats").innerHTML = [
    [CATALOGO.length, "títulos"],
    [PELICULAS.length, "películas"],
    [SERIES.length, "series"],
    [ANIMES.length, "anime"],
    [promedio.toFixed(1), "nota promedio"],
  ].map(([n, t]) => `<div class="stat"><b>${n}</b>${t}</div>`).join("");
}

// ---------- Top 10 ----------
function renderTop(tipo) {
  $("grid-top").innerHTML = mejores(POR_TIPO[tipo], 10).map((x, i) => `<li>${tarjeta(x, i + 1)}</li>`).join("");
}

// ---------- Mejor por género ----------
function renderDuelos() {
  $("duelos").innerHTML = GENEROS.map((g) => {
    const peli = mejores(PELICULAS.filter((x) => tieneGenero(x, g)), 1)[0];
    const serie = mejores(SERIES.filter((x) => tieneGenero(x, g)), 1)[0];
    const anime = mejores(ANIMES.filter((x) => tieneGenero(x, g)), 1)[0];
    return `<article class="duelo">
      <h3>${esc(g)}</h3>
      <div class="duelo-par">${mini(peli, "PELÍCULA")}${mini(serie, "SERIE")}${mini(anime, "ANIME")}</div>
    </article>`;
  }).join("");
}

// ---------- Listas temáticas ----------
// Cada lista: título, descripción, filtro y cuántos títulos mostrar.
const LISTAS = [
  { titulo: "Noche de terror", desc: "Para apagar las luces y no dormir tranquilo.",
    filtro: (x) => tieneGenero(x, "Terror / Horror") },
  { titulo: "Ciencia ficción que te vuela la cabeza", desc: "Futuros, viajes en el tiempo y realidades que no son lo que parecen.",
    filtro: (x) => tieneGenero(x, "Ciencia ficción") },
  { titulo: "Fantasía épica", desc: "Mundos enormes, magia y batallas que valen la pena.",
    filtro: (x) => tieneGenero(x, "Fantasía") },
  { titulo: "Thrillers que no te sueltan", desc: "Tensión de principio a fin.",
    filtro: (x) => tieneGenero(x, "Suspenso / Thriller") },
  { titulo: "Para reírte un buen rato", desc: "Comedias que levantan el ánimo.",
    filtro: (x) => tieneGenero(x, "Comedia") },
  { titulo: "Historias de amor", desc: "Romances para ver en pareja o para llorar solo.",
    filtro: (x) => tieneGenero(x, "Romance") },
  { titulo: "Para ver en familia", desc: "Películas aptas para todas las edades.",
    filtro: (x) => x.tipo === "pelicula" && (tieneGenero(x, "Familiar") || tieneGenero(x, "Animación")) },
  { titulo: "Animación que no es solo para niños", desc: "Series animadas con historias maduras y profundas.",
    filtro: (x) => x.tipo === "serie" && tieneGenero(x, "Animación") },
  { titulo: "Cortas y buenas (menos de 105 min)", desc: "Cuando tienes poco tiempo pero quieres algo bueno.",
    filtro: (x) => x.tipo === "pelicula" && x.duracion < 105 },
  { titulo: "Miniseries para un fin de semana", desc: "Una sola temporada, historia completa y sin compromiso.",
    filtro: (x) => x.tipo === "serie" && x.temporadas === 1 },
  { titulo: "Para maratonear", desc: "Series y anime largos para cuando no quieres que se acabe.",
    filtro: (x) => x.tipo !== "pelicula" && x.episodios >= 60 },
  { titulo: "Shonen imprescindibles", desc: "Acción, amistad y personajes que no se rinden.",
    filtro: (x) => x.tipo === "anime" && tieneGenero(x, "Shonen") },
  { titulo: "Anime para empezar (hasta 26 episodios)", desc: "Historias cortas y completas si eres nuevo en el anime.",
    filtro: (x) => x.tipo === "anime" && x.episodios <= 26 },
  { titulo: "Anime de los 90 y antes de 2005", desc: "Los clásicos que abrieron el camino.",
    filtro: (x) => x.tipo === "anime" && x.anio < 2005 },
  { titulo: "Anime que te llega al corazón", desc: "Drama y romance para sentir de verdad.",
    filtro: (x) => x.tipo === "anime" && (tieneGenero(x, "Drama") || tieneGenero(x, "Romance")) },
  { titulo: "Clásicos que siguen vigentes", desc: "Títulos de antes de 2006 que envejecieron muy bien.",
    filtro: (x) => x.anio <= 2005 && x.nota >= 8 },
];

function renderListas() {
  $("listas-tematicas").innerHTML = LISTAS.map((l) => {
    const items = mejores(CATALOGO.filter(l.filtro), 10);
    const cuenta = (tipo) => items.filter((x) => x.tipo === tipo).length;
    const resumen = [
      [cuenta("pelicula"), "película", "películas"],
      [cuenta("serie"), "serie", "series"],
      [cuenta("anime"), "anime", "anime"],
    ].filter(([n]) => n).map(([n, uno, varios]) => `${n} ${n === 1 ? uno : varios}`).join(" · ");
    return `<section class="lista">
      <div class="lista-cab"><h3>${esc(l.titulo)}</h3><span>${resumen}</span></div>
      <p class="lista-desc">${esc(l.desc)}</p>
      <div class="fila">${items.map((x) => tarjeta(x)).join("")}</div>
    </section>`;
  }).join("");
}

// ---------- Por plataforma ----------
function renderPlataforma(nombre) {
  const items = mejores(CATALOGO.filter((x) => x.plataformas.includes(nombre)), 10);
  $("grid-plataforma").innerHTML = items.map((x) => tarjeta(x)).join("");
}

function iniciarPlataformas() {
  $("tabs-plataforma").innerHTML = PLATAFORMAS.map((p, i) =>
    `<button type="button" role="tab" class="tab${i === 0 ? " activo" : ""}" data-valor="${esc(p)}" aria-selected="${i === 0}">${esc(p)}</button>`
  ).join("");
  activarTabs($("tabs-plataforma"), renderPlataforma);
  renderPlataforma(PLATAFORMAS[0]);
}

// ---------- Sorpréndeme ----------
function iniciarSorpresa() {
  $("sorp-genero").innerHTML = `<option value="todos">Cualquiera</option>` + [...GENEROS, ...GENEROS_ANIME].map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("");

  let ultimo = null; // para no repetir el mismo título dos veces seguidas

  $("sorp-boton").addEventListener("click", () => {
    const tipo = $("sorp-tipo").value;
    const genero = $("sorp-genero").value;
    const minimo = Number($("sorp-nota").value);

    let opciones = CATALOGO.filter((x) =>
      (tipo === "todos" || x.tipo === tipo) &&
      (genero === "todos" || tieneGenero(x, genero)) &&
      x.nota >= minimo
    );

    if (!opciones.length) {
      $("sorp-resultado").innerHTML = `<p class="vacio">No hay títulos con esos filtros. Prueba bajando la nota mínima o cambiando el género.</p>`;
      return;
    }
    if (opciones.length > 1 && ultimo) opciones = opciones.filter((x) => x.id !== ultimo);

    const x = opciones[Math.floor(Math.random() * opciones.length)];
    ultimo = x.id;

    $("sorp-resultado").innerHTML = `<div class="resultado">
      ${poster(x)}
      <div>
        <span class="eyebrow-mini mini-etq">${etiqueta(x)}</span>
        <h3>${esc(x.titulo)}</h3>
        <p class="meta">${x.anio} · ${esc(detalle(x))} · <span class="nota">★ ${x.nota.toFixed(1)}</span></p>
        <p>${esc(x.sinopsis)}</p>
        <div class="chips">
          ${x.generos.map((g) => `<span class="chip">${esc(g)}</span>`).join("")}
          ${x.plataformas.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}
        </div>
        <p class="porque">“${esc(x.porque)}”</p>
        <a class="enlace" href="${enlace(x)}">Ver reseña completa →</a>
      </div>
    </div>`;
  });
}

// ---------- Inicio ----------
renderStats();
renderTop("pelicula");
activarTabs($("tabs-top"), renderTop);
renderDuelos();
renderListas();
iniciarPlataformas();
iniciarSorpresa();

// Menú hamburguesa móvil
const btnBurger = document.getElementById("burger");
const navMenu = document.getElementById("menu");
if (btnBurger && navMenu) {
  btnBurger.addEventListener("click", () => {
    const abierto = navMenu.classList.toggle("abierto");
    btnBurger.setAttribute("aria-expanded", String(abierto));
  });
}
