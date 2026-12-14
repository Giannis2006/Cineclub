const $ = id => document.getElementById(id);
const grid = $("grid");
const limpio = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const tempCorto = n => (n === 1 ? "1 temp." : `${n} temp.`);
const tempLargo = n => (n === 1 ? "1 temporada" : `${n} temporadas`);

function extraerYoutubeId(valor) {
  if (!valor) return "";
  const limpioVal = String(valor).trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(limpioVal)) return limpioVal;
  const match = limpioVal.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

SERIES.forEach((s, i) => {
  s.hue = (i * 47 + 190) % 360;
  s.nota = Number(s.calificacion ?? s.nota ?? 0);
  s.imagen = (s.poster && s.poster.trim()) ? s.poster.trim() : `imagenes/series/${s.id}.jpg`;
  s.fondoUrl = (s.fondo && s.fondo.trim()) ? s.fondo.trim() : `imagenes/series/fondos/${s.id}.jpg`;
});

function poster(s) {
  return `<div class="poster" style="--h:${s.hue}">
    <span class="tag">SERIE</span><span class="fondo">CC</span>
    <span class="poster-titulo">${s.titulo}</span>
    <img src="${s.imagen}" alt="Póster de ${s.titulo}" loading="lazy"
         onload="this.parentElement.classList.add('con-imagen')" onerror="this.remove()">
  </div>`;
}

function tarjeta(s) {
  const plats = s.plataformas.map(p => p.nombre).join(" · ");
  return `<a class="card" href="#${s.id}">${poster(s)}
    <div class="info">
      <div>
        <h3>${s.titulo}</h3>
        <p>${s.anio} · ${tempCorto(s.temporadas)} · ${s.generos.slice(0, 2).join(" / ")}</p>
        <p class="plat-mini">${plats}</p>
        ${insignia(s)}
      </div>
      <span class="nota">★ ${s.nota.toFixed(1)}</span>
    </div></a>`;
}

const CLAVE = "cineclub-calificaciones";
function leer() { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } }
function escribir(obj) { try { localStorage.setItem(CLAVE, JSON.stringify(obj)); return true; } catch (e) { return false; } }
const insignia = s => { const m = leer()["serie-" + s.id]; return m ? `<span class="mia">Tu nota: ${m.nota}</span>` : ""; };
const pasaMias = s => !$("solo-mias").checked || !!leer()["serie-" + s.id];

const buscador = $("buscador"), orden = $("orden"), contador = $("contador");

function aplicar() {
  const genero = document.querySelector('input[name="genero"]:checked').value;
  const texto = limpio(buscador.value.trim());

  const lista = SERIES.filter(s =>
    (genero === "Todos" || s.generos.includes(genero)) &&
    (texto === "" || limpio(s.titulo).includes(texto) || limpio(s.creador).includes(texto) ||
      s.plataformas.some(p => limpio(p.nombre).includes(texto))) &&
    pasaMias(s));

  if (orden.value === "calificacion") lista.sort((a, b) => b.nota - a.nota || b.anio - a.anio);
  if (orden.value === "recientes") lista.sort((a, b) => b.anio - a.anio || b.nota - a.nota);
  if (orden.value === "antiguas") lista.sort((a, b) => a.anio - b.anio || b.nota - a.nota);
  if (orden.value === "az") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
  if (orden.value === "temporadas") lista.sort((a, b) => a.temporadas - b.temporadas || b.nota - a.nota);

  contador.textContent = lista.length;
  grid.innerHTML = lista.length ? lista.map(tarjeta).join("") : '<p class="vacio">No hay series con esos filtros.</p>';
}

document.querySelectorAll('input[name="genero"]').forEach(r => r.addEventListener("change", aplicar));
buscador.addEventListener("input", aplicar);
orden.addEventListener("change", aplicar);
$("limpiar").addEventListener("click", () => {
  document.querySelector('input[value="Todos"]').checked = true;
  buscador.value = "";
  orden.value = "calificacion";
  $("solo-mias").checked = false;
  aplicar();
});
$("solo-mias").addEventListener("change", aplicar);
aplicar();

/* ---------- Bloque de calificación privada ---------- */
function bloquePrivado() {
  return `<div class="privado"><div class="eti">Tu espacio privado</div>
    <h2>Tu calificación y tu reseña</h2><span class="solo">Solo tú ves esto</span>
    <label>Tu calificación: <b id="vnota"></b> / 10 ★ <input type="range" id="rng" min="1" max="10"></label>
    <textarea id="txt" maxlength="500" placeholder="Escribe una nota para recordar qué te pareció…"></textarea>
    <div class="fila"><small id="cont"></small>
      <div><button id="borrar" type="button">Borrar</button><button id="guardar" type="button">Guardar en mi dispositivo</button></div></div>
    <small id="msg">Se guarda solo en este navegador. Nadie más puede verlo.</small></div>`;
}

