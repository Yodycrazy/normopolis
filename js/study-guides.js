// Guías educativas redactadas en palabras propias; no sustituyen los textos oficiales.
const HARMONIZED_CHAPTERS = [
  { number: '4', title: 'Contexto de la organización', summary: 'Comprende el entorno, las partes interesadas y el alcance del sistema de gestión.' },
  { number: '5', title: 'Liderazgo', summary: 'Revisa el compromiso de la dirección, la política y las responsabilidades.' },
  { number: '6', title: 'Planificación', summary: 'Aborda riesgos y oportunidades, objetivos y cambios planificados.' },
  { number: '7', title: 'Apoyo', summary: 'Considera recursos, competencia, comunicación y documentación necesaria.' },
  { number: '8', title: 'Operación', summary: 'Planifica y controla las actividades que permiten cumplir el propósito del sistema.' },
  { number: '9', title: 'Evaluación del desempeño', summary: 'Da seguimiento a resultados mediante medición, auditorías y revisiones.' },
  { number: '10', title: 'Mejora', summary: 'Trata no conformidades, acciones correctivas y mejora continua.' }
];
window.STUDY_GUIDE_CHAPTERS = HARMONIZED_CHAPTERS;

window.STUDY_GUIDES = {
  base: {
    edition: 'Estructura armonizada',
    intro: 'Muchas normas ISO de sistemas de gestión comparten una secuencia común de capítulos. Aprenderla facilita orientarse al estudiar cada norma.',
    keyIdeas: ['Los requisitos de gestión suelen comenzar en el capítulo 4.', 'La secuencia conecta contexto, dirección, planificación, operación, evaluación y mejora.', 'La estructura común no significa que todas las normas tengan requisitos idénticos.'],
    focus: {
      4: 'Define el contexto y los límites del sistema que se estudiará.',
      5: 'Identifica cómo la dirección orienta y respalda el sistema.',
      6: 'Relaciona prioridades con riesgos, oportunidades y objetivos.',
      7: 'Ubica los recursos y conocimientos que hacen posible el trabajo.',
      8: 'Describe cómo se controla la operación propia de cada disciplina.',
      9: 'Observa cómo se comprueba que el sistema logra resultados.',
      10: 'Conecta los hallazgos con acciones correctivas y mejora.'
    },
    practice: 'Explora una norma de las islas e identifica cómo se expresa en ella cada parte de esta estructura.'
  },
  '9001': {
    edition: 'ISO 9001:2026 · referencia indicada en el juego',
    intro: 'Un sistema de gestión de la calidad ayuda a entregar productos y servicios de manera consistente, atender requisitos pertinentes y mejorar los resultados.',
    keyIdeas: ['Enfoque a procesos y ciclo PHVA.', 'Requisitos del cliente y otras partes interesadas pertinentes.', 'Decisiones de mejora basadas en resultados y evidencia.'],
    focus: {
      4: 'Relaciona el contexto, las partes interesadas, el alcance y los procesos de calidad.',
      5: 'Examina el liderazgo, la política y las responsabilidades; considera la cultura de calidad.',
      6: 'Conecta riesgos, oportunidades, objetivos de calidad y cambios planificados.',
      7: 'Revisa competencia, conocimiento, comunicación, recursos e información documentada.',
      8: 'Sigue cómo se determinan requisitos y se controlan diseño, proveedores y producción o servicio.',
      9: 'Busca seguimiento de procesos, satisfacción del cliente, auditorías y revisión directiva.',
      10: 'Analiza cómo se controlan salidas no conformes, se corrigen causas y se mejora.'
    },
    practice: 'En la isla, empieza por el ciclo PHVA y luego aplica lo aprendido en los casos de auditoría.'
  },
  '27001': {
    edition: 'ISO/IEC 27001:2022 · con enmienda climática de 2024',
    intro: 'Un sistema de gestión de seguridad de la información identifica riesgos para la confidencialidad, integridad y disponibilidad, y organiza su tratamiento.',
    keyIdeas: ['La evaluación y el tratamiento del riesgo guían las decisiones.', 'La Declaración de Aplicabilidad explica la selección de controles.', 'El Anexo A es una referencia de controles, no una lista que se aplica automáticamente completa.'],
    focus: {
      4: 'Delimita el alcance del SGSI, sus dependencias y las necesidades pertinentes.',
      5: 'Revisa liderazgo, política de seguridad y responsabilidades sobre el riesgo.',
      6: 'Relaciona evaluación de riesgos, tratamiento, objetivos y Declaración de Aplicabilidad.',
      7: 'Considera competencias, conciencia, comunicación y documentación del SGSI.',
      8: 'Examina la ejecución del tratamiento de riesgos y el control operacional.',
      9: 'Busca medición, auditoría interna y revisión del SGSI por la dirección.',
      10: 'Sigue incidentes o no conformidades hasta la corrección y la mejora.'
    },
    practice: 'Practica el recorrido de una amenaza a un control y la auditoría de DataNube.'
  },
  '14001': {
    edition: 'ISO 14001:2026 · referencia indicada en el juego',
    intro: 'Un sistema de gestión ambiental permite comprender aspectos e impactos, cumplir obligaciones pertinentes y mejorar el desempeño ambiental.',
    keyIdeas: ['Aspecto ambiental e impacto ambiental son conceptos relacionados, pero distintos.', 'El enfoque de ciclo de vida ayuda a considerar etapas bajo influencia de la organización.', 'Prepararse para emergencias ambientales forma parte del control operacional.'],
    focus: {
      4: 'Relaciona contexto, partes interesadas, alcance y condiciones ambientales pertinentes.',
      5: 'Revisa liderazgo, política ambiental y responsabilidades asignadas.',
      6: 'Identifica aspectos e impactos, obligaciones, riesgos, oportunidades y objetivos ambientales.',
      7: 'Considera recursos, competencia, conciencia, comunicación y registros ambientales.',
      8: 'Examina controles operacionales, perspectiva de ciclo de vida y preparación ante emergencias.',
      9: 'Busca seguimiento del desempeño, evaluación de obligaciones, auditorías y revisión.',
      10: 'Conecta incidentes y no conformidades con acciones y mejora del desempeño ambiental.'
    },
    practice: 'Clasifica aspectos e impactos y revisa cómo una organización responde a una inspección.'
  },
  '45001': {
    edition: 'ISO 45001:2018 · con enmienda climática de 2024',
    intro: 'Un sistema de gestión de seguridad y salud en el trabajo ayuda a prevenir lesiones y deterioro de la salud y a proporcionar condiciones de trabajo seguras.',
    keyIdeas: ['La consulta y participación de los trabajadores son fundamentales.', 'Los peligros se identifican y los riesgos se evalúan antes de decidir controles.', 'La jerarquía de controles prioriza medidas más eficaces que depender solo de equipos de protección.'],
    focus: {
      4: 'Examina el contexto laboral, las necesidades de trabajadores y otras partes interesadas, y el alcance.',
      5: 'Observa liderazgo, participación de trabajadores, política y responsabilidades.',
      6: 'Relaciona peligros, evaluación de riesgos, obligaciones y objetivos de seguridad y salud.',
      7: 'Revisa recursos, competencia, toma de conciencia, comunicación y documentación.',
      8: 'Busca controles operacionales, gestión del cambio y preparación ante emergencias.',
      9: 'Comprueba medición, evaluación de cumplimiento, auditorías e información a la dirección.',
      10: 'Sigue incidentes y no conformidades hacia acciones correctivas y mejora.'
    },
    practice: 'Practica la jerarquía de controles y analiza el caso del turno de noche.'
  },
  '22301': {
    edition: 'ISO 22301:2019 · con enmienda climática de 2024',
    intro: 'Un sistema de gestión de continuidad del negocio ayuda a prepararse para interrupciones y a mantener o recuperar actividades prioritarias.',
    keyIdeas: ['El análisis de impacto al negocio ayuda a priorizar actividades y tiempos de recuperación.', 'Las estrategias deben corresponder a prioridades y escenarios de interrupción.', 'Los planes requieren ejercicios, revisión y aprendizaje.'],
    focus: {
      4: 'Delimita el sistema y entiende necesidades de continuidad y dependencias.',
      5: 'Revisa compromiso directivo, política y asignación de responsabilidades.',
      6: 'Planifica acciones ante riesgos y objetivos de continuidad.',
      7: 'Considera recursos, competencias, comunicación y documentación de continuidad.',
      8: 'Conecta análisis de impacto, evaluación de riesgos, estrategias, planes y ejercicios.',
      9: 'Evalúa resultados de ejercicios, auditorías, mediciones y revisión directiva.',
      10: 'Usa interrupciones, pruebas y hallazgos para corregir y mejorar la capacidad de continuidad.'
    },
    practice: 'Prioriza actividades durante una interrupción y revisa el caso de RedVital.'
  },
  '42001': {
    edition: 'ISO/IEC 42001:2023',
    intro: 'Un sistema de gestión de inteligencia artificial organiza la gobernanza, los riesgos y los impactos asociados con desarrollar, proporcionar o utilizar sistemas de IA.',
    keyIdeas: ['El contexto y el uso previsto de la IA importan para valorar impactos.', 'La evaluación de riesgos e impactos ayuda a seleccionar medidas proporcionales.', 'La supervisión y la información documentada apoyan la rendición de cuentas.'],
    focus: {
      4: 'Define el contexto, el alcance del sistema y las partes interesadas relacionadas con IA.',
      5: 'Revisa liderazgo, política de IA y responsabilidades de gobernanza.',
      6: 'Relaciona riesgos, impactos de IA, objetivos y planificación de cambios.',
      7: 'Considera recursos, competencias, conciencia, comunicación y registros.',
      8: 'Examina evaluaciones de impacto y riesgos, y controles durante el ciclo de vida de IA.',
      9: 'Busca seguimiento, medición, auditorías y revisión de la gobernanza de IA.',
      10: 'Usa incidentes, resultados y no conformidades para corregir y mejorar.'
    },
    practice: 'Practica decisiones de gobernanza en el caso del sistema de IA de DecideYa.'
  },
  '50001': {
    edition: 'ISO 50001:2018 · con enmienda climática de 2024',
    intro: 'Un sistema de gestión de energía proporciona una estructura para mejorar sistemáticamente el desempeño energético con datos, objetivos y acciones.',
    keyIdeas: ['La revisión energética identifica usos y oportunidades relevantes.', 'La línea base y los indicadores permiten comparar desempeño con contexto.', 'Medir y analizar datos es esencial para demostrar mejora energética.'],
    focus: {
      4: 'Define el alcance y el contexto que pueden influir en el desempeño energético.',
      5: 'Revisa liderazgo, política energética y responsabilidades.',
      6: 'Relaciona revisión energética, usos significativos, objetivos y planes de acción.',
      7: 'Considera competencias, comunicación, recursos y datos documentados.',
      8: 'Examina controles operacionales y cómo se incorpora energía en diseño y adquisiciones.',
      9: 'Analiza indicadores, líneas base, medición, auditoría y revisión.',
      10: 'Conecta desviaciones y oportunidades con acciones correctivas y mejora del desempeño.'
    },
    practice: 'Explora cómo medir el desempeño energético en el caso de FríoAndino.'
  },
  '37001': {
    edition: 'ISO 37001:2025',
    intro: 'Un sistema de gestión antisoborno ayuda a prevenir, detectar y responder a riesgos de soborno en las actividades y relaciones de una organización.',
    keyIdeas: ['La evaluación del riesgo orienta controles proporcionales.', 'Los canales de reporte y la investigación imparcial apoyan la detección y respuesta.', 'El sistema complementa, pero no sustituye, las leyes aplicables.'],
    focus: {
      4: 'Comprende contexto, partes interesadas, alcance y exposición a riesgos de soborno.',
      5: 'Revisa liderazgo, política antisoborno, cultura y responsabilidades.',
      6: 'Relaciona riesgos de soborno, objetivos y planificación de cambios.',
      7: 'Considera recursos, competencia, comunicación, orientación y documentación.',
      8: 'Examina diligencia debida, controles financieros y no financieros, reportes e investigación.',
      9: 'Busca seguimiento, evaluación de controles, auditorías y revisión directiva.',
      10: 'Conecta incidentes y no conformidades con respuesta, corrección y mejora.'
    },
    practice: 'Aplica el análisis a una alerta en relaciones con terceros y contratos.'
  },
  '19011': {
    edition: 'ISO 19011:2026 · guía de auditoría indicada en el juego',
    intro: 'Esta guía ayuda a planificar y realizar auditorías de sistemas de gestión y a considerar la competencia necesaria. No es una norma de requisitos para certificarse.',
    keyIdeas: ['La auditoría se apoya en principios como integridad, imparcialidad y evidencia.', 'El programa de auditoría se adapta a objetivos, alcance y riesgos.', 'Las conclusiones deben basarse en evidencia verificable y competencia apropiada.'],
    topics: [
      { title: 'Principios de auditoría', summary: 'Usa integridad, presentación imparcial, debido cuidado, confidencialidad, independencia y un enfoque basado en evidencia y riesgos.' },
      { title: 'Programa de auditoría', summary: 'Define objetivos, alcance, recursos, responsabilidades y seguimiento para un conjunto coordinado de auditorías.' },
      { title: 'Realización de auditorías', summary: 'Prepara el trabajo, reúne y verifica evidencia, comunica hallazgos y presenta conclusiones.' },
      { title: 'Competencia de auditores', summary: 'Considera conocimientos, habilidades, conducta y evaluación continua del equipo auditor.' }
    ],
    practice: 'Practica decisiones de auditoría, clasificación de hallazgos y evidencia en el Faro del Auditor.'
  }
};
