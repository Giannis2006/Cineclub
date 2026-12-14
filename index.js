const $ = id => document.getElementById(id);
const CARPETA = "imagenes/";   // el póster de cada título es imagenes/<id>.jpg
const PAG = { pelicula: "peliculas.html", serie: "series.html", anime: "anime.html" };
const ETQ = { pelicula: "PELÍCULA", serie: "SERIE", anime: "ANIME" };
const OFICIALES = ["Aventura", "Acción", "Ciencia ficción", "Comedia", "Drama", "Fantasía", "Animación", "Romance", "Suspenso / Thriller", "Terror / Horror"];
const ALIAS = { "Suspenso": "Suspenso / Thriller", "Terror": "Terror / Horror" };

// Une las tres secciones en una sola lista con los mismos campos
const TODOS = [
  ...PELICULAS.map(x => ({ tipo: "pelicula", id: x.id, titulo: x.titulo, anio: x.anio, nota: x.nota, sinopsis: x.sinopsis, generos: x.generos })),
  ...SERIES.map(x => ({ tipo: "serie", id: x.id, titulo: x.titulo, anio: x.anio, nota: x.calificacion, sinopsis: x.sinopsis, generos: x.generos, poster: x.poster })),
  ...ANIMES.map(x => ({ tipo: "anime", id: x.id, titulo: x.titulo, anio: x.anio, nota: x.nota, sinopsis: x.sinopsis, generos: [...x.generos, "Animación"] }))
].map((x, i) => ({ ...x, hue: (i * 47) % 360, url: `${PAG[x.tipo]}#${x.id}`, img: x.poster || `${CARPETA}${x.id}.jpg`,
                   oficiales: new Set(x.generos.map(g => ALIAS[g] || g)) }));
const mejores = (lista, n) => [...lista].sort((a, b) => b.nota - a.nota).slice(0, n);
const deTipo = t => TODOS.filter(x => x.tipo === t);
["pelicula", "serie", "anime"].forEach(t => { $("n-" + t).textContent = deTipo(t).length; });

const foto = x => `<img class="foto" src="${x.img}" alt="Póster de ${x.titulo}" loading="lazy" onload="this.parentElement.classList.add('con-foto')" onerror="this.remove()">`;
const mini = x => `<a class="mini" href="${x.url}"><div class="mini-img" style="--h:${x.hue}">${foto(x)}<span class="tag">${ETQ[x.tipo]}</span>
  <span class="mini-nota">${x.mia ? "Tu nota " + x.mia.nota : "<i>★</i> " + x.nota.toFixed(1)}</span><b>${x.titulo}</b></div><p>${x.anio} · ${x.generos[0]}</p></a>`;
const fila = (titulo, sub, lista) => `<section class="fila-sec"><div class="fila-cab"><div><h2>${titulo}</h2><p>${sub}</p></div>
  <div class="flechas"><button type="button" data-d="-1" aria-label="Anterior">‹</button><button type="button" data-d="1" aria-label="Siguiente">›</button></div></div>
  <div class="scroll">${lista.map(mini).join("")}</div></section>`;

const filas = [
  fila("Mejor calificados", "Lo más alto de películas, series y anime juntos.", mejores(TODOS, 14)),
  fila("Películas imprescindibles", "Historias completas para una noche.", mejores(deTipo("pelicula"), 12)),
  fila("Series para maratonear", "Para cuando no quieres que termine.", mejores(deTipo("serie"), 12)),
  fila("Anime que no te puedes perder", "Universos visuales sin límites.", mejores(deTipo("anime"), 12))
];
function leerCalif() { try { return JSON.parse(localStorage.getItem("cineclub-calificaciones")) || {}; } catch (e) { return {}; } }
const mias = Object.entries(leerCalif()).map(([k, v]) => {
  const t = k.split("-")[0], x = TODOS.find(y => y.tipo === t && y.id === k.slice(t.length + 1));
  return x ? { ...x, mia: v } : null;
}).filter(Boolean).sort((a, b) => (b.mia.fecha || "").localeCompare(a.mia.fecha || "")).slice(0, 12);
if (mias.length) filas.unshift(fila("Tus calificaciones", "Lo que ya calificaste. Solo tú lo ves.", mias));
$("burger").onclick = () => $("burger").setAttribute("aria-expanded", $("menu").classList.toggle("abierto"));
$("filas").innerHTML = filas.join("");
document.querySelectorAll(".flechas button").forEach(b => b.onclick = () => b.closest(".fila-sec").querySelector(".scroll").scrollBy({ left: b.dataset.d * 600, behavior: "smooth" }));

const elegidos = mejores(TODOS, 10);
let k = Math.floor(Date.now() / 864e5) % elegidos.length;   // cambia cada día
function pintarBanner() {
  const x = elegidos[k];
  $("banner").style.setProperty("--h", x.hue);
  $("banner").innerHTML = `<div class="contenedor banner-in"><div><span class="eti">Selección del día</span><h1>${x.titulo}</h1>
    <div class="meta"><span>${x.anio}</span><span>${ETQ[x.tipo]}</span><span>${x.generos.slice(0, 3).join(" · ")}</span><span class="pill">★ ${x.nota.toFixed(1)} / 10</span></div>
    <p>${x.sinopsis}</p><div class="acciones"><a class="btn" href="${x.url}">Ver reseña</a><button type="button" class="btn sec" id="otro">Otra recomendación →</button></div></div>
    <a class="b-poster" href="${x.url}"><div class="mini-img" style="--h:${x.hue}">${foto(x)}<span class="tag">${ETQ[x.tipo]}</span><b>${x.titulo}</b></div></a></div>`;
  $("otro").onclick = () => { k = (k + 1) % elegidos.length; pintarBanner(); };
}
pintarBanner();

let tipoSel = "todos";
$("sorp-gen").innerHTML = '<option value="">Cualquier género</option>' + OFICIALES.map(g => `<option>${g}</option>`).join("");
$("sorp-tipo").onclick = e => {
  const b = e.target.closest(".chip"); if (!b) return;
  tipoSel = b.dataset.t; document.querySelectorAll("#sorp-tipo .chip").forEach(c => c.classList.toggle("on", c === b));
};
$("sorp-btn").onclick = () => {
  const g = $("sorp-gen").value;
  const lista = TODOS.filter(x => (tipoSel === "todos" || x.tipo === tipoSel) && (!g || x.oficiales.has(g)));
  const buenas = lista.filter(x => x.nota >= 8), pool = buenas.length ? buenas : lista;
  if (!pool.length) { $("sorp-res").innerHTML = "<p>No encontramos nada con esa combinación. Prueba con otro género.</p>"; return; }
  const x = pool[Math.floor(Math.random() * pool.length)];
  $("sorp-res").innerHTML = `<div class="sorp-card"><div class="mini-img" style="--h:${x.hue}">${foto(x)}<span class="tag">${ETQ[x.tipo]}</span></div>
    <div><h3>${x.titulo}</h3><div class="meta"><span>${x.anio}</span><span class="pill">★ ${x.nota.toFixed(1)}</span></div><p>${x.sinopsis}</p>
    <a class="btn" href="${x.url}">Ver reseña</a></div></div>`;
};
