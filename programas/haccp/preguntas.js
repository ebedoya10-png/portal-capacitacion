// Preguntas basadas en Temas de capacitacion\HACCP\Contenido_Capacitacion_HACCP_ISC.md
// (Plan de Control de Peligros P-HCP-079 v15, Ingenio San Carlos)
const EVALUACION = {
  id: "haccp",
  titulo: "Plan de Control de Peligros — HACCP y Controles Preventivos (FSMA)",
  subtitulo: "Ingenio San Carlos | Evaluación de inducción",
  notaMinima: 0.8, // 80%
  preguntas: [
    {
      texto: "¿Qué es el sistema HACCP (APPCC)?",
      opciones: {
        A: "Un análisis de laboratorio que se realiza únicamente al producto terminado.",
        B: "Un sistema preventivo que identifica, evalúa y controla los peligros significativos para la inocuidad alimentaria.",
        C: "Un programa de mantenimiento de los equipos de la planta."
      },
      correcta: "B",
      justificacion: "HACCP anticipa el peligro y lo controla en el proceso, en vez de reaccionar analizando solo el producto terminado."
    },
    {
      texto: "Un peligro es cualquier agente con potencial de causar enfermedad o lesión. ¿Cuáles son sus tres familias?",
      opciones: {
        A: "Eléctrico, mecánico y térmico.",
        B: "Biológico, químico (incluye alérgenos) y físico.",
        C: "Visual, sonoro y ambiental."
      },
      correcta: "B",
      justificacion: "Las tres familias de peligro son biológico, químico (incluidos radiológicos y alérgenos) y físico."
    },
    {
      texto: "¿Cuáles son las cuatro familias de controles preventivos que añade el enfoque FSMA sobre el HACCP tradicional?",
      opciones: {
        A: "Proceso, alérgenos, saneamiento y cadena de suministro.",
        B: "Eléctricos, mecánicos, químicos y ambientales.",
        C: "Producción, ventas, logística y mantenimiento."
      },
      correcta: "A",
      justificacion: "FSMA reconoce controles de proceso (típicamente los PCC), alérgenos, saneamiento y cadena de suministro."
    },
    {
      texto: "¿Cuál es la diferencia de fondo entre un PCC y un PPRO?",
      opciones: {
        A: "El PPRO no es importante y puede omitirse.",
        B: "El PCC exige un límite crítico medible; el PPRO se gestiona con criterios de acción y frecuencias, pero es igual de importante.",
        C: "El PCC aplica solo en oficinas y el PPRO solo en campo."
      },
      correcta: "B",
      justificacion: "La diferencia es de mecanismo de control, no de importancia: si falla un PPRO (p. ej. sulfitos), hay igualmente un riesgo real como un alérgeno no declarado."
    },
    {
      texto: "¿Cuántos PCC y PPRO tiene definidos el plan de control de peligros de ISC (P-HCP-079)?",
      opciones: {
        A: "3 PCC y 4 PPRO (7 controles en total).",
        B: "7 PCC y ningún PPRO.",
        C: "1 PCC y 1 PPRO."
      },
      correcta: "A",
      justificacion: "El plan de ISC define 3 PCC (metales en banda, metales en caída libre, conteo de piezas big bag) y 4 PPRO (madurantes, sulfitos, malla no metálica, rejillas magnéticas)."
    },
    {
      texto: "¿En qué etapa del proceso está ubicado el PCC de detección de metales en caída libre?",
      opciones: {
        A: "Empaque industrial (EMI).",
        B: "Almacenamiento y despacho (AYD).",
        C: "Recepción y preparación de caña (RPC)."
      },
      correcta: "A",
      justificacion: "El detector de caída libre está en Empaque industrial, con mayor sensibilidad (1,5/1,2/1,2 mm) que el detector de banda de Almacenamiento y despacho."
    },
    {
      texto: "Sobre el PPRO de sulfitos: ¿cuál es el límite normativo y cuál el criterio interno más estricto de ISC?",
      opciones: {
        A: "Normativo ≤ 10 mg/kg; criterio interno más estricto de 6 mg/kg.",
        B: "Normativo ≤ 6 mg/kg; criterio interno de 10 mg/kg.",
        C: "Normativo ≤ 100 mg/kg; criterio interno de 60 mg/kg."
      },
      correcta: "A",
      justificacion: "El límite normativo (CODEX STAN 1-1985) es 10 mg/kg, pero ISC aplica un criterio interno más estricto de 6 mg/kg."
    },
    {
      texto: "¿Cuál es la fuerza magnética mínima exigida a las rejillas magnéticas (PPRO de retención ferrosa)?",
      opciones: {
        A: "≥ 6.821 Gauss.",
        B: "≥ 682 Gauss.",
        C: "No se exige un valor mínimo, solo inspección visual."
      },
      correcta: "A",
      justificacion: "El criterio de acción de las rejillas magnéticas exige una fuerza magnética mínima de 6.821 Gauss, verificada interna (mensual) y externamente (semestral)."
    },
    {
      texto: "Según la referencia de la FDA (CPG Sec. 555.425) citada en el plan de ISC, ¿qué tamaño de material extraño duro/cortopunzante representa un riesgo para la salud del consumidor?",
      opciones: {
        A: "Mayor a 7 mm.",
        B: "Mayor a 70 mm.",
        C: "Cualquier tamaño, sin excepción."
      },
      correcta: "A",
      justificacion: "La directriz FDA CPG Sec. 555.425 usa el umbral de más de 7 mm como referencia de riesgo para varios controles físicos del plan."
    },
    {
      texto: "¿Qué significa declarar un producto como PPNI?",
      opciones: {
        A: "Que el producto ya fue aprobado para despacho inmediato.",
        B: "Producto Potencialmente No Inocuo: se separa cuando un control se incumple, hasta definir su disposición.",
        C: "Que el producto pertenece a un nuevo lote sin analizar."
      },
      correcta: "B",
      justificacion: "PPNI (Producto Potencialmente No Inocuo) es el producto que se segrega ante una desviación, hasta decidir su disposición: liberación, reproceso o venta a industria no alimentaria."
    },
    {
      texto: "¿Cuál es la diferencia entre una corrección y una acción correctiva?",
      opciones: {
        A: "Son exactamente lo mismo.",
        B: "La corrección es el arreglo inmediato; la acción correctiva además evita que se repita y evalúa el producto afectado.",
        C: "La corrección la hace la gerencia y la acción correctiva el operario."
      },
      correcta: "B",
      justificacion: "Corrección = arreglo inmediato del problema; acción correctiva = además evita la recurrencia y evalúa el producto afectado."
    },
    {
      texto: "En el contexto del plan de ISC, ¿qué es NOVA?",
      opciones: {
        A: "El proveedor externo que certifica el plan HACCP.",
        B: "El aplicativo donde ISC documenta y da seguimiento a los planes de acción.",
        C: "El nombre del laboratorio externo que analiza los sulfitos."
      },
      correcta: "B",
      justificacion: "NOVA es el aplicativo interno de ISC donde se documentan y se les da seguimiento a los planes de acción derivados de las acciones correctivas."
    }
  ]
};
