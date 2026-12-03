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

