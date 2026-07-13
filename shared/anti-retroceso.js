// Protección "de buena fe" contra fraude en la evaluación: no hay cuentas ni
// backend, así que esto no es infalible (abrir el enlace en otra pestaña no
// se puede bloquear), pero evita el camino fácil de volver atrás en la misma
// pestaña una vez que la evaluación empezó.
(function () {
  history.pushState(null, "", location.href);
  window.addEventListener("popstate", () => {
    history.pushState(null, "", location.href);
  });

  let evaluacionIniciada = false;

  function marcarInicio() {
    if (evaluacionIniciada) return;
    evaluacionIniciada = true;
    document.querySelectorAll(".enlace-volver").forEach((enlace) => enlace.remove());
  }

  document.addEventListener(
    "change",
    (evento) => {
      if (evento.target.matches('input[type="radio"]')) marcarInicio();
    },
    true
  );

  window.addEventListener("beforeunload", (evento) => {
    if (!evaluacionIniciada) return;
    evento.preventDefault();
    evento.returnValue = "";
  });

  window.addEventListener("evaluacion:enviada", () => {
    evaluacionIniciada = false;
  });
})();
