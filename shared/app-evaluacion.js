document.getElementById("titulo").textContent = EVALUACION.titulo;
document.getElementById("subtitulo").textContent = EVALUACION.subtitulo;

if (window.emailjs && EMAILJS_CONFIG.publicKey && !EMAILJS_CONFIG.publicKey.startsWith("TU_")) {
  emailjs.init(EMAILJS_CONFIG.publicKey);
}

const contenedorPreguntas = document.getElementById("preguntas");

EVALUACION.preguntas.forEach((pregunta, indice) => {
  const numero = indice + 1;
  const div = document.createElement("div");
  div.className = "pregunta";
  div.id = `pregunta-${numero}`;

  const opcionesHtml = Object.entries(pregunta.opciones).map(([letra, texto]) => `
    <label class="opcion" data-letra="${letra}">
      <input type="radio" name="pregunta-${numero}" value="${letra}" required>
      <span><strong>${letra}.</strong> ${texto}</span>
    </label>
  `).join("");

  div.innerHTML = `
    <h3><span class="num">${numero}.</span>${pregunta.texto}</h3>
    <div class="opciones">${opcionesHtml}</div>
    <div class="justificacion" hidden></div>
  `;

  contenedorPreguntas.appendChild(div);
});

const formulario = document.getElementById("formEvaluacion");
const mensajeError = document.getElementById("mensajeError");
const seccionResultado = document.getElementById("resultado");
const progresoRelleno = document.getElementById("progresoRelleno");
const progresoTexto = document.getElementById("progresoTexto");

function actualizarProgreso() {
  if (!progresoRelleno || !progresoTexto) return;
  const total = EVALUACION.preguntas.length;
  const respondidas = EVALUACION.preguntas.filter(
    (_, indice) => formulario.querySelector(`input[name="pregunta-${indice + 1}"]:checked`)
  ).length;
  progresoRelleno.style.width = `${(respondidas / total) * 100}%`;
  progresoTexto.textContent = `${respondidas} de ${total} respondidas`;
}

contenedorPreguntas.addEventListener("change", (evento) => {
  const opcionSeleccionada = evento.target.closest(".opcion");
  if (!opcionSeleccionada) return;
  opcionSeleccionada
    .closest(".opciones")
    .querySelectorAll(".opcion")
    .forEach((opcion) => opcion.classList.remove("seleccionada"));
  opcionSeleccionada.classList.add("seleccionada");
  actualizarProgreso();
});

actualizarProgreso();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const respuestas = EVALUACION.preguntas.map((_, indice) => {
    const seleccionada = formulario.querySelector(`input[name="pregunta-${indice + 1}"]:checked`);
    return seleccionada ? seleccionada.value : null;
  });

  if (respuestas.some((r) => r === null)) {
    mensajeError.textContent = "Evaluación incompleta: responde todas las preguntas antes de enviar.";
    mensajeError.hidden = false;
    mensajeError.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  mensajeError.hidden = true;

  let aciertos = 0;
  const detallePreguntas = [];
  EVALUACION.preguntas.forEach((pregunta, indice) => {
    const numero = indice + 1;
    const div = document.getElementById(`pregunta-${numero}`);
    const esCorrecta = respuestas[indice] === pregunta.correcta;
    if (esCorrecta) aciertos++;

    detallePreguntas.push(
      `${numero}. [${esCorrecta ? "Correcta" : "Incorrecta"}] ${pregunta.texto} ` +
      `(Respondió: ${respuestas[indice]}${esCorrecta ? "" : `, correcta: ${pregunta.correcta}`})`
    );

    div.classList.add(esCorrecta ? "correcta" : "incorrecta");

    const opcionSeleccionada = div.querySelector(`.opcion[data-letra="${respuestas[indice]}"]`);
    opcionSeleccionada.classList.add(esCorrecta ? "marca-correcta" : "marca-incorrecta");
    if (!esCorrecta) {
      const opcionCorrecta = div.querySelector(`.opcion[data-letra="${pregunta.correcta}"]`);
      opcionCorrecta.classList.add("marca-correcta");
    }

    const justificacion = div.querySelector(".justificacion");
    justificacion.textContent = `Justificación: ${pregunta.justificacion}`;
    justificacion.hidden = false;

    div.querySelectorAll("input").forEach((input) => (input.disabled = true));
  });

  const puntaje = aciertos / EVALUACION.preguntas.length;
  const aprobado = puntaje >= EVALUACION.notaMinima;
  const estado = aprobado ? "APROBADO" : "REPROBADO";

  const datosEvaluado = {
    nombre: document.getElementById("nombre").value.trim(),
    cargo: document.getElementById("cargo").value.trim(),
    fecha: document.getElementById("fecha").value
  };

  mostrarResultado({ datosEvaluado, aciertos, puntaje, estado, respuestas, detallePreguntas });

  formulario.querySelector(".btn-enviar").disabled = true;
});