function enlazarPrivado(s) {
  const clave = "serie-" + s.id, m = leer()[clave] || {};
  const rng = $("rng"), txt = $("txt");
  rng.value = m.nota || 5; txt.value = m.texto || "";
  const pintar = () => { $("vnota").textContent = rng.value; $("cont").textContent = `${txt.value.length}/500`; };
  rng.oninput = txt.oninput = pintar; pintar();
  $("guardar").onclick = () => {
    const todo = leer();
    todo[clave] = { nota: Number(rng.value), texto: txt.value.trim(), fecha: new Date().toISOString().slice(0, 10) };
    $("msg").textContent = escribir(todo) ? "Guardado en este dispositivo." : "No se pudo guardar en este navegador.";
  };
  $("borrar").onclick = () => {
    const todo = leer(); delete todo[clave]; escribir(todo);
    rng.value = 5; txt.value = ""; pintar(); $("msg").textContent = "Calificación borrada.";
  };
}

/* ---------- Bloque de tráiler (YouTube embebido o búsqueda directa) ---------- */
function bloqueTrailer(s) {
  const ytId = extraerYoutubeId(s.trailer);
  if (ytId) {
    const thumb = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
    return `<section class="media-bloque">
      <div class="eti">Avance oficial</div>
      <h3>Tráiler</h3>
      <div class="trailer-marco" id="trailer-marco">
        <button type="button" class="trailer-fachada" id="btn-play-trailer" data-yt="${ytId}" aria-label="Reproducir tráiler de ${s.titulo}">
          <img src="${thumb}" alt="Miniatura del tráiler de ${s.titulo}" loading="lazy">
          <div class="trailer-overlay">
            <span class="play-circulo" aria-hidden="true">▶</span>
            <span class="trailer-texto">Reproducir tráiler oficial</span>
            <span class="trailer-sub">${s.titulo} (${s.anio})</span>
          </div>
        </button>
      </div>
      <div class="trailer-pie">
        <a class="trailer-link" href="https://www.youtube.com/watch?v=${ytId}" target="_blank" rel="noopener noreferrer">Abrir en YouTube ↗</a>
      </div>
    </section>`;
  }

  const query = encodeURIComponent(`${s.titulo} ${s.anio} serie trailer oficial`);
  return `<section class="media-bloque">
    <div class="eti">Avance oficial</div>
    <h3>Tráiler</h3>
    <a class="trailer-vacio" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">
      <div class="trailer-vacio-izq">
        <span class="play-circulo" aria-hidden="true">▶</span>
        <div>
          <div class="trailer-texto">Ver tráiler de ${s.titulo}</div>
          <div class="trailer-sub">Abre los avances oficiales en YouTube</div>
        </div>
      </div>
      <span class="trailer-cta">Buscar en YouTube ↗</span>
    </a>
  </section>`;
}

function enlazarTrailer(s) {
  const btn = $("btn-play-trailer");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const ytId = btn.dataset.yt;
    const marco = $("trailer-marco");
    marco.innerHTML = `<iframe
      src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0"
      title="Tráiler de ${s.titulo}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen></iframe>`;
  });
}

/* ---------- Galería de escenas / capítulos + Visor Lightbox ---------- */
let escenasActivas = [];
let indiceVisor = 0;

function obtenerEscenasCandidatas(s) {
  if (Array.isArray(s.escenas) && s.escenas.length > 0) {
    return s.escenas.map((item, idx) =>
      typeof item === "string"
        ? { img: item, titulo: `Escena ${idx + 1} · ${s.titulo}` }
        : { img: item.img, titulo: item.titulo || `Escena ${idx + 1} · ${s.titulo}` }
    );
  }
  return [1, 2, 3].map(n => ({
    img: `imagenes/series/escenas/${s.id}-${n}.jpg`,
    titulo: `Escena ${n} · ${s.titulo}`
  }));
}

