// Catálogo de programas del portal. Para agregar un nuevo programa de los 22
// restantes: crear su carpeta en programas/<id>/ (contenido.html, preguntas.js,
// evaluacion.html siguiendo el patrón de programas/haccp/) y agregar aquí su entrada
// con disponible: true.
const TOTAL_PROGRAMAS_PLANEADOS = 23; // 22 programas prerrequisito + el plan HACCP

const PROGRAMAS = [
  {
    id: "haccp",
    nombre: "Plan de Control de Peligros (HACCP / FSMA)",
    descripcion: "Sistema preventivo para identificar, evaluar y controlar los peligros significativos para la inocuidad alimentaria.",
    icono: "🛡️",
    disponible: true,
    rutaContenido: "programas/haccp/contenido.html",
    rutaEvaluacion: "programas/haccp/evaluacion.html"
  }
  // Próximos programas prerrequisito se agregan aquí con el mismo formato,
  // marcando disponible: true cuando su contenido esté listo.
];