function mostrarResultado({ datosEvaluado, aciertos, puntaje, estado, respuestas, detallePreguntas }) {
  seccionResultado.hidden = false;
  seccionResultado.className = `resultado ${estado === "APROBADO" ? "aprobado" : "reprobado"}`;
  seccionResultado.innerHTML = `
    <h2>${estado}</h2>
    <p>Correctas: ${aciertos} de ${EVALUACION.preguntas.length} — Puntaje: <span class="puntaje-numero" id="puntajeNumero">0%</span></p>
    <button type="button" class="btn-descargar" id="btnDescargar">Descargar resultado (CSV)</button>
    <p id="estadoCorreo" class="estado-correo"></p>
  `;
  seccionResultado.scrollIntoView({ behavior: "smooth", block: "start" });

  animarPuntaje(Math.round(puntaje * 100));

  document.getElementById("btnDescargar").addEventListener("click", () => {
    descargarCsv({ datosEvaluado, aciertos, puntaje, estado, respuestas });
  });

  enviarCorreoResultado({ datosEvaluado, aciertos, puntaje, estado, detallePreguntas });

  window.dispatchEvent(new Event("evaluacion:enviada"));
}

function animarPuntaje(valorFinal) {
  const elemento = document.getElementById("puntajeNumero");
  if (!elemento) return;
  const duracionMs = 600;
  const inicio = performance.now();

  function paso(ahora) {
    const avance = Math.min((ahora - inicio) / duracionMs, 1);
    elemento.textContent = `${Math.round(avance * valorFinal)}%`;
    if (avance < 1) requestAnimationFrame(paso);
  }

  requestAnimationFrame(paso);
}

function enviarCorreoResultado({ datosEvaluado, aciertos, puntaje, estado, detallePreguntas }) {
  const estadoCorreo = document.getElementById("estadoCorreo");

  if (!window.emailjs || !EMAILJS_CONFIG.serviceId || EMAILJS_CONFIG.serviceId.startsWith("TU_")) {
    estadoCorreo.textContent = "Envío por correo no configurado (ver emailjs-config.js).";
    return;
  }

  estadoCorreo.textContent = "Enviando resultado por correo...";

  const parametrosPlantilla = {
    programa: EVALUACION.titulo,
    nombre: datosEvaluado.nombre,
    cargo: datosEvaluado.cargo,
    fecha: datosEvaluado.fecha,
    aciertos: aciertos,
    total_preguntas: EVALUACION.preguntas.length,
    puntaje: `${(puntaje * 100).toFixed(0)}%`,
    estado: estado,
    detalle: detallePreguntas.join("\n")
  };

  emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, parametrosPlantilla)
    .then(() => {
      estadoCorreo.textContent = "Resultado enviado por correo al área de capacitación.";
    })
    .catch((error) => {
      estadoCorreo.textContent = "No se pudo enviar el correo. Descarga el CSV como respaldo.";
      console.error("Error EmailJS:", error);
    });
}

function escaparCsv(valor) {
  const texto = String(valor ?? "");
  if (/[",\n]/.test(texto)) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

function descargarCsv({ datosEvaluado, aciertos, puntaje, estado, respuestas }) {
  const encabezados = [
    "Nombre", "Cargo/Area", "Fecha",
    ...EVALUACION.preguntas.map((_, i) => `Pregunta ${i + 1}`),
    "Correctas", "Puntaje (%)", "Estado"
  ];

  const fila = [
    datosEvaluado.nombre, datosEvaluado.cargo, datosEvaluado.fecha,
    ...respuestas,
    aciertos, (puntaje * 100).toFixed(0), estado
  ];

  const csv = [encabezados, fila].map((f) => f.map(escaparCsv).join(",")).join("\n");

  const prefijoArchivo = (EVALUACION.id || "evaluacion").toUpperCase();
  const nombreArchivo = `Resultado_${prefijoArchivo}_${datosEvaluado.nombre.replace(/\s+/g, "_") || "evaluado"}_${datosEvaluado.fecha || "sin_fecha"}.csv`;

  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = nombreArchivo;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
}
