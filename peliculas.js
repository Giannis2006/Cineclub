const $ = id => document.getElementById(id);
const grid = $("grid");
const limpio = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const horas = m => `${Math.floor(m / 60)} h ${m % 60} min`;

PELICULAS.forEach((p, i) => {
  p.hue = (i * 47) % 360;
  p.imagen = `imagenes/${p.id}.jpg`;
});

function poster(p) {
  return `<div class="poster" style="--h:${p.hue}">
    <span class="tag">PELÍCULA</span><span class="fondo">CV</span>
    <span class="poster-titulo">${p.titulo}</span>
    <img src="${p.imagen}" alt="Póster de ${p.titulo}" loading="lazy"
         onload="this.parentElement.classList.add('con-imagen')" onerror="this.remove()">
  </div>`;
}

function tarjeta(p) {
  return `<a class="card" href="#${p.id}">${poster(p)}
    <div class="info">
      <div><h3>${p.titulo}</h3><p>${p.anio} · ${p.generos.slice(0, 2).join(" / ")}</p>${insignia(p)}</div>
      <span class="nota">★ ${p.nota.toFixed(1)}</span>
    </div></a>`;
}

const CLAVE = "cineclub-calificaciones";
function leer() { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } }
function escribir(obj) { try { localStorage.setItem(CLAVE, JSON.stringify(obj)); return true; } catch (e) { return false; } }
const insignia = p => { const m = leer()["pelicula-" + p.id]; return m ? `<span class="mia">Tu nota: ${m.nota}</span>` : ""; };
const pasaMias = p => !$("solo-mias").checked || !!leer()["pelicula-" + p.id];


const buscador = $("buscador"), orden = $("orden"), contador = $("contador");

function aplicar() {
  const genero = document.querySelector('input[name="genero"]:checked').value;
  const texto = limpio(buscador.value.trim());
  const lista = PELICULAS.filter(p =>
    (genero === "Todos" || p.generos.includes(genero)) &&
    limpio(p.titulo).includes(texto) && pasaMias(p));

  if (orden.value === "calificacion") lista.sort((a, b) => b.nota - a.nota);
  if (orden.value === "recientes") lista.sort((a, b) => b.anio - a.anio);
  if (orden.value === "antiguas") lista.sort((a, b) => a.anio - b.anio);
  if (orden.value === "az") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));

  contador.textContent = lista.length;
  grid.innerHTML = lista.length ? lista.map(tarjeta).join("") : '<p class="vacio">No hay películas con esos filtros.</p>';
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

function bloquePrivado() {
  return `<div class="privado"><div class="eti">Tu espacio privado</div>
    <h2>Tu calificación y tu reseña</h2><span class="solo">Solo tú ves esto</span>
    <label>Tu calificación: <b id="vnota"></b> / 10 ★ <input type="range" id="rng" min="1" max="10"></label>
    <textarea id="txt" maxlength="500" placeholder="Escribe una nota para recordar qué te pareció…"></textarea>
    <div class="fila"><small id="cont"></small>
      <div><button id="borrar" type="button">Borrar</button><button id="guardar" type="button">Guardar en mi dispositivo</button></div></div>
    <small id="msg">Se guarda solo en este navegador. Nadie más puede verlo.</small></div>`;
}
function enlazarPrivado(p) {
  const clave = "pelicula-" + p.id, m = leer()[clave] || {};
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

function extraerYoutubeId(valor) {
  if (!valor) return "";
  const limpioVal = String(valor).trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(limpioVal)) return limpioVal;
  const match = limpioVal.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function bloqueTrailer(p) {
  const ytId = extraerYoutubeId(p.trailer);
  if (ytId) {
    const thumb = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
    return `<section class="media-bloque">
      <div class="eti">Avance oficial</div>
      <h3>Tráiler</h3>
      <div class="trailer-marco" id="trailer-marco">
        <button type="button" class="trailer-fachada" id="btn-play-trailer" data-yt="${ytId}" aria-label="Reproducir tráiler de ${p.titulo}">
          <img src="${thumb}" alt="Miniatura del tráiler de ${p.titulo}" loading="lazy">
          <div class="trailer-overlay">
            <span class="play-circulo" aria-hidden="true">▶</span>
            <span class="trailer-texto">Reproducir tráiler oficial</span>
            <span class="trailer-sub">${p.titulo} (${p.anio})</span>
          </div>
        </button>
      </div>
      <div class="trailer-pie">
        <a class="trailer-link" href="https://www.youtube.com/watch?v=${ytId}" target="_blank" rel="noopener noreferrer">Abrir en YouTube ↗</a>
      </div>
    </section>`;
  }

  const query = encodeURIComponent(`${p.titulo} ${p.anio} pelicula trailer oficial`);
  return `<section class="media-bloque">
    <div class="eti">Avance oficial</div>
    <h3>Tráiler</h3>
    <a class="trailer-vacio" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">
      <div class="trailer-vacio-izq">
        <span class="play-circulo" aria-hidden="true">▶</span>
        <div>
          <div class="trailer-texto">Ver tráiler de ${p.titulo}</div>
          <div class="trailer-sub">Abre los avances oficiales en YouTube</div>
        </div>
      </div>
      <span class="trailer-cta">Buscar en YouTube ↗</span>
    </a>
  </section>`;
}

function enlazarTrailer(p) {
  const btn = $("btn-play-trailer");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const ytId = btn.dataset.yt;
    const marco = $("trailer-marco");
    marco.innerHTML = `<iframe
      src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0"
      title="Tráiler de ${p.titulo}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen></iframe>`;
  });
}

