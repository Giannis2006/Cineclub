
const $ = id => document.getElementById(id);
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const horas = m => m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`;
const GEN = ["Aventura","Acción","Ciencia ficción","Comedia","Drama","Fantasía","Animación","Romance","Suspenso / Thriller","Terror / Horror"];
PELICULAS.forEach((p, i) => { p.hue = (i * 47) % 360; p.imagen = `imagenes/peliculas/${p.id}.jpg`; });
function poster(p) {
  return `<div class="poster" style="--h:${p.hue}">
    <span class="tag">PELÍCULA</span><span class="fondo">CV</span>
    <span class="poster-titulo">${p.titulo}</span>
    <img src="${p.imagen}" alt="Póster de ${p.titulo}" loading="lazy"
         onload="this.parentElement.classList.add('con-imagen')" onerror="this.remove()">
  </div>`;
}

const CLAVE = "cineclub-calificaciones";
function leer() { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } }
function escribir(obj) { try { localStorage.setItem(CLAVE, JSON.stringify(obj)); return true; } catch (e) { return false; } }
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


const insignia = p => { const m = leer()["pelicula-" + p.id]; return m ? `<span class="mia">Tu nota: ${m.nota}</span>` : ""; };
const ini = t => t.replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/).filter(w => w.length > 2 || /\d/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase() || t[0];
const tarjeta = p => `<a class="pcard" href="#${p.id}"><div class="pc-img" style="--h:${p.hue}"><img class="pc-foto" src="${p.imagen}" alt="Póster de ${p.titulo}" loading="lazy" onload="this.parentElement.classList.add('con-foto')" onerror="this.remove()"><span class="tag">PELÍCULA</span><span class="pc-nota"><i>★</i> ${p.nota.toFixed(1)}</span><span class="pc-mono">${ini(p.titulo)}</span><div class="pc-tit"><b>${p.titulo}</b><small>${p.anio} · ${horas(p.duracion)}</small></div></div>
<div class="pc-body"><h3>${p.titulo}</h3><p class="pc-meta">${p.anio} · ${horas(p.duracion)} · ${p.director}</p><div class="pc-tags">${p.generos.slice(0, 2).map(x => `<em>${x}</em>`).join("")}${insignia(p)}</div><p class="pc-sin">${p.sinopsis}</p>
<div class="pc-foot"><span>${p.plataformas[0]}${p.plataformas.length > 1 ? " +" + (p.plataformas.length - 1) : ""} · Suscripción</span><span class="ver">Ver reseña →</span></div></div></a>`;
const ver = p => `
  <section class="hero" style="--h:${p.hue}"><div class="contenedor hero-grid">${poster(p)}
    <div><a class="volver" href="#peliculas">← Volver a películas</a>
      <div class="eti">Reseña de película</div><h1>${p.titulo}</h1>
      <div class="meta"><span>${p.anio}</span><span>${horas(p.duracion)}</span><span>${p.generos.join(" · ")}</span>
        <span class="pill">★ ${p.nota.toFixed(1)} / 10</span></div></div></div></section>
  <div class="contenedor cols">
    <div><div class="eti">La mirada CineClub</div><h2>Sobre la película</h2><p>${p.sinopsis}</p>
      <div class="caja"><div class="eti">¿Por qué ${p.nota.toFixed(1)}?</div><p>${p.justificacion}</p></div>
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


const bloqueSim = () => "";

let g = "Todos";
$("chips").innerHTML = ["Todos", ...GEN].map(x => `<button type="button" class="chip${x === "Todos" ? " on" : ""}" data-g="${x}">${x}</button>`).join("");
$("plat").innerHTML = '<option value="Todas">Todas las plataformas</option>' + [...new Set(PELICULAS.flatMap(p => p.plataformas))].sort().map(x => `<option>${x}</option>`).join("");
$("st-total").textContent = PELICULAS.length;
$("st-media").textContent = (PELICULAS.reduce((a, p) => a + p.nota, 0) / PELICULAS.length).toFixed(1);

function aplicar() {
  const q = norm($("q").value.trim()), plat = $("plat").value, o = $("orden").value, mias = $("mias").checked, gu = leer();
  const l = PELICULAS.filter(p => (g === "Todos" || p.generos.includes(g)) && (plat === "Todas" || p.plataformas.includes(plat))
    && norm(p.titulo + " " + p.director + " " + p.plataformas.join(" ")).includes(q) && (!mias || gu["pelicula-" + p.id]));
  l.sort(o === "nota" ? (a, b) => b.nota - a.nota : o === "rec" ? (a, b) => b.anio - a.anio : o === "ant" ? (a, b) => a.anio - b.anio : (a, b) => a.titulo.localeCompare(b.titulo, "es"));
  $("cont").textContent = `Mostrando ${l.length} de ${PELICULAS.length} películas`;
  $("lim").hidden = g === "Todos" && plat === "Todas" && !q && !mias;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.g === g));
  $("grid").innerHTML = l.length ? l.map(tarjeta).join("") : '<p class="vacio">No encontramos películas con esos filtros. Prueba con otro género o búsqueda.</p>';
}
$("chips").onclick = e => { const b = e.target.closest(".chip"); if (b) { g = b.dataset.g; aplicar(); } };
["q", "plat", "orden", "mias"].forEach(i => $(i).addEventListener(i === "q" ? "input" : "change", aplicar));
$("lim").onclick = () => { g = "Todos"; $("q").value = ""; $("plat").value = "Todas"; $("mias").checked = false; aplicar(); };

let y = 0, en = false;
function ruta() {
  const p = PELICULAS.find(x => x.id === location.hash.slice(1));
  if (p) { if (!en) y = scrollY; en = true; $("v-cat").hidden = true; $("v-det").hidden = false; $("v-det").innerHTML = ver(p) + bloqueSim(p); enlazarPrivado(p); scrollTo(0, 0); document.title = `${p.titulo} | CineClub`; }
  else { $("v-det").hidden = true; $("v-cat").hidden = false; document.title = "Películas | CineClub"; if (en) { en = false; aplicar(); requestAnimationFrame(() => scrollTo(0, y)); } }
}
addEventListener("hashchange", ruta); aplicar(); ruta();