function enlazarGaleria(s) {
  const bloque = $("bloque-galeria");
  const cont = $("galeria-grid");
  if (!bloque || !cont) return;

  escenasActivas = [];
  const candidatas = obtenerEscenasCandidatas(s);

  candidatas.forEach(item => {
    const probe = new Image();
    probe.onload = () => {
      const idx = escenasActivas.length;
      escenasActivas.push(item);
      bloque.hidden = false;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "escena-card";
      btn.setAttribute("aria-label", `Ampliar ${item.titulo}`);
      btn.innerHTML = `<img src="${item.img}" alt="${item.titulo}" loading="lazy"><span class="escena-caption">${item.titulo}</span>`;
      btn.addEventListener("click", () => abrirVisor(idx));
      cont.appendChild(btn);
    };
    probe.src = item.img;
  });
}

const visor = $("visor"), visorImg = $("visor-img"), visorPie = $("visor-pie");
const visorPrev = $("visor-prev"), visorNext = $("visor-next");

function pintarVisor() {
  const actual = escenasActivas[indiceVisor];
  if (!actual) return;
  visorImg.src = actual.img;
  visorImg.alt = actual.titulo;
  visorPie.textContent = `${actual.titulo} (${indiceVisor + 1} / ${escenasActivas.length})`;
  const multiples = escenasActivas.length > 1;
  visorPrev.hidden = !multiples;
  visorNext.hidden = !multiples;
}

function abrirVisor(idx) {
  indiceVisor = idx;
  pintarVisor();
  visor.hidden = false;
  document.body.style.overflow = "hidden";
}

function cerrarVisor() {
  if (visor.hidden) return;
  visor.hidden = true;
  visorImg.src = "";
  document.body.style.overflow = "";
}

function moverVisor(delta) {
  if (escenasActivas.length < 2) return;
  indiceVisor = (indiceVisor + delta + escenasActivas.length) % escenasActivas.length;
  pintarVisor();
}

$("visor-cerrar").addEventListener("click", cerrarVisor);
visorPrev.addEventListener("click", () => moverVisor(-1));
visorNext.addEventListener("click", () => moverVisor(1));
visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });
addEventListener("keydown", e => {
  if (visor.hidden) return;
  if (e.key === "Escape") cerrarVisor();
  if (e.key === "ArrowLeft") moverVisor(-1);
  if (e.key === "ArrowRight") moverVisor(1);
});

/* ---------- Vista de detalle ---------- */
function bloqueRelacionadas(s) {
  const rel = SERIES.filter(x => x.id !== s.id && x.generos[0] === s.generos[0])
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 4);
  if (!rel.length) return "";
  return `<section class="relacionadas">
    <h3>Más series de ${s.generos[0]}</h3>
    <div class="grid">${rel.map(tarjeta).join("")}</div>
  </section>`;
}

const ver = s => {
  const tieneFuentes = typeof s.imdb === "number" && typeof s.sensacine === "number";
  const badgesNota = tieneFuentes
    ? `<div class="fuentes-nota">
        <span class="fuente-badge">IMDb <strong>${s.imdb.toFixed(1)} / 10</strong></span>
        <span class="fuente-badge">SensaCine <strong>${s.sensacine.toFixed(1)} / 5</strong></span>
        <span class="fuente-badge">Promedio <strong>${s.nota.toFixed(1)} / 10</strong></span>
      </div>`
    : `<div class="fuentes-nota">
        <span class="fuente-badge">Nota CineClub <strong>${s.nota.toFixed(1)} / 10</strong></span>
      </div>`;
  const filasFuentes = tieneFuentes
    ? `<div><span>IMDb</span><strong>${s.imdb.toFixed(1)} / 10</strong></div>
       <div><span>SensaCine</span><strong>${s.sensacine.toFixed(1)} / 5</strong></div>
       <div><span>Promedio CineClub</span><strong>${s.nota.toFixed(1)} / 10</strong></div>
       <small>Promedio de IMDb (/10) y SensaCine (/5 × 2).</small>`
    : `<div><span>Calificación CineClub</span><strong>${s.nota.toFixed(1)} / 10</strong></div>
       <small>Valoración del equipo CineClub.</small>`;
  const parrafosJustificacion = Array.isArray(s.justificacion)
    ? s.justificacion.map(p => `<p>${p}</p>`).join("")
    : `<p>${s.justificacion || ""}</p>`;

  return `
  <section class="hero" id="hero-detalle" style="--h:${s.hue}">
    <img class="hero-backdrop" src="${s.fondoUrl}" alt="" aria-hidden="true"
         onload="this.parentElement.classList.add('con-fondo')" onerror="this.remove()">
    <div class="contenedor hero-grid">${poster(s)}
      <div><a class="volver" href="#series">← Volver a series</a>
        <div class="eti">Reseña de serie</div><h1>${s.titulo}</h1>
        <p class="tagline">“${s.tagline}”</p>
        <div class="meta"><span>${s.anio}</span><span>${tempCorto(s.temporadas)} · ${s.episodios} episodios</span><span>${s.generos.join(" · ")}</span>
          <span class="pill">★ ${s.nota.toFixed(1)} / 10</span></div></div></div></section>
  <div class="contenedor">
    <div class="cols">
      <div><div class="eti">La mirada CineClub</div><h2>Sobre la serie</h2><p>${s.sinopsis}</p>
        <div class="caja"><div class="eti">¿Por qué ${s.nota.toFixed(1)}?</div>
          ${badgesNota}
          ${parrafosJustificacion}
          <p class="veredicto"><strong>Veredicto:</strong> ${s.veredicto}</p></div>
        ${bloqueTrailer(s)}
        <section class="media-bloque" id="bloque-galeria" hidden>
          <div class="eti">Galería</div>
          <h3>Escenas y capítulos</h3>
          <div class="galeria-grid" id="galeria-grid"></div>
        </section>
        ${bloquePrivado()}</div>
      <aside>
        <div class="ficha"><h4>FICHA RÁPIDA</h4>
          <div><span>Formato</span><strong>Serie</strong></div>
          <div><span>Creación</span><strong>${s.creador}</strong></div>
          <div><span>Estreno</span><strong>${s.anio}</strong></div>
          <div><span>Temporadas</span><strong>${tempLargo(s.temporadas)}</strong></div>
          <div><span>Episodios</span><strong>${s.episodios}</strong></div>
          ${filasFuentes}</div>
        <div class="ficha"><h4>DÓNDE VERLA</h4>
          <div class="chips">${s.plataformas.map(p => `<em>${p.nombre} <span>· ${p.modalidad}</span></em>`).join("")}</div>
          <small>La disponibilidad depende de tu región.</small></div>
      </aside></div>
    ${bloqueRelacionadas(s)}
  </div>`;
};

