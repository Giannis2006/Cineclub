// ---------- Menú móvil ----------
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  btnMenu.setAttribute("aria-expanded", abierto);
});

// ---------- Calificación del 1 al 10 ----------
// Cambia estos títulos por los de las reseñas reales del sitio.
const titulos = [
  { id: "frontera-boreal", nombre: "La Frontera Boreal", tipo: "Serie", resumen: "Misterio y ciencia ficción en un lugar aislado." },
  { id: "pelicula-ejemplo", nombre: "Película de ejemplo", tipo: "Película", resumen: "Cambia este texto por la sinopsis corta." },
  { id: "anime-ejemplo", nombre: "Anime de ejemplo", tipo: "Anime", resumen: "Cambia este texto por la sinopsis corta." }
];

const lista = document.getElementById("listaTitulos");

// Lee los votos guardados en el navegador
function leerVotos() {
  try {
    return JSON.parse(localStorage.getItem("cineclubVotos")) || {};
  } catch (e) {
    return {};
  }
}

function guardarVoto(id, nota) {
  const votos = leerVotos();
  votos[id] = nota;
  try {
    localStorage.setItem("cineclubVotos", JSON.stringify(votos));
  } catch (e) {
    // si el navegador no deja guardar, la nota igual se muestra en pantalla
  }
}

function crearTarjeta(titulo) {
  const votos = leerVotos();
  const notaActual = votos[titulo.id];

  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";

  let botones = "";
  for (let n = 1; n <= 10; n++) {
    const clase = n === notaActual ? "elegida" : "";
    botones += `<button type="button" class="${clase}" data-nota="${n}" aria-label="Calificar con ${n}">${n}</button>`;
  }

  tarjeta.innerHTML = `
    <div class="imagen" role="img" aria-label="Imagen de ${titulo.nombre}"></div>
    <div class="cuerpo">
      <h3>${titulo.nombre}</h3>
      <p class="resumen">${titulo.tipo} · ${titulo.resumen}</p>
      <div class="notas">${botones}</div>
      <p class="resumen" data-resultado>${notaActual ? "Tu nota: " + notaActual + " / 10" : "Aún no calificas este título."}</p>
    </div>`;

  tarjeta.querySelectorAll("button").forEach((boton) => {
    boton.addEventListener("click", () => {
      const nota = Number(boton.dataset.nota);
      guardarVoto(titulo.id, nota);
      tarjeta.querySelectorAll("button").forEach((b) => b.classList.remove("elegida"));
      boton.classList.add("elegida");
      tarjeta.querySelector("[data-resultado]").textContent = "Tu nota: " + nota + " / 10";
    });
  });

  return tarjeta;
}

titulos.forEach((t) => lista.appendChild(crearTarjeta(t)));

// ---------- Formulario de contacto ----------
const form = document.getElementById("formContacto");
const exito = document.getElementById("exito");

function mostrarError(campo, idError, mensaje) {
  document.getElementById(idError).textContent = mensaje;
  campo.classList.toggle("invalido", mensaje !== "");
  return mensaje === "";
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  exito.textContent = "";

  const nombre = form.nombre;
  const correo = form.correo;
  const mensaje = form.mensaje;
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const okNombre = mostrarError(nombre, "errNombre",
    nombre.value.trim().length < 2 ? "Escribe tu nombre (mínimo 2 letras)." : "");
  const okCorreo = mostrarError(correo, "errCorreo",
    !patronCorreo.test(correo.value.trim()) ? "Escribe un correo válido, por ejemplo nombre@correo.com." : "");
  const okMensaje = mostrarError(mensaje, "errMensaje",
    mensaje.value.trim().length < 10 ? "El mensaje debe tener al menos 10 caracteres." : "");

  if (okNombre && okCorreo && okMensaje) {
    exito.textContent = "¡Gracias, " + nombre.value.trim() + "! Recibimos tu mensaje.";
    form.reset();
  }
});
