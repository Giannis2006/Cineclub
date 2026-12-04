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

const insignia = () => "";


const pasaMias = () => true;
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
  aplicar();
});
aplicar();

const bloquePrivado = () => "";
const enlazarPrivado = () => {};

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

const catalogo = $("catalogo"), detalle = $("detalle");
let yCatalogo = 0, enDetalle = false;

function ruta() {
  const p = PELICULAS.find(x => x.id === location.hash.slice(1));
  if (p) {
    if (!enDetalle) yCatalogo = scrollY;
    enDetalle = true; catalogo.hidden = true; detalle.hidden = false;
    detalle.innerHTML = ver(p); enlazarPrivado(p);
    scrollTo(0, 0); document.title = `${p.titulo} | CineClub`;
  } else {
    detalle.hidden = true; catalogo.hidden = false; document.title = "Películas | CineClub";
    if (enDetalle) { enDetalle = false; aplicar(); requestAnimationFrame(() => scrollTo(0, yCatalogo)); }
  }
}
addEventListener("hashchange", ruta);
ruta();
