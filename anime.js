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

const contador = $("contador");

// Por ahora se muestran todos, ordenados por calificación (los filtros llegan en el siguiente commit)
const lista = [...ANIMES].sort((a, b) => b.nota - a.nota);
contador.textContent = lista.length;
grid.innerHTML = lista.map(tarjeta).join("");
