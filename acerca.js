// ---------- Menú móvil ----------
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");
btnMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  btnMenu.setAttribute("aria-expanded", abierto);
});

// ---------- Tu diario ----------
// Lee las calificaciones privadas que guardan las páginas de cada título.
// Clave compartida: "cineclub-calificaciones" -> { "anime-id": { nota, texto, fecha } }
const CLAVE = "cineclub-calificaciones";
const TIPOS = {
  pelicula: { nombre: "Película", pagina: "peliculas.html" },
  serie: { nombre: "Serie", pagina: "series.html" },
  anime: { nombre: "Anime", pagina: "anime.html" }
};

function leerCalificaciones() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return datos && typeof datos === "object" && !Array.isArray(datos) ? datos : {};
  } catch (e) {
    return {};
  }
}

function tituloLegible(slug) {
  const texto = slug.replace(/-/g, " ");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function pintarDiario() {
  const datos = leerCalificaciones();
  const lista = document.getElementById("listaDiario");
  const vacio = document.getElementById("diarioVacio");
  lista.textContent = "";

  const entradas = Object.entries(datos)
    .filter(([, v]) => v && Number(v.nota) >= 1 && Number(v.nota) <= 10)
    .sort((a, b) => String(b[1].fecha || "").localeCompare(String(a[1].fecha || "")));

  document.getElementById("statTotal").textContent = entradas.length;
  const suma = entradas.reduce((acc, [, v]) => acc + Number(v.nota), 0);
  document.getElementById("statPromedio").textContent =
    entradas.length ? (suma / entradas.length).toLocaleString("es", { maximumFractionDigits: 1 }) : "—";
  vacio.hidden = entradas.length > 0;

  entradas.forEach(([id, v]) => {
    const corte = id.indexOf("-");
    const prefijo = corte > 0 ? id.slice(0, corte) : "";
    const slug = corte > 0 ? id.slice(corte + 1) : id;
    const tipo = TIPOS[prefijo];

    const item = crear("article", "item");
    item.appendChild(crear("span", "tipo", tipo ? tipo.nombre : "Título"));

    const h3 = crear("h3");
    if (tipo) {
      const enlace = crear("a", "", tituloLegible(slug));
      enlace.href = tipo.pagina + "#" + slug;
      h3.appendChild(enlace);
    } else {
      h3.textContent = tituloLegible(slug);
    }
    item.appendChild(h3);

    const nota = crear("div", "nota", String(v.nota));
    nota.appendChild(crear("small", "", " / 10"));
    item.appendChild(nota);

    if (v.texto) item.appendChild(crear("p", "texto", v.texto));
    if (v.fecha) {
      const f = new Date(v.fecha);
      if (!isNaN(f)) item.appendChild(crear("p", "fecha", "Calificado el " + f.toLocaleDateString("es")));
    }
    lista.appendChild(item);
  });
}

pintarDiario();
// Si calificas en otra pestaña, el diario se actualiza solo
window.addEventListener("storage", (e) => { if (e.key === CLAVE) pintarDiario(); });

// ---------- Formulario de contacto ----------
const CORREO_EQUIPO = "cineclub@ejemplo.com"; // cámbialo por el correo real del equipo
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
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const okNombre = mostrarError(form.nombre, "errNombre",
    form.nombre.value.trim().length < 2 ? "Escribe tu nombre (mínimo 2 letras)." : "");
  const okCorreo = mostrarError(form.correo, "errCorreo",
    !patronCorreo.test(form.correo.value.trim()) ? "Escribe un correo válido, por ejemplo nombre@correo.com." : "");
  const okMensaje = mostrarError(form.mensaje, "errMensaje",
    form.mensaje.value.trim().length < 10 ? "El mensaje debe tener al menos 10 caracteres." : "");

  if (okNombre && okCorreo && okMensaje) {
    // Sin servidor: abrimos el correo del usuario con el mensaje ya escrito
    const asunto = encodeURIComponent("Mensaje desde CineClub de " + form.nombre.value.trim());
    const cuerpo = encodeURIComponent(form.mensaje.value.trim() + "\n\nResponder a: " + form.correo.value.trim());
    window.location.href = "mailto:" + CORREO_EQUIPO + "?subject=" + asunto + "&body=" + cuerpo;
    exito.textContent = "Listo. Se abrió tu aplicación de correo para enviar el mensaje.";
    form.reset();
  }
});


