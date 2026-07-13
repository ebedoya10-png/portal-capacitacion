// Preguntas basadas en Evaluaciones\Evaluacion_Induccion_HACCP_ISC.xlsx
const EVALUACION = {
  id: "haccp",
  titulo: "INGENIO SAN CARLOS | Evaluación de inducción",
  subtitulo: "Plan de Control de Peligros — HACCP y Controles Preventivos (FSMA)",
  notaMinima: 0.8, // 80% = 8 de 10
  preguntas: [
    {
      texto: "¿Qué es el sistema HACCP (APPCC)?",
      opciones: {
        A: "Un análisis de laboratorio que se realiza únicamente al producto terminado.",
        B: "Un sistema preventivo que identifica, evalúa y controla los peligros significativos para la inocuidad.",
        C: "Un programa de mantenimiento de los equipos de la planta."
      },
      correcta: "B",
      justificacion: "HACCP identifica, evalúa y controla los peligros significativos; es preventivo, no una prueba final."
    },
    {
      texto: "¿Por qué el enfoque HACCP controla los peligros durante el proceso y no solo al final?",
      opciones: {
        A: "Porque prevenir en el proceso es más confiable que inspeccionar todo el producto terminado.",
        B: "Porque analizar el producto terminado está prohibido por la ley.",
        C: "Porque así se reduce el número de operarios necesarios."
      },
      correcta: "A",
      justificacion: "El origen (programa espacial) mostró que inspeccionar todo el producto final es inviable; se previene en el proceso."
    },
    {
      texto: "Los tres tipos (familias) de peligro que se controlan en un alimento son:",
      opciones: {
        A: "Eléctrico, mecánico y térmico.",
        B: "Biológico, químico y físico.",
        C: "Visual, sonoro y ambiental."
      },
      correcta: "B",
      justificacion: "Las tres familias de peligro son biológico, químico y físico."
    },
    {
      texto: "¿Qué es un Punto Crítico de Control (PCC)?",
      opciones: {
        A: "Cualquier etapa del proceso donde hay un operario trabajando.",
        B: "Una etapa donde el control es esencial y cuenta con un límite crítico medible.",
        C: "Un punto de la planta donde se almacenan los registros."
      },
      correcta: "B",
      justificacion: "El PCC es una etapa donde el control es esencial y tiene un límite crítico medible."
    },
    {
      texto: "¿Cuál es la diferencia entre un PCC y un PPRO?",
      opciones: {
        A: "El PPRO no es importante y puede omitirse.",
        B: "El PCC tiene un límite crítico exacto; el PPRO se gestiona con criterios y frecuencias, y también protege al consumidor.",
        C: "El PCC aplica solo en oficinas y el PPRO solo en el campo."
      },
      correcta: "B",
      justificacion: "El PCC usa límite crítico exacto; el PPRO usa criterios y frecuencias, pero también protege al consumidor."
    },
    {
      texto: "¿Qué añade el enfoque de controles preventivos de FSMA respecto al HACCP tradicional?",
      opciones: {
        A: "Elimina la necesidad de las buenas prácticas de manufactura (BPM).",
        B: "Reconoce controles de proceso, alérgenos, saneamiento y cadena de suministro.",
        C: "Solo aplica a productos importados a Estados Unidos."
      },
      correcta: "B",
      justificacion: "FSMA amplía HACCP con controles de proceso, alérgenos, saneamiento y cadena de suministro, sobre la base de las BPM."
    },
    {
      texto: "¿Cuál es la diferencia entre una corrección y una acción correctiva?",
      opciones: {
        A: "Son exactamente lo mismo.",
        B: "La corrección es el arreglo inmediato; la acción correctiva además evita que se repita y evalúa el producto afectado.",
        C: "La corrección la hace la gerencia y la acción correctiva el operario."
      },
      correcta: "B",
      justificacion: "Corrección = arreglo inmediato; acción correctiva = evita la recurrencia y evalúa el producto afectado."
    },
    {
      texto: "¿Cuántos PCC y PPRO tiene definidos el plan de control de peligros de ISC?",
      opciones: {
        A: "3 PCC y 4 PPRO.",
        B: "7 PCC y ningún PPRO.",
        C: "1 PCC y 1 PPRO."
      },
      correcta: "A",
      justificacion: "El plan de ISC define 3 PCC y 4 PPRO (7 controles)."
    },
    {
      texto: "En el plan de ISC, los sulfitos se controlan como un PPRO porque representan un peligro de tipo:",
      opciones: {
        A: "Físico (material extraño).",
        B: "Biológico (microorganismos).",
        C: "Químico – alérgeno."
      },
      correcta: "C",
      justificacion: "Los sulfitos son un peligro químico de tipo alérgeno; se controlan como PPRO."
    },
    {
      texto: "Si en la verificación un detector de metales (PCC) NO rechaza uno de los patrones, ¿qué se debe hacer?",
      opciones: {
        A: "Continuar la producción y anotarlo al final del turno.",
        B: "Segregar el producto desde la última verificación correcta y declararlo Producto Potencialmente No Inocuo (PPNI).",
        C: "Apagar el detector y seguir empacando sin dejar registro."
      },
      correcta: "B",
      justificacion: "Ante un patrón no rechazado se segrega el producto desde la última verificación correcta y se declara PPNI."
    }
  ]
};
