const $ = id => document.getElementById(id);
const grid = $("grid");
const limpio = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

ANIMES.forEach((p, i) => {
  p.hue = (i * 47) % 360;
  p.imagen = `imagenes/${p.id}.jpg`;
});

function poster(p) {
  return `<div class="poster" style="--h:${p.hue}">
    <span class="tag">ANIME</span><span class="fondo">AN</span>
    <span class="poster-titulo">${p.titulo}</span>
    <img src="${p.imagen}" alt="Póster de ${p.titulo}" loading="lazy"
         onload="this.parentElement.classList.add('con-imagen')" onerror="this.remove()">
  </div>`;
}

function tarjeta(p) {
  return `<a class="card" href="#${p.id}">${poster(p)}
    <div class="info">
      <div><h3>${p.titulo}</h3><p>${p.anio} · ${p.generos.slice(0, 2).join(" / ")}</p></div>
      <span class="nota">★ ${p.nota.toFixed(1)}</span>
    </div></a>`;
}

const buscador = $("buscador"), orden = $("orden"), contador = $("contador");

function aplicar() {
  const genero = document.querySelector('input[name="genero"]:checked').value;
  const texto = limpio(buscador.value.trim());
  const lista = ANIMES.filter(p =>
    (genero === "Todos" || p.generos.includes(genero)) &&
    limpio(p.titulo).includes(texto));

  if (orden.value === "calificacion") lista.sort((a, b) => b.nota - a.nota);
  if (orden.value === "recientes") lista.sort((a, b) => b.anio - a.anio);
  if (orden.value === "antiguas") lista.sort((a, b) => a.anio - b.anio);
  if (orden.value === "az") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));

  contador.textContent = lista.length;
  grid.innerHTML = lista.length ? lista.map(tarjeta).join("") : '<p class="vacio">No hay animes con esos filtros.</p>';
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


const ver = p => `
  <section class="hero" style="--h:${p.hue}"><div class="contenedor hero-grid">${poster(p)}
    <div><a class="volver" href="#anime">← Volver a anime</a>
      <div class="eti">Reseña de anime</div><h1>${p.titulo}</h1>
      <div class="meta"><span>${p.anio}</span><span>${p.episodios}</span><span>${p.generos.join(" · ")}</span>
        <span class="pill">★ ${p.nota.toFixed(1)} / 10</span></div></div></div></section>
  <div class="contenedor cols">
    <div><div class="eti">La mirada CineClub</div><h2>Sobre el anime</h2><p>${p.sinopsis}</p>
      <div class="caja"><div class="eti">¿Por qué ${p.nota.toFixed(1)}?</div><p>${p.justificacion}</p></div></div>
    <aside>
      <div class="ficha"><h4>FICHA RÁPIDA</h4>
        <div><span>Formato</span><strong>Anime</strong></div><div><span>Estudio</span><strong>${p.estudio}</strong></div>
        <div><span>Estreno</span><strong>${p.anio}</strong></div><div><span>Episodios</span><strong>${p.episodios}</strong></div>
        <div><span>Calificación</span><strong>${p.nota.toFixed(1)} / 10</strong></div>
        <small>Calificación del equipo.</small></div>
      <div class="ficha"><h4>DÓNDE VERLA</h4><div class="chips">${p.plataformas.map(x => `<em>${x}</em>`).join("")}</div>
        <small>La disponibilidad depende de tu región.</small></div>
    </aside></div>`;

const catalogo = $("catalogo"), detalle = $("detalle");
let yCatalogo = 0, enDetalle = false;

function ruta() {
  const p = ANIMES.find(x => x.id === location.hash.slice(1));
  if (p) {
    if (!enDetalle) yCatalogo = scrollY;
    enDetalle = true; catalogo.hidden = true; detalle.hidden = false;
    detalle.innerHTML = ver(p);
    scrollTo(0, 0); document.title = `${p.titulo} | CineClub`;
  } else {
    detalle.hidden = true; catalogo.hidden = false; document.title = "Anime | CineClub";
    if (enDetalle) { enDetalle = false; aplicar(); requestAnimationFrame(() => scrollTo(0, yCatalogo)); }
  }
}
addEventListener("hashchange", ruta);
ruta();
