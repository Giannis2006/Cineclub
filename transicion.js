/* Transición suave al cambiar de página en CineClub */
(function () {
  const estilo = document.createElement("style");
  estilo.textContent = `
    body {
      opacity: 1;
      transition: opacity 0.16s ease-out;
    }
    body.saliendo {
      opacity: 0;
    }
  `;
  document.head.appendChild(estilo);

  document.addEventListener("click", (e) => {
    const enlace = e.target.closest("a[href]");
    if (!enlace) return;
    if (enlace.target === "_blank" || enlace.hasAttribute("download")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const href = enlace.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("javascript:")) return;

    try {
      const destino = new URL(enlace.href, location.href);
      if (destino.origin !== location.origin) return;
      if (destino.pathname === location.pathname && destino.search === location.search) return;

      e.preventDefault();
      document.body.classList.add("saliendo");
      setTimeout(() => {
        location.href = enlace.href;
      }, 130);
    } catch (_) {}
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("saliendo");
  });
})();