function bloquePorQue(p) {
  const tieneFuentes = typeof p.imdb === "number" && typeof p.sensacine === "number";
  const badgesNota = tieneFuentes
    ? `<div class="fuentes-nota">
        <span class="fuente-badge">IMDb <strong>${p.imdb.toFixed(1)} / 10</strong></span>
        <span class="fuente-badge">SensaCine <strong>${p.sensacine.toFixed(1)} / 5</strong></span>
        <span class="fuente-badge">Promedio <strong>${p.nota.toFixed(1)} / 10</strong></span>
      </div>`
    : `<div class="fuentes-nota">
        <span class="fuente-badge">Nota CineClub <strong>${p.nota.toFixed(1)} / 10</strong></span>
      </div>`;

  const parrafosHtml = Array.isArray(p.justificacion)
    ? p.justificacion.map(x => `<p>${x}</p>`).join("")
    : `<p>${p.justificacion || ""}</p>`;

  const veredictoHtml = p.veredicto
    ? `<p class="veredicto"><strong>Veredicto:</strong> ${p.veredicto}</p>`
    : "";

  return `<div class="caja">
    <div class="eti">¿Por qué ${p.nota.toFixed(1)}?</div>
    ${badgesNota}
    ${parrafosHtml}
    ${veredictoHtml}
  </div>`;
}

const ver = p => `
  <section class="hero" style="--h:${p.hue}"><div class="contenedor hero-grid">${poster(p)}
    <div><a class="volver" id="btn-volver" href="javascript:void(0)">← Volver a películas</a>
      <div class="eti">Reseña de película</div><h1>${p.titulo}</h1>
      <div class="meta"><span>${p.anio}</span><span>${horas(p.duracion)}</span><span>${p.generos.join(" · ")}</span>
        <span class="pill">★ ${p.nota.toFixed(1)} / 10</span></div></div></div></section>
  <div class="contenedor cols">
    <div><div class="eti">La mirada CineClub</div><h2>Sobre la película</h2><p>${p.sinopsis}</p>
      ${bloquePorQue(p)}
      ${bloqueTrailer(p)}
      ${bloquePrivado()}</div>
    <aside>
      <div class="ficha"><h4>FICHA RÁPIDA</h4>
        <div><span>Formato</span><strong>Película</strong></div><div><span>Director</span><strong>${p.director}</strong></div>
        <div><span>Estreno</span><strong>${p.anio}</strong></div><div><span>Duración</span><strong>${horas(p.duracion)}</strong></div>
        <div><span>Calificación</span><strong>${p.nota.toFixed(1)} / 10</strong></div>
        <small>Calificación del equipo.</small></div>
      <div class="ficha"><h4>DÓNDE VERLA</h4><div class="chips">${p.plataformas.map(x => `<em>${x}</em>`).join("")}</div>
        <small>La disponibilidad depende de tu región.</small></div>
    </aside></div>`;

const catalogo = $("catalogo"), detalle = $("detalle");
let yCatalogo = 0, enDetalle = false;

function ruta() {
  const p = PELICULAS.find(x => x.id === location.hash.slice(1));
  if (p) {
    if (!enDetalle) yCatalogo = scrollY;
    enDetalle = true; catalogo.hidden = true; detalle.hidden = false;
    detalle.innerHTML = ver(p);
    enlazarTrailer(p);
    enlazarPrivado(p);
    const btnVolver = $("btn-volver");
    if (btnVolver) {
      btnVolver.addEventListener("click", (e) => {
        e.preventDefault();
        history.replaceState(null, "", location.pathname + location.search);
        ruta();
      });
    }
    scrollTo(0, 0); document.title = `${p.titulo} | CineClub`;
  } else {
    detalle.hidden = true; catalogo.hidden = false; document.title = "Películas | CineClub";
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
