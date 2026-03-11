    /*
    ¿Por qué es útil?
    Evita recargas de página
   Hace que tu index.html funcione como una mini-aplicación dinámica
   Mejora la experiencia del usuario
    
    */ 


// Referencias a secciones
const enlaces = {
  inicioLink: "inicio",
  productosLink: "productos",
  ofertasLink: "ofertas",
  contactoLink: "contacto",
  acercaLink: "acerca"
};

// Mostrar sección correspondiente
function mostrarSeccion(idActiva) {
  document.querySelectorAll(".seccion").forEach(sec => sec.classList.remove("activa"));
  const activa = document.getElementById(idActiva);
  if (activa) activa.classList.add("activa");
}

// Eventos de navegación

 /*Esto hace que cuando haces clic en un enlace
  (Inicio, Contacto, Acerca):
No se recargue la página (e.preventDefault())
Se llame a mostrarSeccion(...) con el ID correspondiente
Se muestre solo esa sección*/ 

for (let id in enlaces) {
  document.getElementById(id).addEventListener("click", (e) => {
    e.preventDefault();
    mostrarSeccion(enlaces[id]);
  });
}

 