const catalogo = $("catalogo"), detalle = $("detalle");
let yCatalogo = 0, enDetalle = false;

function ruta() {
  cerrarVisor();
  const s = SERIES.find(x => x.id === location.hash.slice(1));
  if (s) {
    if (!enDetalle) yCatalogo = scrollY;
    enDetalle = true; catalogo.hidden = true; detalle.hidden = false;
    detalle.innerHTML = ver(s);
    enlazarTrailer(s);
    enlazarGaleria(s);
    enlazarPrivado(s);
    scrollTo(0, 0); document.title = `${s.titulo} | CineClub`;
  } else {
    detalle.hidden = true; catalogo.hidden = false; document.title = "Series | CineClub";
    if (enDetalle) { enDetalle = false; aplicar(); requestAnimationFrame(() => scrollTo(0, yCatalogo)); }
  }
}
addEventListener("hashchange", ruta);
ruta();

// Menú hamburguesa móvil
const btnBurger = document.getElementById("burger");
const navMenu = document.getElementById("menu");
if (btnBurger && navMenu) {
  btnBurger.addEventListener("click", () => {
    const abierto = navMenu.classList.toggle("abierto");
    btnBurger.setAttribute("aria-expanded", String(abierto));
  });
}

// Acordeón de filtros en móvil
const btnFiltros = document.getElementById("toggle-filtros");
const asideFiltros = document.querySelector(".filtros");
const badgeFiltros = document.getElementById("filtros-badge");

function actualizarBadgeFiltros() {
  if (!badgeFiltros) return;
  const gen = document.querySelector('input[name="genero"]:checked')?.value || "Todos";
  const soloMias = document.getElementById("solo-mias")?.checked;
  if (gen === "Todos" && !soloMias) {
    badgeFiltros.textContent = "Todos";
  } else if (gen !== "Todos" && soloMias) {
    badgeFiltros.textContent = `${gen} · Mi lista`;
  } else if (soloMias) {
    badgeFiltros.textContent = "Mi lista";
  } else {
    badgeFiltros.textContent = gen;
  }
}

if (btnFiltros && asideFiltros) {
  btnFiltros.addEventListener("click", () => {
    if (window.innerWidth > 860) return;
    const abierto = asideFiltros.classList.toggle("abierto");
    btnFiltros.setAttribute("aria-expanded", String(abierto));
  });
  document.querySelectorAll('input[name="genero"], #solo-mias').forEach(el => {
    el.addEventListener("change", actualizarBadgeFiltros);
  });
  const btnLimpiar = document.getElementById("limpiar");
  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => setTimeout(actualizarBadgeFiltros, 0));
  }
  actualizarBadgeFiltros();
}