// ---------- Easter egg 1: sala oscura ----------
// Triple clic en el título principal: un foco de luz sigue al cursor.
const titulo = document.getElementById("titulo");
const salirSala = document.getElementById("salirSala");

function moverFoco(e) {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
}
function activarSala(activa) {
  document.body.classList.toggle("sala", activa);
  salirSala.hidden = !activa;
  if (activa) window.addEventListener("pointermove", moverFoco);
  else window.removeEventListener("pointermove", moverFoco);
}
titulo.addEventListener("click", (e) => {
  if (e.detail === 3) activarSala(!document.body.classList.contains("sala"));
});
salirSala.addEventListener("click", () => activarSala(false));

// ---------- Easter egg 2: las puertas ----------
// Escribir "mellon" (amigo en élfico) en cualquier parte de la página.
const puertas = document.getElementById("puertas");
let escrito = "";

function abrirPuertas() {
  puertas.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => puertas.classList.add("abierta")));
  document.getElementById("cerrarPuertas").focus();
}
function cerrarPuertas() {
  puertas.classList.remove("abierta");
  puertas.hidden = true;
}
document.getElementById("cerrarPuertas").addEventListener("click", cerrarPuertas);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarPuertas();
    activarSala(false);
    return;
  }
  const destino = e.target.tagName;
  if (destino === "INPUT" || destino === "TEXTAREA" || e.key.length !== 1) return;
  escrito = (escrito + e.key.toLowerCase()).slice(-6);
  if (escrito === "mellon") {
    escrito = "";
    abrirPuertas();
  }
});


// ---------- Easter egg 3: el chasquido ----------
// Clic en el guantelete del pie: desaparece la mitad de las tarjetas. Otro clic y regresan.
const botonChasquido = document.getElementById("chasquido");
const aviso = document.getElementById("aviso");
const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let desintegrados = [];
let ocupado = false;
let temporizadorAviso;

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 4000);
}

function elegirMitad(selector) {
  const lista = [...document.querySelectorAll(selector)].sort(() => Math.random() - 0.5);
  return lista.slice(0, Math.floor(lista.length / 2));
}

function soltarParticulas(el, retraso) {
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("span");
    p.className = "particula";
    p.style.left = r.left + Math.random() * r.width + "px";
    p.style.top = r.top + Math.random() * r.height + "px";
    document.body.appendChild(p);
    const dx = 60 + Math.random() * 140;
    const dy = -(30 + Math.random() * 110);
    const anim = p.animate(
      [{ transform: "translate(0, 0) scale(1)", opacity: 0.9 }, { transform: "translate(" + dx + "px, " + dy + "px) scale(.2)", opacity: 0 }],
      { duration: 900 + Math.random() * 800, delay: retraso + Math.random() * 300, easing: "ease-out", fill: "backwards" }
    );
    anim.onfinish = () => p.remove();
  }
}

function chasquido() {
  if (ocupado) return;
  ocupado = true;

  if (desintegrados.length === 0) {
    desintegrados = [...elegirMitad(".miembro"), ...elegirMitad(".paso")];
    desintegrados.forEach((el, i) => {
      const retraso = reducir ? 0 : i * 150;
      if (!reducir) soltarParticulas(el, retraso);
      const anim = el.animate(
        [{ opacity: 1, filter: "blur(0)", transform: "none" }, { opacity: 0, filter: "blur(6px)", transform: "translate(40px, -30px) scale(.9)" }],
        { duration: reducir ? 1 : 1300, delay: retraso, fill: "forwards" }
      );
      anim.onfinish = () => { el.classList.add("polvo"); anim.cancel(); };
    });
    mostrarAviso("Perfectamente equilibrado, como todo debe estar");
  } else {
    desintegrados.forEach((el) => {
      el.classList.remove("polvo");
      el.animate([{ opacity: 0, transform: "scale(.95)" }, { opacity: 1, transform: "none" }], { duration: reducir ? 1 : 700 });
    });
    desintegrados = [];
    mostrarAviso("Todo ha vuelto a su lugar");
  }
  setTimeout(() => { ocupado = false; }, reducir ? 100 : 2000);
}
botonChasquido.addEventListener("click", chasquido);
