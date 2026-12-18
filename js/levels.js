// Contenido del juego. Para añadir una norma nueva: agrega un objeto a `islands`.
// Tipos de nivel: 'sort' (clasificar), 'order' (ordenar), 'audit' (analizar hallazgos) y 'fishbone' (crear un Ishikawa).
// Los textos son paráfrasis educativas, no reproducen el texto oficial de las normas.
const auditCase = (place, finding, clause, requirement, why, goodEvidence, distractors) => ({
  place,
  evidence: [
    { t: goodEvidence[0], why: 'La evidencia muestra una práctica controlada.' },
    { t: finding, nc: true },
    { t: goodEvidence[1], why: 'La evidencia muestra una práctica controlada.' }
  ],
  options: [
    { c: clause, t: requirement, ok: true, why },
    ...distractors
  ]
});

window.WORLD = {
  islands: [
    {
      id: 'base', code: 'Annex SL', name: 'Puerto Estructura', color: '#ff6b4a', kind: 'lighthouse', x: 160, y: 160,
      what: 'Muchas normas de sistemas de gestión (9001, 14001, 27001, 45001, 22301, 42001, 50001 y 37001) comparten el mismo esqueleto de capítulos. Si aprendes uno, ya conoces la mitad de todas.',
      facts: ['Se llama Estructura Armonizada (antes Annex SL).', 'Los capítulos 1 a 3 son alcance, referencias y términos; los requisitos empiezan en el 4.', '“Debe” es un requisito auditable; “debería” es una recomendación.'],
      levels: [
        {
          type: 'order', title: 'El esqueleto común',
          brief: 'Toda norma de sistema de gestión certificable sigue los mismos capítulos, del 4 al 10. Ordénalos.',
          goal: 'Coloca los capítulos en orden, del 4 al 10.',
          items: [
            { t: 'Contexto de la organización', why: 'Primero entiendes quién eres, tu entorno y tus partes interesadas (cap. 4).' },
            { t: 'Liderazgo', why: 'Luego la dirección se compromete y define la política (cap. 5).' },
            { t: 'Planificación', why: 'Con contexto y liderazgo, planificas riesgos, oportunidades y objetivos (cap. 6).' },
            { t: 'Apoyo', why: 'Recursos, competencia, comunicación y documentos para ejecutar el plan (cap. 7).' },
            { t: 'Operación', why: 'Haces el trabajo de forma controlada (cap. 8).' },
            { t: 'Evaluación del desempeño', why: 'Mides, auditas y la dirección revisa (cap. 9).' },
            { t: 'Mejora', why: 'Corriges lo que falló y mejoras de forma continua (cap. 10).' }
          ],
          lesson: '4 Contexto, 5 Liderazgo, 6 Planificación, 7 Apoyo, 8 Operación, 9 Evaluación, 10 Mejora. Esta secuencia también se aplica a ISO 9001, 14001, 27001, 45001, 22301, 42001, 50001 y 37001: cambia el tema, no el esqueleto.'
        },
        {
          type: 'sort', title: '¿Certificable o guía?',
          brief: 'No todas las normas ISO se certifican. Unas tienen requisitos (“debe”) y otras solo dan directrices (“debería”).',
          goal: 'Clasifica cada norma según si una empresa puede certificarse en ella.',
          bins: [
            { id: 'req', label: 'Certificable', hint: 'Requisitos auditables' },
            { id: 'guia', label: 'Guía', hint: 'Directrices, no certificable' }
          ],
          cards: [
            { t: 'ISO 9001 Calidad', bin: 'req', why: 'ISO 9001 tiene requisitos y es la norma más certificada del mundo.' },
            { t: 'ISO 27001 Seguridad de la información', bin: 'req', why: 'ISO/IEC 27001 es certificable; su “hermana” 27002 es la guía de controles.' },
            { t: 'ISO 14001 Ambiente', bin: 'req', why: 'ISO 14001 contiene requisitos auditables para el sistema de gestión ambiental.' },
            { t: 'ISO 45001 Seguridad y salud en el trabajo', bin: 'req', why: 'ISO 45001 es certificable y reemplazó a OHSAS 18001.' },
            { t: 'ISO 22301 Continuidad del negocio', bin: 'req', why: 'ISO 22301 contiene requisitos certificables para gestionar continuidad.' },
            { t: 'ISO/IEC 42001 Gestión de IA', bin: 'req', why: 'ISO/IEC 42001 establece requisitos para un sistema de gestión de IA.' },
            { t: 'ISO 50001 Gestión de la energía', bin: 'req', why: 'ISO 50001 contiene requisitos certificables para gestionar energía.' },
            { t: 'ISO 37001 Gestión antisoborno', bin: 'req', why: 'ISO 37001 contiene requisitos certificables para prevenir y gestionar soborno.' },
            { t: 'ISO 19011 Auditoría', bin: 'guia', why: 'ISO 19011 son directrices para auditar; nadie se “certifica” en ella.' },
            { t: 'ISO 31000 Gestión del riesgo', bin: 'guia', why: 'ISO 31000 da principios y directrices; no es certificable.' },
            { t: 'ISO 27002 Controles de seguridad', bin: 'guia', why: 'ISO/IEC 27002 explica cómo implementar controles; la certificable es la 27001.' },
            { t: 'ISO 26000 Responsabilidad social', bin: 'guia', why: 'ISO 26000 declara expresamente que no es para certificación.' }
          ],
          lesson: 'Normas de requisitos (9001, 14001, 27001, 45001, 22301, 42001, 50001 y 37001) se certifican. Normas guía (19011, 31000, 27002, 26000…) ayudan a implementarlas. Truco: si dice “debe”, es requisito.'
        }
      ]
    },
    {
      id: '9001', code: 'ISO 9001:2026', name: 'Isla Calidad', color: '#7b5cff', kind: 'factory', x: 160, y: 600,
      what: 'Sistema de gestión de la calidad: que la organización entregue de forma consistente lo que el cliente espera y mejore con el tiempo.',
      facts: ['Versión vigente: ISO 9001:2026, sexta edición, publicada el 16 de septiembre de 2026.', 'Conserva el ciclo PHVA y el enfoque a procesos.', 'El nivel nuevo resume, con paráfrasis educativas, cambios seleccionados frente a la edición 2015.'],
      levels: [
        {
          type: 'sort', title: 'El ciclo PHVA',
          brief: 'ISO 9001 gira alrededor de Planificar, Hacer, Verificar y Actuar. Todos los capítulos auditables, del 4 al 10, tienen su lugar en el ciclo.',
          goal: 'Arrastra cada actividad a la fase del ciclo donde pertenece.',
          layout: 'cycle',
          bins: [
            { id: 'P', label: 'Planificar', hint: 'Cap. 4, 5 y 6', tooltip: 'Capítulo 4: ¿Quiénes somos y para quién trabajamos?\nCapítulo 5: ¿Quién manda y se compromete?\nCapítulo 6: ¿Qué puede salir mal o bien, y qué queremos lograr?' },
            { id: 'H', label: 'Hacer', hint: 'Cap. 7 y 8', tooltip: 'Capítulo 7: ¿Con qué y con quién contamos?\nCapítulo 8: ¿Cómo hacemos el trabajo?' },
            { id: 'V', label: 'Verificar', hint: 'Cap. 9', tooltip: 'Capítulo 9: ¿Cómo sabemos cómo vamos?' },
            { id: 'A', label: 'Actuar', hint: 'Cap. 10', tooltip: 'Capítulo 10: ¿Qué hacemos cuando algo falla?' }
          ],
          cards: [
            { t: 'Analizar las cuestiones internas y externas de la empresa', bin: 'P', why: 'Entender el contexto (cap. 4) es el punto de partida de la planificación.' },
            { t: 'Identificar partes interesadas y sus requisitos', bin: 'P', why: 'Saber qué esperan clientes, reguladores y otros es parte del contexto (cap. 4) y se hace al planificar.' },
            { t: 'Definir el alcance del sistema de calidad', bin: 'P', why: 'El alcance delimita qué se va a planificar y auditar (cap. 4).' },
            { t: 'Establecer y comunicar la política de la calidad', bin: 'P', why: 'La dirección fija la política al planificar el sistema (cap. 5).' },
            { t: 'Asignar roles, responsabilidades y autoridades', bin: 'P', why: 'El liderazgo (cap. 5) define quién hace qué antes de ejecutar.' },
            { t: 'Definir objetivos de calidad medibles', bin: 'P', why: 'Los objetivos de calidad se establecen al planificar (6.2).' },
            { t: 'Identificar riesgos y oportunidades', bin: 'P', why: 'Abordar riesgos y oportunidades es planificación (6.1).' },
            { t: 'Producir según instrucciones controladas', bin: 'H', why: 'Producción y provisión del servicio es operación (8.5).' },
            { t: 'Capacitar al personal', bin: 'H', why: 'La competencia es un recurso de apoyo para ejecutar (7.2).' },
            { t: 'Controlar documentos y registros', bin: 'H', why: 'La información documentada es un recurso de apoyo para ejecutar (7.5).' },
            { t: 'La dirección revisa el desempeño del sistema', bin: 'V', why: 'La revisión por la dirección es evaluación del desempeño (9.3).' },
            { t: 'Hacer una auditoría interna', bin: 'V', why: 'Auditar es verificar si el sistema funciona (9.2).' },
            { t: 'Medir la satisfacción del cliente', bin: 'V', why: 'Seguimiento y medición es verificación (9.1.2).' },
            { t: 'Eliminar la causa raíz de una no conformidad', bin: 'A', why: 'La acción correctiva pertenece a mejora (10.2).' },
            { t: 'Implementar mejoras a partir de los resultados', bin: 'A', why: 'Mejorar continuamente es actuar (10.1 en la edición 2026).' }
          ],
          lesson: 'Planificar = cap. 4, 5 y 6. Hacer = cap. 7 y 8. Verificar = cap. 9. Actuar = cap. 10. Ojo de auditor: en la figura oficial de ISO 9001 el liderazgo (cap. 5) se dibuja en el centro porque impulsa todas las fases, y el contexto (cap. 4) es la entrada del ciclo. Los dos son tan auditables como el resto.'
        },
        {
          type: 'audit', title: 'Primera auditoría: Envases del Norte',
          progressKey: '9001-audit-2026',
          lives: 5,
          brief: 'Eres auditor interno de Envases del Norte. Resuelve 20 casos basados en ISO 9001:2026; cada error te cuesta una vida.',
          goal: 'Encuentra la evidencia del incumplimiento y elige el requisito. Si pierdes las 5 vidas, tendrás que empezar de nuevo.',
          cases: [
            {
              place: 'Contexto climático',
              evidence: [
                { t: 'La organización analiza si las olas de calor pueden afectar sus materias primas y la continuidad del proceso.', why: 'El tema climático se considera dentro del contexto.' },
                { t: 'El equipo identifica que el calor extremo puede afectar la resina, pero declara que el clima no es pertinente sin analizar ni justificar esa conclusión.', nc: true },
                { t: 'El registro de contexto se revisa cuando cambian las condiciones del entorno.', why: 'Revisar el contexto ayuda a detectar cambios que pueden afectar los resultados del sistema.' }
              ],
              options: [
                { c: '4.1', t: 'Comprensión de la organización y su contexto', ok: true, why: 'El contexto debe determinar si el cambio climático es un asunto pertinente. La enmienda de 2024 ya había incorporado esta consideración.' },
                { c: '4.2', t: 'Necesidades y expectativas de las partes interesadas', why: 'Aquí el problema es cómo se evaluó un asunto del contexto, no la selección de requisitos de partes interesadas.' },
                { c: '6.1.2', t: 'Acciones para abordar riesgos', why: 'La brecha ocurre antes de planificar acciones: la pertinencia del clima se descartó sin análisis del contexto.' }
              ]
            },
            {
              place: 'Requisitos de clientes y reguladores',
              evidence: [
                { t: 'La matriz registra necesidades de clientes, autoridades y distribuidores relevantes.', why: 'La organización identificó partes interesadas y sus necesidades.' },
                { t: 'La matriz lista requisitos de etiquetado de un cliente, pero no define si el sistema de calidad los abordará ni quién lo hará.', nc: true },
                { t: 'Los responsables revisan los requisitos registrados cuando hay cambios en contratos o reglamentos.', why: 'La revisión permite mantener vigentes las necesidades y expectativas pertinentes.' }
              ],
              options: [
                { c: '4.2', t: 'Necesidades y expectativas de las partes interesadas', ok: true, why: 'La edición 2026 explicita que la organización determine cuáles requisitos pertinentes serán abordados por el sistema de calidad.' },
                { c: '8.2.2', t: 'Determinación de los requisitos para los productos y servicios', why: 'Este caso trata de decidir qué requisitos de partes interesadas aborda el sistema, no de revisar un pedido específico.' },
                { c: '9.3.2', t: 'Entradas de la revisión por la dirección', why: 'La revisión considera cambios en estas necesidades, pero no sustituye su determinación dentro del contexto.' }
              ]
            },
            {
              place: 'Alcance del sistema',
              evidence: [
                { t: 'El alcance indica que se fabrican y distribuyen empaques para alimentos en la planta del Norte.', why: 'El alcance describe los productos y las ubicaciones incluidos.' },
                { t: 'La empresa también instala líneas de empaque para clientes, pero ese servicio no aparece en el alcance ni se justifica su exclusión.', nc: true },
                { t: 'El alcance está disponible como información documentada para clientes y auditores.', why: 'El alcance debe mantenerse disponible como información documentada.' }
              ],
              options: [
                { c: '4.3', t: 'Determinación del alcance del sistema de gestión de calidad', ok: true, why: 'El alcance debe reflejar los tipos de productos y servicios cubiertos y justificar los requisitos que se consideren no aplicables.' },
                { c: '4.4', t: 'Sistema de gestión de calidad y sus procesos', why: 'Los procesos del sistema se describen en 4.4; el hallazgo es que el alcance omite un servicio prestado.' },
                { c: '8.3', t: 'Diseño y desarrollo', why: 'El diseño puede aplicar al servicio, pero el alcance incompleto se trata en 4.3.' }
              ]
            },
            {
              place: 'Comportamiento de la dirección',
              evidence: [
                { t: 'La dirección revisa tendencias de defectos con los equipos y reconoce a quienes detienen una línea para evitar entregar producto dudoso.', why: 'Las acciones de liderazgo refuerzan la cultura de calidad.' },
                { t: 'Los supervisores reciben premios por volumen y se les pide ocultar defectos para no afectar la meta mensual.', nc: true },
                { t: 'La gerencia analiza resultados y asigna responsables para corregir problemas repetidos.', why: 'La dirección demuestra seguimiento a los resultados del sistema.' }
              ],
              options: [
                { c: '5.1.1', t: 'Liderazgo y compromiso', ok: true, why: 'La edición 2026 hace explícita la responsabilidad de la alta dirección de promover una cultura de calidad y un comportamiento ético.' },
                { c: '6.2', t: 'Objetivos de calidad y planificación para lograrlos', why: 'Las metas pueden influir, pero el hallazgo es el comportamiento que la dirección fomenta.' },
                { c: '7.3', t: 'Toma de conciencia', why: 'La toma de conciencia es para las personas; aquí la dirección está promoviendo prácticas contrarias a la calidad y la ética.' }
              ]
            },
            {
              place: 'Política de calidad',
              evidence: [
                { t: 'La política está disponible en los tableros y en el portal interno.', why: 'La política se encuentra comunicada y disponible.' },
                { t: 'Los operarios conocen la política, pero los supervisores indican que no hace falta seguirla durante los turnos con retrasos.', nc: true },
                { t: 'La dirección revisa la política cuando cambia la estrategia del negocio.', why: 'La política se revisa para confirmar que sigue siendo apropiada.' }
              ],
              options: [
                { c: '5.2.2', t: 'Comunicación de la política de calidad', ok: true, why: 'Además de comunicarse, la política debe ponerse en práctica, entenderse y seguirse dentro de la organización.' },
                { c: '5.1.1', t: 'Liderazgo y compromiso', why: 'El liderazgo es relevante, pero la brecha concreta es que la política comunicada no se sigue en el trabajo.' },
                { c: '7.5.3', t: 'Control de la información documentada', why: 'El documento está disponible; el problema es su aplicación, no su control.' }
              ]
            },
            {
              place: 'Cambio del sistema de planificación',
              evidence: [
                { t: 'Antes de migrar al nuevo sistema, se revisan riesgos, responsabilidades y controles para conservar la trazabilidad.', why: 'La organización considera los efectos del cambio en el sistema de calidad.' },
                { t: 'La migración se programó sin acordar quién mantendrá los controles de liberación ni cómo evitar interrupciones en los procesos.', nc: true },
                { t: 'Los responsables del proceso participan en la planificación y validación del cambio.', why: 'Involucrar a los responsables ayuda a mantener la integridad del sistema durante los cambios.' }
              ],
              options: [
                { c: '5.3', t: 'Roles, responsabilidades y autoridades', ok: true, why: 'La dirección debe asignar responsabilidades para asegurar que el sistema se mantenga íntegro cuando se planifican e implementan cambios.' },
                { c: '6.3', t: 'Planificación de los cambios', why: 'La planificación del cambio también aplica, pero el hallazgo es que no se asignó quién mantendrá la integridad del sistema.' },
                { c: '7.1.3', t: 'Infraestructura', why: 'El software es parte de la infraestructura, pero el caso señala responsabilidades y continuidad del sistema.' }
              ]
            },
            {
              place: 'Riesgo de interrupción de resina',
              evidence: [
                { t: 'El equipo identifica proveedores únicos y analiza el efecto de una interrupción prolongada.', why: 'El riesgo está determinado y analizado.' },
                { t: 'El registro solo enumera “falta de resina”; no estima su impacto ni evalúa si las acciones previstas reducirían el riesgo.', nc: true },
                { t: 'Las acciones para riesgos se integran en compras y se revisa si son eficaces.', why: 'Las acciones se integran en los procesos y se evalúa su eficacia.' }
              ],
              options: [
                { c: '6.1.2', t: 'Acciones para abordar riesgos', ok: true, why: 'Los riesgos se determinan, analizan y evalúan por separado; se planifican acciones y se comprueba su eficacia.' },
                { c: '6.1.3', t: 'Acciones para abordar oportunidades', why: 'La evidencia trata de una amenaza a los resultados, no de una oportunidad.' },
                { c: '8.4', t: 'Control de los proveedores externos', why: 'El proveedor puede ser parte de la respuesta, pero el registro incompleto de riesgos corresponde a planificación.' }
              ]
            },
            {
              place: 'Oportunidad de reducir desperdicio',
              evidence: [
                { t: 'Se prueba un ajuste de corte que podría reducir sobrantes y se miden los resultados del piloto.', why: 'La oportunidad se prueba y sus resultados se evalúan.' },
                { t: 'La propuesta de automatizar el corte está anotada como oportunidad, pero no se analiza, no se asignan acciones ni se revisa su eficacia.', nc: true },
                { t: 'El equipo prioriza oportunidades según el contexto y los resultados que busca el sistema.', why: 'Las oportunidades se evalúan de acuerdo con el contexto y los resultados previstos.' }
              ],
              options: [
                { c: '6.1.3', t: 'Acciones para abordar oportunidades', ok: true, why: 'La edición 2026 separa las oportunidades de los riesgos y pide determinarlas, analizarlas, evaluarlas, planificar acciones y revisar su eficacia.' },
                { c: '6.1.2', t: 'Acciones para abordar riesgos', why: 'La propuesta busca un resultado favorable; es una oportunidad, no un riesgo.' },
                { c: '10.1', t: 'Mejora continua', why: 'La mejora puede ser el resultado, pero el incumplimiento descrito es no evaluar ni planificar la oportunidad.' }
              ]
            },
            {
              place: 'Reubicación de la línea de empaque',
              evidence: [
                { t: 'El plan incluye recursos, comunicación a los turnos, criterios para medir resultados y una revisión posterior.', why: 'El cambio se comunica, se evalúa y se revisan sus resultados.' },
                { t: 'La línea se reubica de noche y nadie define cómo informar a los turnos afectados ni cómo verificar que el cambio logró lo esperado.', nc: true },
                { t: 'La organización conserva los registros de validación y las acciones acordadas.', why: 'La información de los resultados y acciones del cambio se mantiene disponible.' }
              ],
              options: [
                { c: '6.3', t: 'Planificación de los cambios', ok: true, why: 'La planificación reforzada incluye cómo comunicar el cambio, cómo evaluar si funcionó y cómo revisar sus resultados.' },
                { c: '8.5.6', t: 'Control de los cambios en la producción', why: 'Ese requisito aplica a cambios de producción; aquí falta planificar la reubicación antes de implementarla.' },
                { c: '7.1.3', t: 'Infraestructura', why: 'La instalación es infraestructura, pero la brecha es cómo se planificó el cambio.' }
              ]
            },
            {
              place: 'Ambiente del área de inspección',
              evidence: [
                { t: 'Se revisan iluminación, ruido y ergonomía en el área donde se inspeccionan los empaques.', why: 'Los factores físicos del ambiente de trabajo se consideran.' },
                { t: 'El equipo no reporta defectos porque su supervisor ridiculiza a quien detiene la línea, y la organización no evalúa ese factor del ambiente de trabajo.', nc: true },
                { t: 'Los trabajadores pueden detener el proceso y comunicar dudas de calidad sin represalias.', why: 'Un entorno que permite reportar problemas apoya la calidad y el comportamiento ético.' }
              ],
              options: [
                { c: '7.1.4', t: 'Ambiente para la operación de los procesos', ok: true, why: 'El ambiente incluye factores sociales y psicológicos; la edición 2026 aclara que la cultura de calidad y la conducta ética pueden influir en ellos.' },
                { c: '7.1.3', t: 'Infraestructura', why: 'El hallazgo no se refiere a equipos o instalaciones, sino al entorno social que afecta el trabajo.' },
                { c: '5.1.1', t: 'Liderazgo y compromiso', why: 'El liderazgo influye, pero la evidencia señala que no se evaluó un factor del ambiente de trabajo.' }
              ]
            },
            {
              place: 'Conocimiento del proceso de impresión',
              evidence: [
                { t: 'Los ajustes críticos se documentan y se comparten durante el relevo de turno.', why: 'El conocimiento se conserva y se comparte.' },
                { t: 'Solo una persona conoce la mezcla correcta de tintas; su ausencia dejó al equipo sin poder cumplir los resultados previstos.', nc: true },
                { t: 'La capacitación y las lecciones de reclamos se incorporan a las instrucciones vigentes.', why: 'El conocimiento útil se aplica y se mantiene disponible.' }
              ],
              options: [
                { c: '7.1.6', t: 'Conocimientos de la organización', ok: true, why: 'El conocimiento necesario debe conservarse, aplicarse y compartirse para apoyar los resultados previstos del sistema.' },
                { c: '7.2', t: 'Competencia', why: 'La competencia individual puede ser relevante, pero falta gestionar el conocimiento de la organización.' },
                { c: '7.5.3', t: 'Control de la información documentada', why: 'El problema no es un documento mal controlado, sino que el saber depende de una sola persona.' }
              ]
            },
            {
              place: 'Inducción de personal nuevo',
              evidence: [
                { t: 'La inducción cubre cómo reportar un defecto y cuándo detener una operación.', why: 'El personal conoce acciones que contribuyen a la calidad.' },
                { t: 'Los nuevos inspectores no saben qué conducta ética se espera cuando un gerente pide liberar un lote dudoso.', nc: true },
                { t: 'La organización verifica que las personas entiendan cómo contribuye su trabajo a los resultados de calidad.', why: 'La toma de conciencia se comprueba en el trabajo.' }
              ],
              options: [
                { c: '7.3', t: 'Toma de conciencia', ok: true, why: 'La edición 2026 incorpora la conciencia sobre la cultura de calidad y el comportamiento ético que la organización espera.' },
                { c: '7.2', t: 'Competencia', why: 'El caso no trata de la habilidad para inspeccionar, sino de conocer la conducta esperada.' },
                { c: '5.2.2', t: 'Comunicación de la política de calidad', why: 'La política se comunica, pero falta crear conciencia sobre la cultura y la conducta esperadas.' }
              ]
            },
            {
              place: 'Comunicación ante falta de suministro',
              evidence: [
                { t: 'El plan define quién avisa a los clientes, qué alternativas ofrece y por qué canal informa ante una interrupción.', why: 'La comunicación de contingencia con clientes está preparada.' },
                { t: 'Un proveedor anunció retrasos y Envases del Norte no tenía un método para informar a los clientes de los pedidos afectados.', nc: true },
                { t: 'Las consultas de clientes se registran y se escalan al responsable correspondiente.', why: 'Las comunicaciones habituales tienen un responsable y seguimiento.' }
              ],
              options: [
                { c: '8.2.1', t: 'Comunicación con el cliente', ok: true, why: 'La comunicación de contingencia considera qué hacer con los clientes si se interrumpe el suministro.' },
                { c: '8.4.1', t: 'Control de los procesos, productos y servicios suministrados externamente', why: 'El proveedor puede causar la interrupción; la brecha observada es la comunicación con el cliente.' },
                { c: '9.1.2', t: 'Satisfacción del cliente', why: 'La satisfacción se evalúa, pero aquí falta un plan de comunicación ante una contingencia.' }
              ]
            },
            {
              place: 'Evaluación de proveedor de transporte',
              evidence: [
                { t: 'El contrato describe cómo el transportista avisará a los clientes y cómo Envases del Norte revisará su desempeño.', why: 'Las expectativas y el seguimiento del proveedor están definidos.' },
                { t: 'El proveedor entrega tarde de forma repetida, pero no hay criterios para vigilar su desempeño ni se verifica el servicio cuando hace falta.', nc: true },
                { t: 'Los requisitos de compra se comunican al proveedor antes de confirmar el servicio.', why: 'Los requisitos externos se comunican antes de la contratación.' }
              ],
              options: [
                { c: '8.4.3', t: 'Información para los proveedores externos', ok: true, why: 'Los requisitos al proveedor incluyen cómo se controlará y supervisará su desempeño y cómo se verificará el servicio.' },
                { c: '8.2.1', t: 'Comunicación con el cliente', why: 'El cliente puede verse afectado, pero la evidencia es sobre requisitos y control del proveedor.' },
                { c: '7.5.3', t: 'Control de la información documentada', why: 'El hallazgo es que no se controla el desempeño externo, no que falte archivar un documento.' }
              ]
            },
            {
              place: 'Diseño de un nuevo empaque',
              evidence: [
                { t: 'El equipo revisa los datos de uso del cliente y los requisitos regulatorios antes de cerrar las entradas de diseño.', why: 'Las entradas se revisan para que sean adecuadas.' },
                { t: 'El diseño comenzó con requisitos contradictorios y sin datos de desempeño, y nadie comprobó que las entradas fueran completas y claras.', nc: true },
                { t: 'Los cambios de diseño se revisan y validan antes de aprobar el empaque final.', why: 'Los cambios de diseño se controlan antes de su aprobación.' }
              ],
              options: [
                { c: '8.3.3', t: 'Entradas para el diseño y desarrollo', ok: true, why: 'Las entradas deben ser completas, claras y adecuadas; la edición 2026 reconoce que pueden precisarse durante un diseño iterativo.' },
                { c: '8.3.4', t: 'Controles del diseño y desarrollo', why: 'Los controles son importantes, pero la brecha está en la calidad de las entradas iniciales.' },
                { c: '8.5.6', t: 'Control de los cambios en la producción', why: 'El hallazgo aparece antes de la producción, durante la definición de entradas de diseño.' }
              ]
            },
            {
              place: 'Cambio de parámetros en producción',
              evidence: [
                { t: 'El cambio de temperatura de sellado se revisó, aprobó y dejó con acciones de seguimiento registradas.', why: 'La autorización y el seguimiento del cambio están documentados.' },
                { t: 'Un operador modificó la velocidad de sellado; el registro no indica quién autorizó el cambio ni qué seguimiento se realizó.', nc: true },
                { t: 'Los parámetros aprobados están disponibles en la instrucción del puesto.', why: 'La información de trabajo vigente está disponible.' }
              ],
              options: [
                { c: '8.5.6', t: 'Control de los cambios en la producción', ok: true, why: 'El registro de cambios debe mostrar quién los autorizó y las acciones de seguimiento, además de los resultados de revisión.' },
                { c: '6.3', t: 'Planificación de los cambios', why: 'La planificación ocurre antes del cambio; la evidencia aquí es el registro de un cambio ya realizado en producción.' },
                { c: '7.5.3', t: 'Control de la información documentada', why: 'El registro existe, pero no contiene los datos de autorización y seguimiento requeridos.' }
              ]
            },
            {
              place: 'Programa de auditoría interna',
              evidence: [
                { t: 'Para cada auditoría se definen objetivos, criterios, alcance y responsable.', why: 'El programa define qué busca cada auditoría y cómo se realizará.' },
                { t: 'El calendario enumera fechas, áreas y criterios, pero no define los objetivos de las auditorías individuales.', nc: true },
                { t: 'Los resultados se informan a los responsables de las áreas auditadas.', why: 'Los resultados llegan a quienes pueden actuar sobre ellos.' }
              ],
              options: [
                { c: '9.2.2', t: 'Programa de auditoría interna', ok: true, why: 'La edición 2026 separa el programa de auditoría y pide establecer objetivos para cada auditoría, junto con criterios y alcance.' },
                { c: '9.1.3', t: 'Análisis y evaluación', why: 'El análisis usa resultados; el hallazgo es que faltan objetivos en la planificación de auditorías.' },
                { c: '5.3', t: 'Roles, responsabilidades y autoridades', why: 'Hay responsables asignados; falta definir qué pretende lograr cada auditoría.' }
              ]
            },
            {
              place: 'Revisión por la dirección',
              evidence: [
                { t: 'La dirección revisa cambios recientes en expectativas de clientes y autoridades relevantes.', why: 'Los cambios en las partes interesadas se consideran en la revisión.' },
                { t: 'El acta de revisión no incluye cambios en las necesidades y expectativas de partes interesadas relevantes para el sistema.', nc: true },
                { t: 'La gerencia revisa el avance de acciones acordadas en reuniones anteriores.', why: 'El seguimiento de acuerdos es una entrada útil para la revisión.' }
              ],
              options: [
                { c: '9.3.2', t: 'Entradas de la revisión por la dirección', ok: true, why: 'La edición 2026 añade como entrada los cambios en las necesidades y expectativas de las partes interesadas relevantes.' },
                { c: '4.2', t: 'Necesidades y expectativas de las partes interesadas', why: 'El contexto debe determinar esas necesidades; este hallazgo específico es que no se revisaron los cambios durante la revisión por la dirección.' },
                { c: '9.3.3', t: 'Salidas de la revisión por la dirección', why: 'Las salidas son decisiones y acciones; el dato omitido debía analizarse como entrada.' }
              ]
            },
            {
              place: 'Evaluación de acciones',
              evidence: [
                { t: 'El informe compara resultados antes y después de las acciones para reducir errores de etiquetado.', why: 'La eficacia de las acciones se evalúa con resultados.' },
                { t: 'El informe registra acciones sobre riesgos y oportunidades, pero no revisa si fueron eficaces.', nc: true },
                { t: 'Los resultados del seguimiento alimentan el análisis periódico del sistema.', why: 'El seguimiento y el análisis se usan para evaluar el desempeño.' }
              ],
              options: [
                { c: '9.1.3', t: 'Análisis y evaluación', ok: true, why: 'La evaluación del desempeño ahora distingue la eficacia de las acciones tomadas para abordar riesgos y oportunidades.' },
                { c: '6.1.2', t: 'Acciones para abordar riesgos', why: 'Este capítulo trata de planificar acciones; el hallazgo es que no se evaluó su eficacia.' },
                { c: '6.1.3', t: 'Acciones para abordar oportunidades', why: 'El problema alcanza tanto riesgos como oportunidades y está en la evaluación de resultados.' }
              ]
            },
            {
              place: 'Plan de mejora del sistema',
              evidence: [
                { t: 'La revisión de quejas y datos de proceso identifica oportunidades y asigna acciones para mejorar el servicio y prevenir efectos no deseados.', why: 'Los datos y la revisión impulsan oportunidades de mejora.' },
                { t: 'Las reuniones muestran errores repetidos, pero el equipo no usa esos resultados para identificar ni poner en práctica mejoras.', nc: true },
                { t: 'Las acciones correctivas eliminan causas de no conformidades detectadas.', why: 'Las no conformidades se atienden mediante acciones correctivas.' }
              ],
              options: [
                { c: '10.1', t: 'Mejora continua', ok: true, why: 'La mejora continua se ubica en 10.1 y debe usar resultados de seguimiento, análisis y revisión por la dirección para identificar y aplicar mejoras.' },
                { c: '10.2', t: 'No conformidad y acción correctiva', why: 'La acción correctiva responde a una no conformidad; el hallazgo es que no se impulsa la mejora continua a partir de los datos.' },
                { c: '9.1.3', t: 'Análisis y evaluación', why: 'El análisis debe aportar información, pero la brecha es no convertirla en oportunidades de mejora.' }
              ]
            }
          ],
          lesson: 'Un hallazgo sólido une evidencia y requisito. En ISO 9001:2026 pon atención a la cultura de calidad y el comportamiento ético, a la separación entre riesgos y oportunidades, a la comunicación y eficacia de los cambios, y a la nueva ubicación de la mejora continua en 10.1. La consideración del cambio climático ya se había incorporado en la enmienda de 2024. Este juego resume los requisitos con paráfrasis educativas; no sustituye la norma oficial.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO 9001:2026',
          brief: 'La sexta edición mantiene la estructura de capítulos, pero refuerza temas como cultura de calidad, riesgos y gestión del cambio. Identifica dónde se ubica cada novedad.',
          goal: 'Clasifica cada cambio en el capítulo correspondiente. Las tarjetas no muestran el número para que puedas poner a prueba lo aprendido.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Entorno y partes interesadas', tooltip: 'Capítulo 4: ¿Quiénes somos, para quién trabajamos y qué contexto afecta al sistema de calidad?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Dirección y política', tooltip: 'Capítulo 5: ¿Quién dirige, aprueba la política y asigna responsabilidades de calidad?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Riesgos y cambios', tooltip: 'Capítulo 6: ¿Qué riesgos y oportunidades existen y qué objetivos o cambios se planifican?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Personas y conocimiento', tooltip: 'Capítulo 7: ¿Qué recursos, competencia, comunicación y conocimiento necesita el sistema?' },
            { id: 'c8', label: '8 · Operación', hint: 'Clientes y producción', tooltip: 'Capítulo 8: ¿Cómo se atienden requisitos, se controla la producción y se prestan los servicios?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Seguimiento y auditorías', tooltip: 'Capítulo 9: ¿Cómo se mide, audita y revisa el desempeño del sistema de calidad?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Mejora continua', tooltip: 'Capítulo 10: ¿Cómo se corrigen no conformidades y se mejora continuamente la calidad?' }
          ],
          cards: [
            { t: 'Valorar si el cambio climático es pertinente para el sistema de calidad', bin: 'c4', why: 'Capítulo 4.1: la edición 2026 integra el tema en el texto principal. La consideración ya se había incorporado mediante la enmienda climática de 2024.' },
            { t: 'Determinar qué requisitos de las partes interesadas abordará el sistema', bin: 'c4', why: 'Capítulo 4.2: ahora se explicita cuáles requisitos pertinentes serán abordados por el sistema de gestión de calidad.' },
            { t: 'La alta dirección promueve la cultura de calidad y el comportamiento ético', bin: 'c5', why: 'Capítulo 5.1.1: promover la cultura de calidad y el comportamiento ético pasa a ser una responsabilidad explícita de la alta dirección.' },
            { t: 'La política debe ponerse en práctica y ser entendida y seguida internamente', bin: 'c5', why: 'Capítulo 5.2.2: además de comunicarse, la política debe aplicarse, entenderse y seguirse dentro de la organización.' },
            { t: 'Separar la evaluación de riesgos y oportunidades y comprobar la eficacia de sus acciones', bin: 'c6', why: 'Capítulo 6.1: riesgos y oportunidades tienen apartados separados; se determinan, analizan y evalúan, y se comprueba la eficacia de las acciones.' },
            { t: 'Planificar cómo comunicar un cambio, verificar si funcionó y revisar sus resultados', bin: 'c6', why: 'Capítulo 6.3: la planificación del cambio añade cómo comunicarlo, cómo evaluar si fue eficaz y cómo revisar los resultados.' },
            { t: 'Incluir en la toma de conciencia la cultura de calidad y la conducta ética esperadas', bin: 'c7', why: 'Capítulo 7.3: las personas deben conocer la cultura de calidad y el comportamiento ético que la organización espera.' },
            { t: 'Asegurar que el conocimiento relevante se conserve, aplique y comparta', bin: 'c7', why: 'Capítulo 7.1.6: se amplía el énfasis en conservar, aplicar y compartir el conocimiento necesario para los resultados previstos.' },
            { t: 'Preparar la comunicación con clientes ante interrupciones en el suministro', bin: 'c8', why: 'Capítulo 8.2.1: la información de contingencia considera qué comunicar al cliente si se interrumpe el suministro.' },
            { t: 'Registrar quién autorizó un cambio operativo y qué seguimiento se realizó', bin: 'c8', why: 'Capítulo 8.5.6: el registro de los cambios en la producción o prestación del servicio identifica quién los autorizó y el seguimiento realizado.' },
            { t: 'Definir objetivos para cada auditoría, además de sus criterios y alcance', bin: 'c9', why: 'Capítulo 9.2.2: el programa de auditoría debe definir objetivos para cada auditoría, junto con criterios y alcance.' },
            { t: 'Revisar cambios en expectativas de partes interesadas y eficacia de acciones', bin: 'c9', why: 'Capítulo 9.3: la revisión por la dirección incluye cambios relevantes en las necesidades y expectativas de partes interesadas, y distingue la eficacia de las acciones sobre riesgos y oportunidades.' },
            { t: 'La mejora continua se reubica y desaparece el apartado que antes la contenía', bin: 'c10', why: 'Capítulo 10: la mejora continua pasa a 10.1 y el antiguo 10.3 se elimina.' },
            { t: 'Usar datos de seguimiento, análisis y revisión por la dirección para impulsar mejoras', bin: 'c10', why: 'Capítulo 10.1: las oportunidades de mejora se alimentan de los resultados de seguimiento, análisis y revisión por la dirección.' }
          ],
          lesson: 'La edición 2026 conserva la estructura general, pero hace más explícitos la cultura de calidad y el comportamiento ético; separa la gestión de riesgos y oportunidades; fortalece la planificación del cambio; y renumera la mejora continua como 10.1, eliminando el antiguo 10.3. El cambio climático ya se había incluido en la enmienda de 2024. Este resumen es educativo y no sustituye la norma oficial.'
        }
      ]
    },
    {
      id: '27001', code: 'ISO 27001', name: 'Fortaleza Segura', color: '#2c3a55', kind: 'castle', x: 500, y: 600,
      what: 'Sistema de gestión de seguridad de la información (SGSI): proteger confidencialidad, integridad y disponibilidad gestionando riesgos.',
      facts: ['Edición vigente: ISO/IEC 27001:2022, con la enmienda climática de 2024.', 'El Anexo A agrupa 93 controles en cuatro temas; la edición 2022 los reorganizó y añadió controles.', 'La Declaración de Aplicabilidad justifica qué controles aplican y cuáles no.'],
      levels: [
        {
          type: 'sort', title: 'Los 4 temas del Anexo A',
          brief: 'En la versión 2022, los 93 controles del Anexo A se agrupan en 4 temas: organizacionales, de personas, físicos y tecnológicos.',
          goal: 'Clasifica cada control en su tema.',
          bins: [
            { id: 'O', label: 'Organizacionales', hint: 'A.5 · 37 controles' }, { id: 'P', label: 'Personas', hint: 'A.6 · 8 controles' },
            { id: 'F', label: 'Físicos', hint: 'A.7 · 14 controles' }, { id: 'T', label: 'Tecnológicos', hint: 'A.8 · 34 controles' }
          ],
          cards: [
            { t: 'Políticas de seguridad de la información', bin: 'O', why: 'A.5.1: las políticas son un control organizacional.' },
            { t: 'Inteligencia de amenazas', bin: 'O', why: 'A.5.7, nuevo en 2022: es organizacional, aunque suene técnico.' },
            { t: 'Control de acceso (reglas)', bin: 'O', why: 'A.5.15: definir las reglas de acceso es organizacional. La autenticación técnica está en A.8.' },
            { t: 'Verificación de antecedentes del personal', bin: 'P', why: 'A.6.1: la selección del personal es un control de personas.' },
            { t: 'Concienciación y formación', bin: 'P', why: 'A.6.3: formar a la gente es un control de personas.' },
            { t: 'Trabajo remoto', bin: 'P', why: 'A.6.7: está en el tema de personas.' },
            { t: 'Perímetros de seguridad física', bin: 'F', why: 'A.7.1: muros, puertas y zonas seguras.' },
            { t: 'Escritorio y pantalla limpios', bin: 'F', why: 'A.7.7: se considera un control físico.' },
            { t: 'Protección contra malware', bin: 'T', why: 'A.8.7: control tecnológico.' },
            { t: 'Copias de seguridad', bin: 'T', why: 'A.8.13: control tecnológico.' },
            { t: 'Codificación segura', bin: 'T', why: 'A.8.28, nuevo en 2022: tecnológico.' }
          ],
          lesson: 'A.5 Organizacionales (37), A.6 Personas (8), A.7 Físicos (14), A.8 Tecnológicos (34) = 93 controles. Ojo con las trampas: “inteligencia de amenazas” y “control de acceso” son organizacionales.'
        },
        {
          type: 'order', title: 'De la amenaza al control',
          brief: 'El corazón de 27001 es la gestión de riesgos (cláusulas 6.1.2 y 6.1.3). Reconstruye el proceso.',
          goal: 'Ordena los pasos del proceso de riesgos de seguridad.',
          items: [
            { t: 'Definir criterios de aceptación del riesgo', why: 'Antes de evaluar necesitas saber qué nivel de riesgo es aceptable.' },
            { t: 'Identificar riesgos a la confidencialidad, integridad y disponibilidad', why: 'Primero identificas los riesgos y sus propietarios.' },
            { t: 'Analizar consecuencias y probabilidad', why: 'Analizar viene después de identificar.' },
            { t: 'Evaluar y priorizar frente a los criterios', why: 'Comparas los resultados con los criterios definidos al inicio.' },
            { t: 'Elegir opciones de tratamiento', why: 'Con los riesgos priorizados decides: mitigar, evitar, transferir o aceptar.' },
            { t: 'Determinar controles y compararlos con el Anexo A', why: 'El Anexo A sirve para comprobar que no olvidaste controles necesarios.' },
            { t: 'Elaborar la Declaración de Aplicabilidad', why: 'La SoA resume qué controles aplican, por qué y cuáles se excluyen.' },
            { t: 'Plan de tratamiento aprobado por los propietarios del riesgo', why: 'Al final, los dueños del riesgo aprueban el plan y el riesgo residual.' }
          ],
          lesson: 'Criterios → identificar → analizar → evaluar → tratar → controles vs Anexo A → Declaración de Aplicabilidad → aprobación. El Anexo A no es una lista para copiar: es un checklist para no olvidar nada.'
        },
        {
          type: 'audit', title: 'Auditoría en DataNube',
          progressKey: '27001-audit-20',
          lives: 5,
          brief: 'DataNube es una empresa de software que quiere certificarse. Resuelve 20 casos; cada error te cuesta una vida.',
          goal: 'Toca la evidencia problemática y elige el requisito o control.',
          cases: [
            {
              place: 'Recursos humanos y TI',
              evidence: [
                { t: 'Un desarrollador que dejó la empresa hace 3 meses sigue con su cuenta VPN activa.', nc: true },
                { t: 'Los contratos incluyen cláusulas de confidencialidad firmadas.', why: 'Acuerdos de confidencialidad vigentes: conforme.' },
                { t: 'Todo el personal completó el curso anual de concienciación.', why: 'Concienciación evidenciada: conforme.' }
              ],
              options: [
                { c: 'A.5.18', t: 'Derechos de acceso', ok: true, why: 'Los derechos de acceso se deben revisar y retirar al terminar la relación laboral.' },
                { c: 'A.6.1', t: 'Verificación de antecedentes', why: 'Eso aplica antes de contratar, no al salir.' },
                { c: 'A.8.13', t: 'Copias de seguridad', why: 'No tiene relación con accesos.' }
              ]
            },
            {
              place: 'Infraestructura',
              evidence: [
                { t: 'El antivirus está desplegado y actualizado en el 100 % de los equipos.', why: 'Protección contra malware: conforme.' },
                { t: 'Se hacen copias de seguridad cada noche, pero nunca se ha probado una restauración.', nc: true },
                { t: 'El centro de datos tiene control de acceso con tarjeta y registro de visitas.', why: 'Seguridad física: conforme.' }
              ],
              options: [
                { c: 'A.8.13', t: 'Copias de seguridad de la información', ok: true, why: 'Las copias deben mantenerse y probarse regularmente. Una copia que nunca se restauró es una esperanza, no un control.' },
                { c: 'A.8.7', t: 'Protección contra malware', why: 'El antivirus está bien; el hallazgo es otro.' },
                { c: 'A.7.1', t: 'Perímetros de seguridad física', why: 'No es un tema físico.' }
              ]
            },
            {
              place: 'Revisión documental',
              evidence: [
                { t: 'La política de seguridad está aprobada por la dirección.', why: 'Política aprobada: conforme.' },
                { t: 'La Declaración de Aplicabilidad excluye “Codificación segura” sin justificación, aunque la empresa desarrolla software.', nc: true },
                { t: 'Existe un inventario de activos de información con propietarios.', why: 'Inventario con dueños: conforme.' }
              ],
              options: [
                { c: '6.1.3', t: 'Tratamiento de riesgos (Declaración de Aplicabilidad)', ok: true, why: 'La SoA debe justificar las exclusiones. Excluir codificación segura en una empresa de software, sin justificar, es un hallazgo claro.' },
                { c: '5.2', t: 'Política', why: 'La política está bien.' },
                { c: '7.5', t: 'Información documentada', why: 'El documento existe; lo que falla es el contenido exigido por 6.1.3.' }
              ]
            },
            ...[
              auditCase('Uso de nube', 'El equipo usa una plataforma externa sin definir requisitos de seguridad ni revisar sus cambios.', 'A.5.23', 'Seguridad para el uso de servicios en la nube', 'El uso de nube debe gestionarse durante adquisición, uso, administración y salida.', ['El contrato identifica responsabilidades de seguridad.', 'Los servicios se inventarían y revisan al cambiar de proveedor.'], [{ c: 'A.5.20', t: 'Seguridad en acuerdos con proveedores', why: 'El hallazgo trata el ciclo de vida del servicio en la nube.' }, { c: 'A.8.13', t: 'Copias de seguridad', why: 'No se describe una falla de respaldo.' }]),
              auditCase('Mesa de ayuda', 'Los incidentes se cierran sin conservar quién reportó, qué se analizó ni la resolución aplicada.', 'A.5.26', 'Respuesta a incidentes de seguridad de la información', 'La organización debe responder a incidentes con procedimientos definidos y evidencia del tratamiento.', ['Los reportes urgentes se escalan al equipo responsable.', 'Los eventos se clasifican según su impacto.'], [{ c: 'A.5.25', t: 'Evaluación y decisión sobre eventos', why: 'El caso ya identifica incidentes; falla la respuesta documentada.' }, { c: 'A.8.15', t: 'Registro de eventos', why: 'El problema es cerrar incidentes sin registrar su resolución.' }]),
              auditCase('Equipo de desarrollo', 'Las aplicaciones se publican sin pruebas de seguridad ni aprobación antes de pasar a producción.', 'A.8.29', 'Pruebas de seguridad en desarrollo y aceptación', 'Los cambios deben probarse antes de aceptar y liberar sistemas.', ['Los requisitos de seguridad se revisan al diseñar funciones.', 'Las versiones aprobadas se identifican en el repositorio.'], [{ c: 'A.8.28', t: 'Codificación segura', why: 'La evidencia apunta a pruebas previas a la aceptación, no solo a prácticas de programación.' }, { c: 'A.8.32', t: 'Gestión de cambios', why: 'No hay evidencia de cambios sin control; faltan pruebas de seguridad.' }]),
              auditCase('Gestión de activos', 'No se conoce quién es responsable de varias bases de datos con información de clientes.', 'A.5.9', 'Inventario de información y otros activos asociados', 'El inventario debe permitir identificar activos y sus responsables.', ['Los portátiles corporativos están inventariados.', 'Los activos críticos tienen clasificación asignada.'], [{ c: 'A.5.12', t: 'Clasificación de la información', why: 'El hallazgo es no identificar responsables de activos.' }, { c: 'A.5.15', t: 'Control de acceso', why: 'No se describe un permiso de acceso incorrecto.' }]),
              auditCase('Monitoreo de amenazas', 'El equipo no revisa alertas ni fuentes de inteligencia sobre amenazas relevantes para la organización.', 'A.5.7', 'Inteligencia de amenazas', 'La inteligencia pertinente debe recopilarse y analizarse para producir información útil.', ['Las alertas críticas se asignan al analista de turno.', 'Los informes de vulnerabilidad se revisan cada mes.'], [{ c: 'A.8.16', t: 'Actividades de seguimiento', why: 'El caso trata de obtener y usar inteligencia, no solo vigilar sistemas.' }, { c: 'A.5.24', t: 'Preparación para la gestión de incidentes', why: 'El hallazgo ocurre antes de responder a un incidente.' }]),
              auditCase('Acceso a repositorios', 'Una cuenta de proveedor conserva permisos de escritura después de terminar el contrato.', 'A.5.18', 'Derechos de acceso', 'Los derechos se conceden, revisan, modifican y retiran según las reglas de acceso.', ['Los nuevos empleados reciben permisos aprobados por su responsable.', 'Las cuentas privilegiadas se revisan trimestralmente.'], [{ c: 'A.6.6', t: 'Acuerdos de confidencialidad', why: 'El caso es de permisos activos, no de compromisos de confidencialidad.' }, { c: 'A.8.2', t: 'Derechos de acceso privilegiado', why: 'La cuenta descrita no se identifica como privilegiada.' }]),
              auditCase('Teletrabajo', 'Se permite acceder desde equipos personales sin controles sobre protección, actualización o uso compartido.', 'A.6.7', 'Trabajo remoto', 'El trabajo remoto requiere medidas de seguridad adecuadas al acceso fuera de las instalaciones.', ['Los equipos corporativos tienen cifrado habilitado.', 'El acceso remoto utiliza autenticación reforzada.'], [{ c: 'A.7.9', t: 'Seguridad de activos fuera de las instalaciones', why: 'La brecha descrita es la falta de reglas para el trabajo remoto.' }, { c: 'A.8.1', t: 'Dispositivos de usuario final', why: 'El caso no se limita a la configuración de dispositivos corporativos.' }]),
              auditCase('Desarrollo seguro', 'El código se integra sin revisión y se almacenan claves de producción dentro del repositorio.', 'A.8.28', 'Codificación segura', 'La programación debe aplicar prácticas de codificación segura durante el desarrollo.', ['Las bibliotecas utilizadas se revisan antes de aprobarlas.', 'Los defectos detectados se priorizan por riesgo.'], [{ c: 'A.8.25', t: 'Ciclo de vida de desarrollo seguro', why: 'La evidencia concreta es una práctica insegura al escribir e integrar código.' }, { c: 'A.8.24', t: 'Uso de criptografía', why: 'No se cuestiona el algoritmo, sino el manejo de secretos en el código.' }]),
              auditCase('Vulnerabilidades', 'Una falla crítica conocida sigue sin evaluación ni tratamiento seis meses después de publicarse.', 'A.8.8', 'Gestión de vulnerabilidades técnicas', 'Las vulnerabilidades técnicas deben obtenerse, evaluarse y tratarse oportunamente.', ['Los sistemas se escanean de acuerdo con su criticidad.', 'Los parches aplicados se registran y verifican.'], [{ c: 'A.8.9', t: 'Gestión de configuración', why: 'La evidencia se refiere a una vulnerabilidad conocida sin tratamiento.' }, { c: 'A.8.16', t: 'Actividades de seguimiento', why: 'El monitoreo no sustituye la gestión de la vulnerabilidad.' }]),
              auditCase('Protección de registros', 'Los registros de actividad pueden editarse o borrarse por las mismas personas que administran el sistema.', 'A.8.15', 'Registro de eventos', 'Los registros deben protegerse contra pérdida, modificación o acceso no autorizado.', ['Las acciones administrativas quedan registradas.', 'Los registros se conservan según una política definida.'], [{ c: 'A.8.16', t: 'Actividades de seguimiento', why: 'El problema es la protección de los registros, no la detección de actividad.' }, { c: 'A.5.33', t: 'Protección de registros', why: 'Este control se refiere a registros necesarios como evidencia, no a logs técnicos.' }]),
              auditCase('Cifrado de portátiles', 'Los discos con datos personales se entregan sin cifrado ni control sobre las claves.', 'A.8.24', 'Uso de criptografía', 'El uso de criptografía y la gestión de claves deben definirse e implementarse.', ['El acceso a datos se limita por rol.', 'Los soportes descartados se borran de forma segura.'], [{ c: 'A.7.10', t: 'Medios de almacenamiento', why: 'El riesgo descrito es exposición de datos por falta de cifrado.' }, { c: 'A.8.12', t: 'Prevención de fuga de datos', why: 'No se observa una transferencia o fuga de información.' }]),
              auditCase('Centro de datos', 'Visitantes entran al área de servidores sin acompañamiento y sin registro de entrada.', 'A.7.2', 'Entrada física', 'El acceso a zonas seguras debe controlarse y registrarse.', ['Las puertas del centro de datos tienen alarma.', 'Los equipos críticos están protegidos contra cortes eléctricos.'], [{ c: 'A.7.1', t: 'Perímetros de seguridad física', why: 'El perímetro existe; falla el control de entrada de personas.' }, { c: 'A.7.5', t: 'Protección contra amenazas físicas y ambientales', why: 'No se describe una amenaza ambiental.' }]),
              auditCase('Continuidad de TI', 'Se declara que las copias están listas, pero nunca se ha probado recuperar un sistema crítico.', 'A.8.13', 'Copias de seguridad', 'Las copias deben probarse de forma regular para demostrar que pueden restaurarse.', ['La política define la frecuencia de respaldo.', 'Las restauraciones de muestra se documentan.'], [{ c: 'A.5.30', t: 'Preparación de las TIC para la continuidad del negocio', why: 'El hecho evidencia la falta de pruebas de las copias.' }, { c: 'A.8.14', t: 'Redundancia de instalaciones de procesamiento', why: 'No se menciona una falla de redundancia.' }]),
              auditCase('Gestión de cambios', 'Una actualización del sistema se instala directamente en producción sin evaluación ni autorización.', 'A.8.32', 'Gestión de cambios', 'Los cambios en sistemas de información deben someterse a procedimientos de gestión.', ['Los cambios urgentes se revisan después de su ejecución.', 'Las versiones se prueban en un entorno separado.'], [{ c: 'A.8.31', t: 'Separación de entornos', why: 'El hallazgo principal es la falta de autorización y evaluación del cambio.' }, { c: 'A.8.29', t: 'Pruebas de seguridad', why: 'La evidencia no trata específicamente los resultados de pruebas.' }]),
              auditCase('Evaluación de riesgos', 'La matriz asigna el mismo nivel a toda amenaza y no considera impacto ni probabilidad.', '6.1.2', 'Evaluación de riesgos de seguridad de la información', 'El método debe permitir resultados consistentes, válidos y comparables.', ['Los propietarios de activos participan en la identificación.', 'Los riesgos se revisan cuando cambian los servicios.'], [{ c: '6.1.3', t: 'Tratamiento de riesgos', why: 'El problema ocurre al evaluar, antes de elegir tratamientos.' }, { c: '8.2', t: 'Evaluación de riesgos operacionales', why: 'La cláusula 6.1.2 establece el proceso de evaluación.' }]),
              auditCase('Objetivos de seguridad', 'No hay responsables, plazos ni forma de medir los objetivos de seguridad aprobados.', '6.2', 'Objetivos de seguridad de la información', 'Los objetivos deben poder medirse cuando sea posible, comunicarse y actualizarse.', ['La política está disponible para el personal.', 'El presupuesto de seguridad se revisa anualmente.'], [{ c: '5.2', t: 'Política de seguridad de la información', why: 'El problema está en la planificación de objetivos medibles.' }, { c: '9.1', t: 'Seguimiento y evaluación', why: 'No se han definido indicadores para los objetivos.' }]),
              auditCase('Auditoría interna', 'El auditor revisa su propio trabajo y no hay evidencia de imparcialidad ni de seguimiento del programa.', '9.2', 'Auditoría interna', 'El programa debe asegurar objetividad, imparcialidad y resultados comunicados.', ['El alcance de auditoría cubre procesos críticos.', 'Los responsables reciben los resultados de auditoría.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'El hallazgo se refiere a la independencia de la auditoría interna.' }, { c: '10.2', t: 'No conformidad y acción correctiva', why: 'No se describe el tratamiento de un hallazgo previo.' }])
            ]
          ],
          lesson: 'ISO/IEC 27001:2022 reorganizó el Anexo A en cuatro temas y 93 controles. La enmienda de 2024 añadió la consideración del cambio climático al análisis del contexto. Este resumen educativo no sustituye la norma oficial.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO/IEC 27001:2022',
          brief: 'Compara la edición 2022 con la de 2013 y ubica qué cambió en el sistema y en el Anexo A.',
          goal: 'Clasifica cada cambio en el tema o capítulo correspondiente.',
          bins: [
            { id: 'context', label: 'Contexto', hint: '4 · Organización y alcance', tooltip: 'Capítulo 4: ¿Qué contexto, partes interesadas y límites definen el SGSI?' },
            { id: 'leadership', label: 'Liderazgo', hint: '5 · Política y compromiso', tooltip: 'Capítulo 5: ¿Quién dirige el SGSI y comunica la política y las responsabilidades?' },
            { id: 'risk', label: 'Riesgos y planificación', hint: '6.1–6.3', tooltip: 'Capítulo 6: ¿Qué riesgos existen, cómo se tratan y qué objetivos o cambios se planifican?' },
            { id: 'support', label: 'Apoyo', hint: '7 · Recursos y comunicación', tooltip: 'Capítulo 7: ¿Con qué recursos, competencia, comunicación e información cuenta el SGSI?' },
            { id: 'ops', label: 'Operación', hint: '8.1–8.3', tooltip: 'Capítulo 8: ¿Cómo se ejecutan y controlan las acciones y riesgos planificados?' },
            { id: 'evaluation', label: 'Evaluación', hint: '9 · Medición y revisión', tooltip: 'Capítulo 9: ¿Cómo se mide, audita y revisa el desempeño del SGSI?' },
            { id: 'improvement', label: 'Mejora', hint: '10 · Corrección y mejora', tooltip: 'Capítulo 10: ¿Cómo se corrigen fallas y se mejora continuamente el SGSI?' },
            { id: 'org', label: 'Anexo A · organizacional', hint: 'A.5', tooltip: 'Anexo A.5: Controles organizacionales de políticas, procesos, proveedores y gestión de incidentes.' },
            { id: 'people', label: 'Anexo A · personas', hint: 'A.6', tooltip: 'Anexo A.6: Controles sobre selección, responsabilidades, concienciación y trabajo remoto.' },
            { id: 'physical', label: 'Anexo A · físico', hint: 'A.7', tooltip: 'Anexo A.7: Controles de instalaciones, zonas físicas, equipos y medios.' },
            { id: 'tech', label: 'Anexo A · tecnológico', hint: 'A.8', tooltip: 'Anexo A.8: Controles tecnológicos de sistemas, datos, redes, desarrollo y registros.' }
          ],
          cards: [
            { t: 'Se determina el contexto, las partes interesadas y los límites del SGSI', bin: 'context', why: 'El capítulo 4 organiza la comprensión del contexto y el alcance del sistema.' },
            { t: 'El contexto debe considerar asuntos pertinentes, incluido el cambio climático', bin: 'context', why: 'La enmienda de 2024 aclara que el cambio climático se considera cuando sea pertinente para el SGSI.' },
            { t: 'La dirección aprueba la política y asigna responsabilidades de seguridad', bin: 'leadership', why: 'El liderazgo del capítulo 5 establece compromiso, política y responsabilidades.' },
            { t: 'La planificación incluye riesgos, objetivos y cambios del SGSI', bin: 'risk', why: 'El capítulo 6 reúne la evaluación y el tratamiento de riesgos, los objetivos y la planificación de cambios.' },
            { t: 'Se determinan recursos, competencias, comunicación e información documentada', bin: 'support', why: 'El capítulo 7 proporciona los recursos y el apoyo necesarios para operar el SGSI.' },
            { t: 'Los 114 controles anteriores se reorganizan en 93 controles', bin: 'org', why: 'La edición 2022 consolidó y actualizó el catálogo del Anexo A.' },
            { t: 'Se agrupan controles en temas organizacional, personas, físico y tecnológico', bin: 'org', why: 'El Anexo A ahora presenta cuatro temas y permite filtrar por atributos.' },
            { t: 'Aparecen controles explícitos sobre inteligencia de amenazas', bin: 'org', why: 'La inteligencia de amenazas se incorporó como control organizacional A.5.7.' },
            { t: 'Se contempla seguridad de la información para servicios en la nube', bin: 'org', why: 'El control A.5.23 trata el uso seguro de servicios en la nube.' },
            { t: 'Se incorpora preparación de las TIC para la continuidad del negocio', bin: 'org', why: 'A.5.30 relaciona preparación de TI y continuidad.' },
            { t: 'La selección y verificación de personal se organiza en el tema de personas', bin: 'people', why: 'El tema A.6 agrupa controles del ciclo de vida de las personas.' },
            { t: 'Se refuerza el trabajo remoto y la concienciación de seguridad', bin: 'people', why: 'Estos controles se ubican en el tema de personas.' },
            { t: 'El almacenamiento y descarte de medios se ordena en un tema propio', bin: 'physical', why: 'Los controles de medios y protección física pertenecen al tema A.7.' },
            { t: 'Se añaden controles sobre monitoreo de seguridad y filtrado web', bin: 'tech', why: 'Son controles tecnológicos nuevos o reorganizados del tema A.8.' },
            { t: 'Se explicita codificación segura durante el desarrollo', bin: 'tech', why: 'A.8.28 es uno de los controles añadidos en 2022.' },
            { t: 'La evaluación de riesgos puede realizarse cuando se propongan o ocurran cambios', bin: 'risk', why: 'La edición 2022 fortaleció la atención a cambios relevantes en el SGSI.' },
            { t: 'Los cambios planificados del sistema se controlan dentro de la planificación', bin: 'risk', why: 'La cláusula 6.3 aborda la planificación de cambios del SGSI.' },
            { t: 'El tratamiento del riesgo debe mantener coherencia entre evaluación, controles y SoA', bin: 'risk', why: 'La Declaración de Aplicabilidad sigue justificando controles incluidos y excluidos.' },
            { t: 'Se controlan los servicios de terceros y se evalúan los cambios de proveedores', bin: 'ops', why: 'La operación del SGSI incluye controlar las actividades externalizadas y mantener la seguridad durante cambios.' },
            { t: 'Se conserva el seguimiento, la medición y la evaluación del desempeño', bin: 'evaluation', why: 'El capítulo 9 exige comprobar cómo funciona el SGSI y obtener datos verificables.' },
            { t: 'Las auditorías internas siguen evaluando objetividad e independencia', bin: 'evaluation', why: 'El capítulo 9.2 mantiene el programa de auditoría interna basado en criterios e imparcialidad.' },
            { t: 'La dirección revisa periódicamente resultados, cambios y oportunidades', bin: 'evaluation', why: 'La revisión por la dirección corresponde al capítulo 9.3 del SGSI.' },
            { t: 'Las no conformidades deben corregirse y resolverse de forma documentada', bin: 'improvement', why: 'El capítulo 10.1 incluye actuación ante no conformidades y acciones correctivas.' },
            { t: 'La organización mantiene la mejora continua del SGSI', bin: 'improvement', why: 'El capítulo 10.2 exige determinar oportunidades y mejorar la eficacia del sistema.' }
          ],
          lesson: 'La edición 2022 renovó el Anexo A y aclaró la planificación de cambios del SGSI; no se trata de adoptar todos los controles sin evaluar riesgos. El SGSI completo usa la estructura 4 Contexto, 5 Liderazgo, 6 Planificación, 7 Apoyo, 8 Operación, 9 Evaluación y 10 Mejora. La enmienda climática de 2024 aplica a la edición vigente.'
        }
      ]
    },
    {
      id: '14001', code: 'ISO 14001', name: 'Bosque Verde', color: '#2e9e5b', kind: 'turbine', x: 840, y: 600,
      what: 'Sistema de gestión ambiental: controlar cómo tus actividades afectan al ambiente y cumplir las obligaciones legales.',
      facts: ['Edición vigente: ISO 14001:2026, publicada en abril de 2026; sustituye a la edición 2015.', 'Entre los temas destacados de la revisión están el enfoque de ciclo de vida, el contexto ambiental y la gestión de cambios.', 'Las obligaciones de cumplimiento incluyen leyes y compromisos voluntarios.'],
      levels: [
        {
          type: 'sort', title: 'Aspecto o impacto',
          brief: 'Un aspecto ambiental es lo que hace tu empresa (causa). El impacto es el cambio en el ambiente (efecto).',
          goal: 'Separa causas (aspectos) de efectos (impactos).',
          bins: [
            { id: 'asp', label: 'Aspecto ambiental', hint: 'Lo que hace la empresa' },
            { id: 'imp', label: 'Impacto ambiental', hint: 'El cambio en el ambiente' }
          ],
          cards: [
            { t: 'Consumo de electricidad', bin: 'asp', why: 'Es una actividad de la empresa: aspecto.' },
            { t: 'Agotamiento de recursos naturales', bin: 'imp', why: 'Es el efecto en el ambiente: impacto.' },
            { t: 'Vertido de aguas residuales', bin: 'asp', why: 'Es lo que la empresa hace: aspecto.' },
            { t: 'Contaminación del río', bin: 'imp', why: 'Es la consecuencia en el ambiente: impacto.' },
            { t: 'Emisiones de la cabina de pintura', bin: 'asp', why: 'Elemento de la actividad que interactúa con el aire: aspecto.' },
            { t: 'Deterioro de la calidad del aire', bin: 'imp', why: 'Cambio en el ambiente: impacto.' },
            { t: 'Generación de residuos de embalaje', bin: 'asp', why: 'Actividad de la empresa: aspecto.' },
            { t: 'Saturación de vertederos', bin: 'imp', why: 'Efecto: impacto.' }
          ],
          lesson: 'Aspecto = causa (lo que haces). Impacto = efecto (lo que le pasa al ambiente). ISO 14001 pide identificar los aspectos y determinar cuáles son significativos (6.1.2).'
        },
        {
          type: 'audit', title: 'Inspección en Pinturas Sol',
          progressKey: '14001-audit-20',
          lives: 5,
          brief: 'Una planta de pinturas aplica ISO 14001:2026. Resuelve 20 casos; cada error te cuesta una vida.',
          goal: 'Toca la evidencia problemática y elige el requisito.',
          cases: [
            {
              place: 'Gestión legal',
              evidence: [
                { t: 'Existe una matriz de requisitos legales actualizada este año.', why: 'Identificación de obligaciones: conforme.' },
                { t: 'Nadie ha comprobado desde 2023 si los análisis de vertido cumplen los límites del permiso.', nc: true },
                { t: 'Los residuos peligrosos se entregan a un gestor autorizado con manifiesto.', why: 'Gestión de residuos trazable: conforme.' }
              ],
              options: [
                { c: '6.1.2', t: 'Aspectos ambientales', why: 'Los aspectos están identificados; el problema es otro.' },
                { c: '9.1.2', t: 'Evaluación del cumplimiento', ok: true, why: 'No basta con listar las leyes: hay que evaluar periódicamente si se cumplen.' },
                { c: '7.4', t: 'Comunicación', why: 'No es un problema de comunicación.' }
              ]
            },
            {
              place: 'Almacén de solventes',
              evidence: [
                { t: 'Los tanques de solvente están etiquetados.', why: 'Identificación correcta: conforme.' },
                { t: 'No hay plan de respuesta ni simulacro para un derrame del tanque principal.', nc: true },
                { t: 'El consumo de solvente se registra mensualmente.', why: 'Seguimiento del consumo: conforme.' }
              ],
              options: [
                { c: '8.2', t: 'Preparación y respuesta ante emergencias', ok: true, why: 'Hay que prepararse para situaciones de emergencia potenciales y probar periódicamente la respuesta.' },
                { c: '8.1', t: 'Planificación y control operacional', why: 'Cercano, pero las emergencias tienen su propio requisito.' },
                { c: '10.2', t: 'No conformidad y acción correctiva', why: 'Aún no ha ocurrido un derrame; es preparación.' }
              ]
            },
            ...[
              auditCase('Aspectos ambientales', 'La matriz solo considera actividades rutinarias y omite emisiones de arranque, limpieza y emergencias previsibles.', '6.1.2', 'Aspectos ambientales', 'La identificación debe considerar condiciones normales, anormales y emergencias razonablemente previsibles, con perspectiva de ciclo de vida.', ['Se evalúan consumos de energía y agua por proceso.', 'Los aspectos significativos tienen controles definidos.'], [{ c: '6.1.3', t: 'Obligaciones de cumplimiento', why: 'El hallazgo omite aspectos e impactos, no requisitos legales.' }, { c: '8.2', t: 'Emergencias', why: 'La evaluación de aspectos debe considerar emergencias previsibles.' }]),
              auditCase('Evaluación de proveedor', 'El proveedor de envases usa material con impacto ambiental alto y nunca se evalúa ni se le comunican criterios ambientales.', '8.1', 'Planificación y control operacional', 'El control operacional debe influir en procesos externos y comunicar requisitos pertinentes a proveedores.', ['Los criterios de compra incluyen requisitos de calidad.', 'Se conserva la evaluación de proveedores críticos.'], [{ c: '7.4', t: 'Comunicación', why: 'La brecha incluye control del proceso externo y requisitos ambientales de compra.' }, { c: '6.1.2', t: 'Aspectos ambientales', why: 'El aspecto está identificado; falta control sobre el proveedor.' }]),
              auditCase('Cambio de combustible', 'La planta cambia a un combustible distinto sin revisar aspectos, permisos, controles ni consecuencias ambientales.', '6.3', 'Planificación de los cambios', 'Los cambios planificados deben gestionarse para mantener la integridad del sistema y controlar sus efectos.', ['La dirección asigna responsables para cambios de proceso.', 'Las modificaciones de equipos se autorizan antes de ejecutarse.'], [{ c: '8.1', t: 'Control operacional', why: 'La omisión central es no planificar el cambio antes de implantarlo.' }, { c: '9.1.1', t: 'Seguimiento ambiental', why: 'El problema empieza antes del seguimiento de resultados.' }]),
              auditCase('Permiso de vertimientos', 'El permiso cambió, pero no se identificaron los nuevos límites ni se actualizaron las obligaciones aplicables.', '6.1.3', 'Obligaciones de cumplimiento', 'La organización debe identificar y acceder a las obligaciones ambientales aplicables.', ['Los permisos vigentes se conservan en el sistema documental.', 'El área legal comparte alertas regulatorias.'], [{ c: '9.1.2', t: 'Evaluación del cumplimiento', why: 'No se puede evaluar una obligación que ni siquiera se identificó.' }, { c: '7.5', t: 'Información documentada', why: 'La falla es determinar las obligaciones, no solo guardar el permiso.' }]),
              auditCase('Objetivo de residuos', 'El objetivo promete reducir residuos, pero no tiene indicador, responsable, recursos ni fecha de revisión.', '6.2', 'Objetivos ambientales y planificación', 'Los objetivos deben ser medibles cuando sea posible, monitoreados, comunicados y actualizados.', ['La política incluye prevención de la contaminación.', 'Los resultados ambientales se revisan cada trimestre.'], [{ c: '9.1.1', t: 'Seguimiento, medición, análisis y evaluación', why: 'El problema es que el objetivo carece de planificación y atributos definidos.' }, { c: '5.2', t: 'Política ambiental', why: 'La política existe; falta traducirla en un objetivo planificado.' }]),
              auditCase('Competencia del operador', 'El operador que descarga efluentes no demuestra competencia para ejecutar controles ni actuar ante desviaciones.', '7.2', 'Competencia', 'La organización debe asegurar competencia de quienes realizan tareas que afectan el desempeño ambiental.', ['El personal conoce dónde consultar la política.', 'Los registros de mantenimiento están disponibles.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'Conocer la política no sustituye la competencia para controlar la descarga.' }, { c: '8.2', t: 'Preparación ante emergencias', why: 'El caso trata una tarea rutinaria, no una emergencia.' }]),
              auditCase('Comunicación a la comunidad', 'La organización no define cómo recibir ni responder comunicaciones sobre olores y emisiones de vecinos.', '7.4', 'Comunicación', 'El sistema debe determinar comunicaciones internas y externas pertinentes, incluidos métodos y responsabilidades.', ['Los resultados de monitoreo se informan a la dirección.', 'Las emergencias tienen contactos definidos.'], [{ c: '8.2', t: 'Emergencias ambientales', why: 'Las quejas son comunicación externa, no necesariamente una emergencia.' }, { c: '9.1.1', t: 'Seguimiento ambiental', why: 'No se describe falta de medición.' }]),
              auditCase('Control de documentos', 'El equipo usa un procedimiento ambiental obsoleto que indica un punto de descarga ya cerrado.', '7.5', 'Información documentada', 'La información documentada debe estar disponible en su versión adecuada en los puntos de uso.', ['Los permisos ambientales tienen control de versión.', 'Las copias de seguridad documentales se revisan.'], [{ c: '8.1', t: 'Control operacional', why: 'La condición concreta es una instrucción obsoleta en el punto de uso.' }, { c: '10.2', t: 'Acción correctiva', why: 'No se ha descrito una no conformidad previa sin tratar.' }]),
              auditCase('Almacenamiento de químicos', 'Los tambores de residuos peligrosos quedan sin cubierta y expuestos a lluvia, con riesgo de derrame al drenaje.', '8.1', 'Control operacional', 'La operación debe controlarse según criterios ambientales para evitar impactos adversos.', ['Los residuos están identificados por tipo.', 'El gestor autorizado recoge los residuos con manifiesto.'], [{ c: '6.1.2', t: 'Aspectos ambientales', why: 'El riesgo ya es conocido; falla el control operativo.' }, { c: '8.2', t: 'Preparación ante emergencias', why: 'El hallazgo es una condición de almacenamiento permanente.' }]),
              auditCase('Simulacro de derrame', 'El plan menciona derrames, pero nadie conoce sus funciones y no se prueba la respuesta desde hace cuatro años.', '8.2', 'Preparación y respuesta ante emergencias', 'La organización debe prepararse, responder y probar periódicamente las acciones planificadas.', ['Los kits de contención están inspeccionados.', 'Los teléfonos de emergencia están visibles.'], [{ c: '7.2', t: 'Competencia', why: 'La brecha incluye probar la respuesta ante emergencias.' }, { c: '10.2', t: 'Acción correctiva', why: 'No se reporta una emergencia ocurrida que quedara sin corregir.' }]),
              auditCase('Monitoreo de emisiones', 'Los equipos de medición están vencidos y los datos de emisiones no se validan antes de reportarlos.', '9.1.1', 'Seguimiento, medición, análisis y evaluación', 'Los métodos y equipos deben producir resultados válidos y confiables para evaluar el desempeño.', ['Los consumos de agua tienen medición mensual.', 'Las muestras de laboratorio se identifican por fecha y punto.'], [{ c: '9.1.2', t: 'Evaluación del cumplimiento', why: 'La falla inmediata está en la validez de la medición.' }, { c: '7.1', t: 'Recursos', why: 'El caso apunta a seguimiento y validez de datos ambientales.' }]),
              auditCase('Evaluación legal anual', 'La empresa conserva una lista de permisos, pero no compara resultados reales contra límites ni registra conclusiones.', '9.1.2', 'Evaluación del cumplimiento', 'La organización debe evaluar periódicamente el cumplimiento y conservar conocimiento de su estado.', ['La matriz legal asigna responsables.', 'Los residuos se entregan a operadores autorizados.'], [{ c: '6.1.3', t: 'Obligaciones de cumplimiento', why: 'Las obligaciones ya están listadas; falta evaluar su cumplimiento.' }, { c: '9.2', t: 'Auditoría interna', why: 'La evidencia apunta a evaluación periódica de obligaciones.' }]),
              auditCase('Auditoría ambiental', 'El programa no considera importancia ambiental ni resultados anteriores y el auditor revisa su propio proceso.', '9.2', 'Auditoría interna', 'El programa debe considerar importancia de procesos, cambios y resultados de auditorías previas; conservar objetividad.', ['Los resultados se comunican a los responsables.', 'Se conserva el alcance de cada auditoría.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'No se describe una revisión de la dirección.' }, { c: '10.2', t: 'Acción correctiva', why: 'El caso trata el diseño y la imparcialidad del programa.' }]),
              auditCase('Revisión por la dirección', 'La dirección recibe indicadores, pero no analiza tendencias de desempeño, cambios de contexto ni decisiones pendientes.', '9.3', 'Revisión por la dirección', 'La revisión debe evaluar el sistema y generar decisiones sobre adecuación, eficacia y oportunidades.', ['Las actas registran asistentes y fecha.', 'Los objetivos ambientales tienen responsables.'], [{ c: '9.1.1', t: 'Seguimiento y medición', why: 'Los datos existen; falla su análisis en la revisión de dirección.' }, { c: '5.1', t: 'Liderazgo', why: 'El problema específico es el contenido de la revisión periódica.' }]),
              auditCase('Acción correctiva', 'Tras un derrame repetido se limpia el área, pero no se investiga la causa ni se verifica que no vuelva a ocurrir.', '10.2', 'No conformidad y acción correctiva', 'La organización debe reaccionar, determinar causas, implementar acciones y revisar su eficacia.', ['El derrame se comunica al responsable ambiental.', 'Los residuos resultantes se entregan a un gestor autorizado.'], [{ c: '8.2', t: 'Respuesta ante emergencias', why: 'La respuesta inicial ocurre, pero falta tratar la causa y evitar repetición.' }, { c: '6.1.2', t: 'Aspectos ambientales', why: 'La causa ya produjo un evento y requiere acción correctiva.' }]),
              auditCase('Ciclo de vida del empaque', 'La selección de empaque solo compara precio y no considera materias primas, transporte ni fin de vida.', '8.1', 'Perspectiva de ciclo de vida en el control operacional', 'La perspectiva de ciclo de vida debe influir en controles y requisitos comunicados externamente.', ['Se evalúa el consumo de energía en producción.', 'Los residuos de planta se separan por material.'], [{ c: '6.1.2', t: 'Aspectos ambientales', why: 'El aspecto debe considerarse a lo largo del ciclo, pero la compra es una operación controlable.' }, { c: '6.2', t: 'Objetivos ambientales', why: 'No se describe falta de objetivos.' }]),
              auditCase('Cambio climático pertinente', 'La revisión del contexto excluye cualquier análisis de cómo el clima puede afectar el agua y la continuidad de la planta.', '4.1', 'Contexto de la organización', 'La edición vigente exige determinar si el cambio climático es un asunto pertinente para el contexto.', ['La organización revisa condiciones ambientales locales.', 'Las partes interesadas pertinentes están identificadas.'], [{ c: '4.2', t: 'Partes interesadas', why: 'El hallazgo trata el análisis de contexto y pertinencia climática.' }, { c: '6.1.2', t: 'Aspectos ambientales', why: 'No se trata de identificar un aspecto de una actividad específica.' }]),
              auditCase('Requisitos de partes interesadas', 'Se conocen expectativas comunitarias sobre ruido y biodiversidad, pero nunca se decide si se abordarán en el sistema.', '4.2', 'Necesidades y expectativas de partes interesadas', 'La organización determina cuáles necesidades pertinentes se abordarán mediante el sistema ambiental.', ['El alcance del sistema está documentado.', 'Los requisitos legales aplicables tienen un responsable.'], [{ c: '4.3', t: 'Alcance del sistema', why: 'El hallazgo es decidir qué expectativas se tratarán, no delimitar el alcance.' }, { c: '7.4', t: 'Comunicación', why: 'Se conocen las expectativas; falta determinar su pertinencia.' }])
            ]
          ],
          lesson: 'Identificar obligaciones (6.1.3) no es lo mismo que evaluar su cumplimiento (9.1.2). La edición 2026 sustituye a la 2015. Las tarjetas del nivel siguiente son un mapa educativo de temas destacados, no una lista exhaustiva de cambios normativos.'
        },
        {
          type: 'sort', title: 'Temas destacados de ISO 14001:2026',
          brief: 'Relaciona temas destacados de la revisión ambiental con los capítulos del sistema. Para implementar requisitos, consulta la edición oficial.',
          goal: 'Clasifica cada tema por el capítulo donde se gestiona.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Entorno y partes interesadas', tooltip: 'Capítulo 4: ¿Qué asuntos ambientales internos y externos y qué partes interesadas afectan al sistema?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Dirección y política', tooltip: 'Capítulo 5: ¿Qué compromiso, política y responsabilidades demuestra la dirección?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Aspectos, riesgos y objetivos', tooltip: 'Capítulo 6: ¿Qué aspectos, obligaciones, riesgos y objetivos ambientales se planifican?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Competencia y comunicación', tooltip: 'Capítulo 7: ¿Qué competencia, recursos, comunicación e información documentada necesita el sistema?' },
            { id: 'c8', label: '8 · Operación', hint: 'Control y ciclo de vida', tooltip: 'Capítulo 8: ¿Cómo se controlan procesos, proveedores, cambios y emergencias ambientales?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Seguimiento y revisión', tooltip: 'Capítulo 9: ¿Cómo se mide el desempeño, se evalúa el cumplimiento y se audita el sistema?' },
            { id: 'c10', label: '10 · Mejora', hint: 'No conformidades y mejora', tooltip: 'Capítulo 10: ¿Cómo se corrigen no conformidades y se mejora el desempeño ambiental?' }
          ],
          cards: [
            { t: 'Considerar condiciones ambientales cambiantes, incluido el clima y la biodiversidad, en el contexto', bin: 'c4', why: 'El análisis del contexto debe atender condiciones ambientales relevantes para la organización.' },
            { t: 'Precisar qué expectativas ambientales de las partes interesadas se abordarán', bin: 'c4', why: 'El análisis de partes interesadas debe vincularse con lo que el sistema va a atender.' },
            { t: 'Asegurar que la dirección asuma responsabilidades ambientales y promueva su integración', bin: 'c5', why: 'El liderazgo debe sostener el desempeño ambiental y la eficacia del sistema.' },
            { t: 'Conectar política ambiental y decisiones estratégicas de la organización', bin: 'c5', why: 'La política debe orientar la gestión, no quedarse como una declaración aislada.' },
            { t: 'Planificar acciones para riesgos, oportunidades y cambios ambientales pertinentes', bin: 'c6', why: 'La planificación integra cambios y condiciones que pueden afectar los resultados ambientales.' },
            { t: 'Evaluar con mayor claridad la relevancia de aspectos a lo largo del ciclo de vida', bin: 'c6', why: 'La perspectiva de ciclo de vida influye en la evaluación y planificación de controles.' },
            { t: 'Asegurar competencia para las tareas que puedan afectar el desempeño ambiental', bin: 'c7', why: 'La competencia apoya la operación y el logro de resultados previstos.' },
            { t: 'Definir comunicaciones ambientales externas con responsabilidades y métodos claros', bin: 'c7', why: 'La comunicación externa debe planificarse de forma consistente con el sistema.' },
            { t: 'Integrar control de proveedores y procesos externos con la perspectiva de ciclo de vida', bin: 'c8', why: 'Los controles operacionales pueden abarcar etapas externas relevantes.' },
            { t: 'Gestionar cambios operacionales antes de que generen impactos no previstos', bin: 'c8', why: 'La gestión del cambio ayuda a preservar los resultados ambientales previstos.' },
            { t: 'Usar datos ambientales confiables para evaluar desempeño y obligaciones', bin: 'c9', why: 'El seguimiento y la evaluación deben apoyarse en información válida.' },
            { t: 'Revisar el sistema considerando cambios del contexto y desempeño ambiental', bin: 'c9', why: 'La dirección usa resultados y cambios relevantes para evaluar el sistema.' },
            { t: 'Analizar causas de no conformidades y comprobar que las acciones fueron eficaces', bin: 'c10', why: 'La acción correctiva debe evitar recurrencias y mejorar el sistema.' },
            { t: 'Buscar oportunidades de mejora del desempeño ambiental, no solo mantener documentos', bin: 'c10', why: 'El propósito del sistema incluye mejorar los resultados ambientales.' }
          ],
          lesson: 'ISO 14001:2026 es la edición publicada vigente a la fecha de esta revisión. Estas tarjetas agrupan temas destacados por capítulo; no son una lista exhaustiva ni una reproducción literal de los cambios oficiales.'
        }
      ]
    },
    {
      id: '45001', code: 'ISO 45001', name: 'Torre Segura', color: '#f2a900', kind: 'helmet', x: 160, y: 400,
      what: 'Sistema de gestión de seguridad y salud en el trabajo: prevenir lesiones y deterioro de la salud y dar lugares de trabajo seguros.',
      facts: ['Edición publicada vigente: ISO 45001:2018, con la enmienda climática de 2024; sustituyó a OHSAS 18001.', 'El proyecto ISO/DIS 45001 de 2026 sigue siendo un borrador y no reemplaza los requisitos publicados.', 'Exige consulta y participación de los trabajadores y aplica una jerarquía de controles.'],
      levels: [
        {
          type: 'order', title: 'La jerarquía de controles',
          brief: 'Los trabajadores limpian piezas con un solvente tóxico. ISO 45001 (8.1.2) pide aplicar controles en un orden concreto, del más al menos eficaz.',
          goal: 'Ordena las medidas de la más eficaz a la menos eficaz.',
          items: [
            { t: 'Eliminar: rediseñar la pieza para que no necesite desengrase', why: 'Eliminar el peligro siempre es lo más eficaz.' },
            { t: 'Sustituir: usar un desengrasante acuoso no tóxico', why: 'Si no puedes eliminar, sustituye por algo menos peligroso.' },
            { t: 'Ingeniería: instalar extracción localizada', why: 'Los controles de ingeniería aíslan a las personas del peligro.' },
            { t: 'Administrativo: procedimiento, rotación y formación', why: 'Dependen del comportamiento humano: menos fiables.' },
            { t: 'EPP: guantes y respirador', why: 'El equipo de protección personal es la última barrera.' }
          ],
          lesson: 'Eliminar → Sustituir → Ingeniería → Administrativos → EPP. Si tu primera idea es “dar guantes”, empezaste por el final.'
        },
        {
          type: 'sort', title: 'Peligro o riesgo',
          brief: 'Peligro: fuente con potencial de causar daño. Riesgo: la combinación de la probabilidad de que pase y la gravedad del daño.',
          goal: 'Clasifica cada tarjeta.',
          bins: [
            { id: 'pel', label: 'Peligro', hint: 'La fuente de daño' },
            { id: 'rie', label: 'Riesgo', hint: 'Probabilidad × gravedad' }
          ],
          cards: [
            { t: 'Cable eléctrico pelado', bin: 'pel', why: 'Es una fuente de daño: peligro.' },
            { t: 'Alta probabilidad de electrocución al limpiar cerca del cable', bin: 'rie', why: 'Habla de probabilidad y consecuencia: riesgo.' },
            { t: 'Ruido de 95 dB en la prensa', bin: 'pel', why: 'Es la fuente: peligro.' },
            { t: 'Posible pérdida auditiva tras años de exposición', bin: 'rie', why: 'Probabilidad de un daño: riesgo.' },
            { t: 'Piso mojado en el pasillo', bin: 'pel', why: 'Condición con potencial de daño: peligro.' },
            { t: 'Caída probable con fractura durante el cambio de turno', bin: 'rie', why: 'Probabilidad + gravedad: riesgo.' }
          ],
          lesson: 'El peligro es la cosa (cable, ruido, altura). El riesgo es cuánto puede dañarte y con qué probabilidad. Se identifican peligros y se evalúan riesgos (6.1.2).'
        },
        {
          type: 'audit', title: 'Turno de noche en Metalúrgica Andes',
          progressKey: '45001-audit-20',
          lives: 5,
          brief: 'Revisa cómo se gestionan la seguridad y la salud en la planta. Resuelve 20 casos; cada error te cuesta una vida.',
          goal: 'Toca la evidencia problemática y elige el requisito.',
          cases: [
            {
              place: 'Dirección de planta',
              evidence: [
                { t: 'La política de SST está firmada y publicada en la planta.', why: 'Política comunicada: conforme.' },
                { t: 'Se creó un turno nocturno de 12 horas sin consultar a los trabajadores ni a sus representantes.', nc: true },
                { t: 'Hay registros de investigación de los incidentes del último año.', why: 'Incidentes investigados: conforme.' }
              ],
              options: [
                { c: '5.4', t: 'Consulta y participación de los trabajadores', ok: true, why: 'Los trabajadores deben ser consultados y participar, entre otros, en cambios que afecten su seguridad y salud.' },
                { c: '7.2', t: 'Competencia', why: 'No es un tema de formación.' },
                { c: '10.2', t: 'Incidentes, no conformidades y acciones correctivas', why: 'No se ha producido un incidente; el problema es cómo se tomó la decisión.' }
              ]
            },
            ...[
              auditCase('Bloqueo de máquina', 'El mantenimiento limpia una prensa sin aislar ni verificar las fuentes de energía peligrosa.', '8.1.2', 'Eliminar peligros y reducir riesgos para SST', 'Los controles deben priorizar eliminación y medidas colectivas antes de depender del EPP.', ['Las guardas se inspeccionan antes del turno.', 'El permiso de mantenimiento identifica responsables.'], [{ c: '8.1.1', t: 'Planificación y control operacional', why: 'El incumplimiento concreto es no aplicar controles para eliminar el peligro.' }, { c: '7.2', t: 'Competencia', why: 'No se describe falta de capacitación.' }]),
              auditCase('Trabajo en altura', 'Se autoriza trabajo en techo sin evaluar riesgo de caída ni definir protección colectiva.', '6.1.2', 'Identificación de peligros y evaluación de riesgos', 'Los peligros deben identificarse y los riesgos evaluarse con participación adecuada.', ['Los arneses tienen inspección vigente.', 'El personal conoce el procedimiento de acceso.'], [{ c: '8.1.2', t: 'Jerarquía de controles', why: 'Primero debe existir evaluación del peligro y riesgo.' }, { c: '8.2', t: 'Emergencias', why: 'El problema ocurre antes de una emergencia.' }]),
              auditCase('Requisitos legales', 'Nadie identifica las obligaciones de SST aplicables a la nueva operación de soldadura.', '6.1.3', 'Requisitos legales y otros requisitos', 'La organización debe identificar y mantener acceso a requisitos legales y otros requisitos aplicables.', ['Los permisos de trabajo están disponibles.', 'Los responsables conocen el plan de inspecciones.'], [{ c: '6.1.2', t: 'Peligros y riesgos', why: 'El hallazgo trata obligaciones legales, no identificación de peligros.' }, { c: '9.1.2', t: 'Evaluación del cumplimiento', why: 'Antes de evaluar, hay que determinar las obligaciones aplicables.' }]),
              auditCase('Objetivo de SST', 'La meta de reducir accidentes no tiene línea base, responsables, recursos ni plazo.', '6.2', 'Objetivos de SST y planificación para lograrlos', 'Los objetivos deben ser medibles cuando sea posible, monitoreados y planificados.', ['La política prioriza prevenir lesiones.', 'Los incidentes se reportan a los supervisores.'], [{ c: '5.2', t: 'Política de SST', why: 'La política existe, pero falta planificación del objetivo.' }, { c: '9.1', t: 'Seguimiento del desempeño', why: 'No puede medirse un objetivo que no fue definido adecuadamente.' }]),
              auditCase('Equipo de protección', 'Los respiradores se entregan sin selección según contaminante, prueba de ajuste ni mantenimiento.', '8.1.2', 'Jerarquía de controles y EPP', 'El EPP debe complementar controles adecuados y ser apto para los riesgos identificados.', ['La extracción localizada se verifica cada mes.', 'El proveedor entrega fichas técnicas del producto.'], [{ c: '7.2', t: 'Competencia', why: 'La evidencia apunta a selección y control del EPP.' }, { c: '8.1.4', t: 'Compras', why: 'El equipo adquirido debe ser adecuado, pero la brecha es su uso y mantenimiento.' }]),
              auditCase('Contratista eléctrico', 'Un contratista inicia trabajos energizados sin coordinación, evaluación conjunta ni autorización de planta.', '8.1.4.2', 'Contratistas', 'La organización debe coordinar y controlar actividades de contratistas que afecten la SST.', ['La inducción general se registra antes del ingreso.', 'Las herramientas tienen inspección vigente.'], [{ c: '7.2', t: 'Competencia', why: 'La brecha se centra en control y coordinación del contratista.' }, { c: '8.1.3', t: 'Gestión del cambio', why: 'No se describe un cambio planificado en el sistema.' }]),
              auditCase('Compra de una prensa', 'Se compra una máquina sin consultar a quienes la operarán ni revisar resguardos y riesgos de instalación.', '8.1.4.1', 'Compras', 'La adquisición debe asegurar que equipos y servicios sean conformes con los requisitos de SST.', ['El proveedor está aprobado por compras.', 'El manual de operación se recibe con el equipo.'], [{ c: '8.1.2', t: 'Jerarquía de controles', why: 'El control empieza al integrar SST en el proceso de compra.' }, { c: '5.4', t: 'Consulta y participación', why: 'La consulta es importante, pero la evidencia se refiere al proceso de adquisición.' }]),
              auditCase('Cambio de producto químico', 'Se sustituye un limpiador por otro sin evaluar peligros, exposición ni controles antes de su uso.', '8.1.3', 'Gestión del cambio', 'Los cambios temporales o permanentes deben revisarse para identificar riesgos y oportunidades de SST.', ['La ficha de seguridad está disponible.', 'Los residuos químicos se almacenan separados.'], [{ c: '6.1.2', t: 'Evaluación de riesgos', why: 'La evaluación debe integrarse en la gestión del cambio antes de implantarlo.' }, { c: '8.1.1', t: 'Control operacional', why: 'El cambio no fue planificado ni evaluado.' }]),
              auditCase('Simulacro de evacuación', 'El plan de emergencias no contempla a visitantes ni se prueba desde que cambió la distribución de la planta.', '8.2', 'Preparación y respuesta ante emergencias', 'La respuesta planificada debe probarse periódicamente y revisarse después de cambios o simulacros.', ['Las salidas están señalizadas.', 'Los equipos de primeros auxilios tienen inspección mensual.'], [{ c: '7.4', t: 'Comunicación', why: 'El caso requiere preparación y prueba del plan de emergencia.' }, { c: '10.2', t: 'Incidentes y acciones correctivas', why: 'No se describe un incidente ocurrido.' }]),
              auditCase('Trabajador nuevo', 'Una persona inicia labores con una prensa sin inducción sobre peligros, resguardos ni cómo detenerla.', '7.2', 'Competencia', 'La organización debe asegurar competencia y tomar acciones para adquirirla cuando haga falta.', ['La política se expone en carteleras.', 'Los incidentes se comunican en reuniones.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'No basta con conocer la política; necesita competencia para operar.' }, { c: '8.1.1', t: 'Control operacional', why: 'La causa es que la persona no fue habilitada competentemente.' }]),
              auditCase('Participación de operarios', 'El comité de SST recibe decisiones ya tomadas y no puede aportar en identificación de peligros ni investigación.', '5.4', 'Consulta y participación de los trabajadores', 'La participación debe facilitarse sin barreras y abarcar procesos clave del sistema.', ['Los representantes tienen tiempo asignado para reuniones.', 'Las actas registran acuerdos y responsables.'], [{ c: '5.1', t: 'Liderazgo y compromiso', why: 'La evidencia apunta al mecanismo concreto de consulta y participación.' }, { c: '7.4', t: 'Comunicación', why: 'Informar decisiones no equivale a consultar ni permitir participación.' }]),
              auditCase('Exposición a ruido', 'Se mide ruido, pero no se actúa cuando las exposiciones superan los límites definidos.', '9.1.1', 'Seguimiento, medición, análisis y evaluación', 'La organización debe analizar resultados y evaluar el desempeño de SST.', ['Los equipos de medición tienen calibración vigente.', 'Los resultados se informan al personal expuesto.'], [{ c: '6.1.2', t: 'Evaluación de riesgos', why: 'La medición se realiza; falla el seguimiento y la reacción ante resultados.' }, { c: '9.1.2', t: 'Evaluación del cumplimiento', why: 'No se describe una evaluación de obligaciones legales.' }]),
              auditCase('Auditoría del taller', 'El auditor interno evalúa el área de la que es responsable y no se demuestra imparcialidad.', '9.2', 'Auditoría interna', 'El programa debe asegurar objetividad e imparcialidad en la selección y ejecución de auditorías.', ['El programa cubre procesos de riesgo alto.', 'Los informes se entregan a la dirección del área.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'El hallazgo se refiere a independencia de la auditoría.' }, { c: '10.2', t: 'Incidentes y acciones correctivas', why: 'No trata una acción correctiva.' }]),
              auditCase('Revisión de desempeño', 'La dirección recibe estadísticas de accidentes, pero no revisa tendencias, recursos ni cambios de contexto.', '9.3', 'Revisión por la dirección', 'La revisión debe evaluar desempeño, eficacia, recursos y oportunidades de mejora.', ['Las reuniones tienen periodicidad definida.', 'Los indicadores se calculan mensualmente.'], [{ c: '9.1.1', t: 'Seguimiento y medición', why: 'Los datos se generan; falla su análisis por la dirección.' }, { c: '5.1', t: 'Liderazgo', why: 'El hallazgo describe el contenido de la revisión periódica.' }]),
              auditCase('Investigación de lesión', 'Tras una lesión se atiende al trabajador, pero no se analizan causas ni se revisa si los controles deben cambiar.', '10.2', 'Incidentes, no conformidades y acciones correctivas', 'La organización debe investigar incidentes, determinar causas y revisar eficacia de acciones.', ['El incidente se reporta el mismo turno.', 'El área se asegura antes de reanudar labores.'], [{ c: '8.2', t: 'Emergencias', why: 'La respuesta inmediata ocurrió; falta investigación y acción correctiva.' }, { c: '6.1.2', t: 'Identificación de peligros', why: 'La investigación debe determinar causas y prevenir recurrencias.' }]),
              auditCase('Salud mental y carga', 'La evaluación solo considera accidentes físicos y excluye fatiga, acoso y factores psicosociales conocidos.', '6.1.2', 'Identificación de peligros', 'La identificación debe considerar cómo se organiza el trabajo y factores humanos y sociales pertinentes.', ['Se revisan tareas rutinarias y no rutinarias.', 'Los trabajadores pueden reportar riesgos sin represalias.'], [{ c: '4.1', t: 'Contexto de la organización', why: 'El hallazgo es no identificar peligros del trabajo, no solo el contexto.' }, { c: '7.1', t: 'Recursos', why: 'No se describe falta de recursos.' }]),
              auditCase('Cambio climático y calor', 'En el contexto no se analiza si olas de calor pueden afectar la salud de trabajadores al aire libre.', '4.1', 'Contexto de la organización', 'La enmienda de 2024 pide determinar si el cambio climático es pertinente para el contexto.', ['Se revisan condiciones de temperatura del puesto.', 'La organización identifica requisitos legales de SST.'], [{ c: '6.1.2', t: 'Identificación de peligros', why: 'El análisis del contexto debe determinar pertinencia climática antes de evaluar el peligro concreto.' }, { c: '4.2', t: 'Partes interesadas', why: 'El caso pregunta por el contexto interno y externo.' }]),
              auditCase('Necesidad de trabajadores', 'Los trabajadores comunican que el calor extremo afecta turnos, pero la organización no determina si esa necesidad requiere respuesta.', '4.2', 'Necesidades y expectativas de trabajadores y partes interesadas', 'Se determinan necesidades pertinentes y cuáles se abordarán en el sistema.', ['Los representantes participan en el comité.', 'Los requisitos legales aplicables están identificados.'], [{ c: '4.1', t: 'Contexto de la organización', why: 'La evidencia trata necesidades y expectativas de partes interesadas.' }, { c: '5.4', t: 'Consulta y participación', why: 'La organización debe determinar si la expectativa es pertinente para el sistema.' }]),
              auditCase('Control de equipos', 'Los resguardos se retiran para acelerar la producción y el supervisor acepta la práctica como normal.', '8.1.1', 'Planificación y control operacional', 'La operación debe ejecutarse bajo criterios definidos para prevenir riesgos de SST.', ['Los equipos tienen mantenimiento programado.', 'Los incidentes se registran para análisis.'], [{ c: '5.1', t: 'Liderazgo y compromiso', why: 'El comportamiento de un supervisor importa, pero el hallazgo directo es la falta de control operacional.' }, { c: '8.1.2', t: 'Jerarquía de controles', why: 'La eliminación del resguardo quebranta el control operacional previsto.' }])
            ]
          ],
          lesson: 'La edición vigente sigue siendo ISO 45001:2018, complementada por la enmienda climática de 2024. Las prácticas centrales incluyen participación de trabajadores, gestión de cambios y controles de riesgo.'
        },
        {
          type: 'sort', title: 'Claves de ISO 45001:2018 y enmienda 2024',
          brief: 'La edición 2018 estableció un sistema basado en riesgos y participación. La enmienda de 2024 añadió una consideración climática al contexto.',
          goal: 'Ubica cada aprendizaje en el capítulo correspondiente.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Condiciones y partes interesadas', tooltip: 'Capítulo 4: ¿Qué contexto, necesidades y límites afectan la seguridad y salud en el trabajo?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Dirección y participación', tooltip: 'Capítulo 5: ¿Quién lidera, asigna responsabilidades y facilita la participación de los trabajadores?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Peligros, riesgos y objetivos', tooltip: 'Capítulo 6: ¿Qué peligros y oportunidades existen y qué objetivos se planifican?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Competencia y comunicación', tooltip: 'Capítulo 7: ¿Qué recursos, competencia, conciencia y comunicación necesita el sistema SST?' },
            { id: 'c8', label: '8 · Operación', hint: 'Controles y emergencias', tooltip: 'Capítulo 8: ¿Cómo se aplican controles, jerarquía de riesgos, contratistas y emergencias?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Medición y auditoría', tooltip: 'Capítulo 9: ¿Cómo se mide el desempeño, se evalúa el cumplimiento y se audita el sistema?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Incidentes y corrección', tooltip: 'Capítulo 10: ¿Cómo se investigan incidentes, corrigen causas y mejora el sistema SST?' }
          ],
          cards: [
            { t: 'Determinar si el cambio climático es un asunto pertinente para el contexto', bin: 'c4', why: 'La enmienda climática de 2024 modifica la consideración del contexto organizacional.' },
            { t: 'Determinar necesidades pertinentes de trabajadores y otras partes interesadas', bin: 'c4', why: 'Las necesidades pertinentes alimentan el alcance y las obligaciones del sistema.' },
            { t: 'La dirección demuestra liderazgo y responsabilidad por los resultados de SST', bin: 'c5', why: 'El liderazgo no se delega totalmente al área de seguridad.' },
            { t: 'Consultar y facilitar la participación de trabajadores en procesos clave', bin: 'c5', why: 'La participación es central y tiene requisitos propios en 5.4.' },
            { t: 'Identificar peligros y evaluar riesgos considerando tareas y cambios', bin: 'c6', why: 'La planificación comienza con peligros y riesgos.' },
            { t: 'Determinar objetivos medibles y acciones con responsables y recursos', bin: 'c6', why: 'Los objetivos deben planificarse y monitorearse.' },
            { t: 'Asegurar competencia para trabajos que puedan afectar la SST', bin: 'c7', why: 'La competencia se determina y se verifica con evidencia.' },
            { t: 'Ampliar la toma de conciencia a peligros y consecuencias de desviarse', bin: 'c7', why: 'Las personas deben conocer cómo contribuyen al sistema.' },
            { t: 'Aplicar jerarquía de controles antes de depender del EPP', bin: 'c8', why: 'Eliminar el peligro y reducir riesgos es preferible a depender solo del EPP.' },
            { t: 'Controlar compras, contratistas y procesos externalizados que afectan SST', bin: 'c8', why: 'La organización conserva responsabilidad sobre actividades contratadas.' },
            { t: 'Probar preparación y respuesta ante emergencias previsibles', bin: 'c8', why: 'La respuesta debe planificarse y ensayarse cuando sea posible.' },
            { t: 'Medir el desempeño y evaluar cumplimiento de requisitos aplicables', bin: 'c9', why: 'El sistema debe evaluar resultados con métodos apropiados.' },
            { t: 'Asegurar auditorías internas objetivas y una revisión directiva útil', bin: 'c9', why: 'Auditorías y revisión permiten evaluar eficacia.' },
            { t: 'Investigar incidentes, eliminar causas y revisar eficacia de las acciones', bin: 'c10', why: 'La mejora requiere impedir que los incidentes se repitan.' }
          ],
          lesson: 'La edición 2018 reemplazó OHSAS 18001 y consolidó participación, liderazgo y jerarquía de controles. En 2024 se añadió la consideración de pertinencia del cambio climático; no es una nueva edición.'
        }
      ]
    },
    {
      id: '19011', code: 'ISO 19011', name: 'Faro del Auditor', color: '#e2457a', kind: 'lens', x: 500, y: 800,
      what: 'Directrices para auditar cualquier sistema de gestión. Es la “norma de cómo auditar las otras normas”.',
      facts: ['Edición vigente: ISO 19011:2026, cuarta edición, publicada en mayo de 2026.', 'No es certificable: ofrece directrices para auditar sistemas de gestión.', 'La revisión amplía la guía sobre auditorías remotas e híbridas, análisis de riesgos, competencia y desarrollo profesional continuo.'],
      levels: [
        {
          type: 'order', title: 'Un día de auditoría',
          brief: 'Una auditoría tiene un orden lógico: preparar, ejecutar, informar y dar seguimiento.',
          goal: 'Ordena las actividades de la auditoría.',
          items: [
            { t: 'Contactar al auditado y confirmar alcance', why: 'Se inicia la auditoría estableciendo contacto y viabilidad.' },
            { t: 'Revisar documentos y preparar el plan de auditoría', why: 'La preparación va antes de pisar la planta.' },
            { t: 'Reunión de apertura', why: 'Se abre formalmente la auditoría con el auditado.' },
            { t: 'Recopilar y verificar evidencias', why: 'Entrevistas, observación y revisión de registros.' },
            { t: 'Generar hallazgos', why: 'Comparas la evidencia con los criterios de auditoría.' },
            { t: 'Reunión de cierre', why: 'Presentas los hallazgos y conclusiones al auditado.' },
            { t: 'Preparar y distribuir el informe', why: 'El informe formaliza los resultados.' },
            { t: 'Seguimiento de acciones', why: 'Se verifica que las acciones se implementaron y fueron eficaces.' }
          ],
          lesson: 'Iniciar → preparar → apertura → evidencias → hallazgos → cierre → informe → seguimiento. El hallazgo siempre compara evidencia contra un criterio.'
        },
        {
          type: 'sort', title: 'Clasifica los hallazgos',
          brief: 'Un hallazgo puede indicar conformidad, no conformidad u oportunidad de mejora.',
          goal: 'Clasifica cada hallazgo de una auditoría interna de ISO 9001.',
          bins: [
            { id: 'c', label: 'Conformidad', hint: 'Cumple el requisito' },
            { id: 'nc', label: 'No conformidad', hint: 'Incumple un requisito' },
            { id: 'om', label: 'Oportunidad de mejora', hint: 'Cumple, pero podría ser mejor' }
          ],
          cards: [
            { t: 'El procedimiento existe y se aplica igual en planta', bin: 'c', why: 'Lo escrito y lo hecho coinciden: conformidad.' },
            { t: 'Faltan registros de inspección en 3 de 10 lotes', bin: 'nc', why: 'Incumple un requisito propio: no conformidad.' },
            { t: 'Los indicadores se calculan a mano; automatizar reduciría errores', bin: 'om', why: 'Cumple, pero se puede mejorar: oportunidad de mejora.' },
            { t: 'El auditor interno auditó su propio proceso', bin: 'nc', why: 'ISO 9001 (9.2.2) exige objetividad e imparcialidad del auditor.' },
            { t: 'La política está firmada por la dirección y comunicada', bin: 'c', why: 'Conformidad.' },
            { t: 'El tablero podría mostrar tendencias en lugar de solo el mes actual', bin: 'om', why: 'No incumple nada: oportunidad de mejora.' }
          ],
          lesson: 'No conformidad = incumple un requisito y debes poder citarlo. ISO 19011 aporta directrices para realizar auditorías; no es una norma certificable.'
        },
        {
          type: 'audit', title: 'Decisiones del auditor',
          progressKey: '19011-audit-practices-20',
          lives: 5,
          findPrompt: 'Señala la práctica de auditoría que conviene corregir.',
          choicePrompt: 'Detectaste un problema en la práctica. ¿Qué principio o directriz aplica?',
          auditQuestion: '¿Qué principio o directriz de ISO 19011 ayuda a resolverlo?',
          hitMessage: 'Bien observado. ISO 19011 guía la práctica de auditoría, pero no es certificable. ¿Qué principio o directriz aplica?',
          hitLabel: '¡Buena práctica!',
          brief: 'Resuelve 20 dilemas de auditoría basados en ISO 19011:2026. Cada error te cuesta una vida; aquí se evalúan prácticas, no conformidad certificable.',
          goal: 'Encuentra la práctica problemática y elige la directriz pertinente.',
          cases: [
            auditCase('Independencia', 'El auditor evalúa las actividades que diseñó y aprueba en su propio puesto.', '4(e)', 'Independencia', 'La auditoría debe ser objetiva; cuando sea posible, el auditor no audita su propio trabajo.', ['El auditor declara posibles conflictos antes de aceptar la asignación.', 'Los resultados se basan en evidencias verificables.'], [{ c: '4(a)', t: 'Integridad', why: 'El problema es la falta de independencia respecto al trabajo auditado.' }, { c: '4(d)', t: 'Confidencialidad', why: 'No se describe divulgación indebida de información.' }]),
            auditCase('Presentación del informe', 'El informe omite una evidencia que contradice la conclusión porque podría molestar al gerente.', '4(b)', 'Presentación imparcial', 'Los hallazgos y conclusiones deben reflejar con veracidad lo observado, incluidos obstáculos y opiniones divergentes no resueltas.', ['El informe distingue hechos de interpretaciones.', 'Las conclusiones se relacionan con objetivos y alcance.'], [{ c: '4(c)', t: 'Debido cuidado profesional', why: 'El problema explícito es distorsionar el informe, no falta de diligencia técnica.' }, { c: '4(d)', t: 'Confidencialidad', why: 'El caso trata de omitir evidencia, no de protegerla.' }]),
            auditCase('Manejo de datos', 'Un auditor comparte una base de datos de clientes del auditado en un grupo externo de mensajería.', '4(d)', 'Confidencialidad', 'La información obtenida durante la auditoría se protege y no se usa de manera inapropiada.', ['Los documentos de trabajo se guardan en un repositorio restringido.', 'La reunión de cierre se realiza con participantes autorizados.'], [{ c: '4(a)', t: 'Integridad', why: 'La conducta correcta es salvaguardar la información confidencial.' }, { c: '4(e)', t: 'Independencia', why: 'No hay conflicto de interés en la evidencia.' }]),
            auditCase('Competencia técnica', 'El auditor evalúa controles criptográficos complejos sin experiencia ni apoyo de un especialista.', '7.2', 'Competencia de los auditores', 'La competencia se determina y desarrolla según el conocimiento y habilidades requeridos para alcanzar los objetivos de auditoría.', ['El equipo combina experiencia técnica y conocimiento del sistema.', 'Las asignaciones consideran competencias demostradas.'], [{ c: '6.3', t: 'Preparación de actividades', why: 'La brecha principal es competencia para evaluar el tema.' }, { c: '4(c)', t: 'Debido cuidado profesional', why: 'El cuidado profesional requiere reconocer y cubrir límites de competencia.' }]),
            auditCase('Muestreo', 'Se revisa un único registro elegido por el auditado y se concluye que todo el proceso cumple.', '6.5', 'Recopilación y verificación de información', 'La evidencia debe ser suficiente y apropiada; el muestreo se planifica y se reconoce su incertidumbre.', ['Se registra el tamaño y criterio de la muestra.', 'Las conclusiones reflejan límites de muestreo.'], [{ c: '6.4', t: 'Realización de actividades', why: 'El problema es la suficiencia de evidencia y la conclusión.' }, { c: '4(b)', t: 'Presentación imparcial', why: 'La causa inicial es la evidencia insuficiente.' }]),
            auditCase('Riesgo del programa', 'El programa asigna el mismo tiempo a todos los procesos, aunque varios tuvieron incidentes y cambios recientes.', '5.3', 'Determinación y evaluación de riesgos y oportunidades del programa', 'El programa de auditoría se planifica considerando tamaño, naturaleza, complejidad y riesgos relevantes.', ['Las auditorías anteriores alimentan el programa anual.', 'El alcance se revisa cuando se producen cambios importantes.'], [{ c: '6.3', t: 'Preparación de una auditoría', why: 'La falta de priorización está en el programa global, no solo en una auditoría.' }, { c: '4(g)', t: 'Enfoque basado en riesgos', why: 'El principio debe incorporarse al diseño del programa.' }]),
            auditCase('Objetivos de auditoría', 'Se programa una visita sin objetivos definidos y el equipo no sabe qué decisión debe apoyar.', '5.2', 'Establecimiento de objetivos del programa de auditoría', 'Los objetivos del programa deben ser coherentes con la dirección estratégica y apoyar su propósito.', ['El alcance general del programa está documentado.', 'Los criterios de auditoría se identifican antes de iniciar.'], [{ c: '6.2', t: 'Inicio de una auditoría', why: 'El objetivo debe aclararse al planificar el programa.' }, { c: '6.3', t: 'Preparación de actividades', why: 'Preparar la visita no reemplaza definir el objetivo del programa.' }]),
            auditCase('Alcance acordado', 'El auditor agrega un proceso fuera del alcance sin informar al cliente ni acordar el cambio.', '6.2', 'Inicio de la auditoría', 'El alcance, los criterios y los objetivos se confirman con las partes responsables antes de ejecutar cambios relevantes.', ['El auditado recibe el plan con anticipación.', 'El equipo identifica las ubicaciones a visitar.'], [{ c: '6.3', t: 'Preparación de actividades', why: 'El cambio al alcance debe acordarse al iniciar la auditoría.' }, { c: '4(b)', t: 'Presentación imparcial', why: 'No es un problema de cómo se informa un hallazgo.' }]),
            auditCase('Plan de auditoría', 'El plan no contempla los turnos nocturnos, aunque allí ocurre la mayor parte del proceso crítico.', '6.3', 'Preparación de actividades de auditoría', 'El plan debe facilitar una auditoría eficaz y considerar riesgos, ubicaciones, horarios y disponibilidad.', ['El plan identifica actividades y responsables.', 'Se reserva tiempo para entrevistas con operadores.'], [{ c: '5.4', t: 'Implementación del programa', why: 'La omisión corresponde al plan de una auditoría concreta.' }, { c: '6.4', t: 'Realización de actividades', why: 'La brecha se origina al preparar cobertura antes de la visita.' }]),
            auditCase('Reunión de apertura', 'La reunión inicia sin presentar objetivos, alcance, métodos, canales de comunicación ni reglas de seguridad.', '6.4.3', 'Realización de la reunión de apertura', 'La apertura confirma acuerdos prácticos y ayuda a que el auditado comprenda cómo se desarrollará la auditoría.', ['Se confirma quién acompaña al equipo.', 'El auditado puede plantear dudas sobre el plan.'], [{ c: '6.3', t: 'Preparación de actividades', why: 'El caso ocurre durante la apertura con el auditado.' }, { c: '6.4.10', t: 'Reunión de cierre', why: 'La reunión de cierre sucede al concluir la recopilación de evidencia.' }]),
            auditCase('Entrevista', 'El auditor formula preguntas sugestivas y completa las respuestas del entrevistado para confirmar su propia hipótesis.', '6.4.6', 'Recopilación y verificación de información', 'La información se obtiene con métodos apropiados y se verifica antes de usarla como evidencia.', ['Las notas distinguen citas y observaciones.', 'Los puntos relevantes se corroboran con registros.'], [{ c: '4(f)', t: 'Enfoque basado en evidencia', why: 'La evidencia debe ser verificable, no inducida por el auditor.' }, { c: '4(c)', t: 'Debido cuidado profesional', why: 'El modo de preguntar afecta la objetividad de la evidencia.' }]),
            auditCase('Evidencia insuficiente', 'Una conclusión se basa en una afirmación verbal aislada que no se confirma con registros ni observación.', '4(f)', 'Enfoque basado en evidencia', 'La evidencia debe poder verificarse y sostener racionalmente los hallazgos y conclusiones.', ['Los documentos se contrastan con la operación observada.', 'Las muestras se identifican y registran.'], [{ c: '4(g)', t: 'Enfoque basado en riesgos', why: 'El hallazgo no trata de priorización, sino de falta de evidencia verificable.' }, { c: '4(b)', t: 'Presentación imparcial', why: 'La causa es la base probatoria insuficiente.' }]),
            auditCase('Cambio de riesgo', 'Durante la auditoría aparece una exposición nueva, pero el equipo sigue el plan original sin reevaluar prioridades.', '4(g)', 'Enfoque basado en riesgos', 'El riesgo influye en la planificación, ejecución e informe para concentrar recursos donde más importan.', ['El equipo ajusta el muestreo si descubre señales relevantes.', 'Los cambios al plan se comunican al auditado.'], [{ c: '6.3', t: 'Preparación de actividades', why: 'La orientación de riesgos debe influir durante todo el proceso.' }, { c: '4(e)', t: 'Independencia', why: 'No existe un conflicto del auditor.' }]),
            auditCase('Equipo auditor', 'El líder asigna todos los procesos a una sola persona sin comprobar disponibilidad ni habilidades del equipo.', '5.5', 'Seguimiento del programa de auditoría', 'La gestión del programa verifica recursos, competencia, calendario y realización de las auditorías.', ['El líder conserva comunicación con los auditados.', 'Las competencias se registran para nuevas asignaciones.'], [{ c: '7.2', t: 'Competencia de los auditores', why: 'La asignación y disponibilidad del equipo se gestiona en el programa.' }, { c: '6.3', t: 'Preparación de una auditoría', why: 'El problema afecta el seguimiento del programa completo.' }]),
            auditCase('Registro de hallazgo', 'El informe afirma “el proceso es deficiente” sin identificar criterio, evidencia ni responsable del hallazgo.', '6.4.8', 'Generación de hallazgos de auditoría', 'Los hallazgos se derivan de comparar evidencia con criterios y deben comunicarse de forma comprensible.', ['Los documentos de trabajo permiten reconstruir la muestra.', 'La conclusión se vincula con los objetivos.'], [{ c: '6.4.9', t: 'Determinación de conclusiones', why: 'No puede concluirse de manera sólida sin hallazgos bien sustentados.' }, { c: '4(a)', t: 'Integridad', why: 'El defecto es la falta de trazabilidad y base del hallazgo.' }]),
            auditCase('Desacuerdo en cierre', 'El equipo oculta un desacuerdo material entre auditores y presenta una conclusión unánime que no existe.', '6.4.10', 'Reunión de cierre', 'Las conclusiones y desacuerdos no resueltos se discuten y comunican con transparencia.', ['El auditado puede aclarar hechos antes del cierre.', 'Las fortalezas se comunican junto con las conclusiones.'], [{ c: '4(b)', t: 'Presentación imparcial', why: 'La práctica concreta ocurre al presentar el resultado en el cierre.' }, { c: '6.4.8', t: 'Generación de hallazgos', why: 'El problema es ocultar el desacuerdo al comunicar conclusiones.' }]),
            auditCase('Informe oportuno', 'El informe se distribuye meses después sin explicar la demora ni proteger destinatarios autorizados.', '6.5', 'Preparación y distribución del informe de auditoría', 'El informe se completa y distribuye en el plazo acordado, con contenido preciso y controles de acceso.', ['El informe indica objetivos, alcance y criterios.', 'Los destinatarios se acuerdan al planificar.'], [{ c: '6.4.10', t: 'Reunión de cierre', why: 'El caso trata el informe escrito y su distribución posterior.' }, { c: '4(d)', t: 'Confidencialidad', why: 'La demora y falta de control de distribución son problemas del informe.' }]),
            auditCase('Seguimiento', 'El programa marca como cerrada una acción solo porque el auditado la reportó, sin verificar resultados.', '6.6', 'Finalización y seguimiento de la auditoría', 'El seguimiento verifica acciones según lo acordado, aunque su eficacia sea responsabilidad del auditado.', ['Los hallazgos se conservan para futuras auditorías.', 'Las fechas de seguimiento se registran.'], [{ c: '6.5', t: 'Informe de auditoría', why: 'El informe no sustituye el seguimiento de acciones.' }, { c: '5.6', t: 'Revisión y mejora del programa', why: 'La evidencia se refiere al seguimiento de una acción específica.' }]),
            auditCase('Mejora del programa', 'El responsable repite el mismo programa sin revisar resultados, incidentes, quejas ni cambios del negocio.', '5.6', 'Revisión y mejora del programa de auditoría', 'El programa se revisa para identificar mejoras y ajustar prioridades y recursos.', ['Los resultados globales se analizan periódicamente.', 'Las lecciones aprendidas se comparten con el equipo.'], [{ c: '5.3', t: 'Evaluación de riesgos del programa', why: 'La evidencia describe ausencia de revisión y mejora del programa.' }, { c: '9.3', t: 'Revisión por la dirección', why: 'ISO 19011 orienta la mejora del programa de auditoría.' }]),
            auditCase('Auditor remoto', 'La conexión falla y el auditor registra una entrevista como completa sin verificar identidad ni evidencia compartida.', '6.4', 'Realización de actividades de auditoría', 'Los métodos remotos requieren planificar tecnología, seguridad, disponibilidad y confiabilidad de la evidencia.', ['La plataforma de entrevistas se prueba antes de la sesión.', 'Los documentos remotos se comparten por canal autorizado.'], [{ c: '4(d)', t: 'Confidencialidad', why: 'El problema también requiere tecnología confiable y evidencia verificada.' }, { c: '6.3', t: 'Preparación de actividades', why: 'El control remoto debe prepararse, pero el error ocurre durante la ejecución.' }])
          ].map(C => ({
            ...C,
            options: C.options.map(o => ({ ...o, c: o.c.match(/^\d+/)[0] }))
          })),
          lesson: 'ISO 19011:2026 da directrices, no requisitos certificables. La cuarta edición responde al uso de tecnología y entornos virtuales, y refuerza el enfoque de riesgos y la competencia del auditor. Las opciones muestran capítulos generales; consulta la edición oficial para referencias específicas.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO 19011:2026',
          brief: 'La cuarta edición actualiza las directrices frente a auditorías digitales, riesgos organizacionales y nuevas necesidades de competencia.',
          goal: 'Clasifica cada actualización en el área de auditoría que fortalece.',
          bins: [
            { id: 'program', label: 'Programa y riesgos', hint: 'Planificación y prioridades' },
            { id: 'remote', label: 'Métodos remotos e híbridos', hint: 'Tecnología y virtualidad' },
            { id: 'evidence', label: 'Evidencia digital', hint: 'Seguridad y verificación' },
            { id: 'competence', label: 'Competencia y desarrollo', hint: 'Habilidades y CPD' }
          ],
          cards: [
            { t: 'Planificar el programa a partir de riesgos, contexto y objetivos organizacionales', bin: 'program', why: 'La guía actualizada enfatiza analizar riesgos para orientar prioridades y planificación.' },
            { t: 'Ajustar prioridades cuando cambian procesos, tecnología o exposición al riesgo', bin: 'program', why: 'Un programa eficaz responde a cambios relevantes en la organización.' },
            { t: 'Evaluar si una auditoría remota es adecuada para sus objetivos y riesgos', bin: 'remote', why: 'Los métodos remotos deben elegirse por su idoneidad, no solo por conveniencia.' },
            { t: 'Combinar actividades presenciales y virtuales cuando aporten cobertura apropiada', bin: 'remote', why: 'La revisión incorpora orientación ampliada para auditorías híbridas.' },
            { t: 'Preparar alternativas ante fallas de conexión o acceso a plataformas', bin: 'remote', why: 'La tecnología afecta la continuidad de entrevistas y actividades de auditoría.' },
            { t: 'Verificar quién participa en entrevistas realizadas a distancia', bin: 'remote', why: 'La interacción remota requiere asegurar la confiabilidad del proceso.' },
            { t: 'Proteger registros, pantallas y archivos compartidos durante la auditoría', bin: 'evidence', why: 'La evidencia digital requiere controles apropiados de confidencialidad.' },
            { t: 'Corroborar el origen y la integridad de documentos recibidos en línea', bin: 'evidence', why: 'La evidencia debe poder verificarse antes de sostener conclusiones.' },
            { t: 'Definir cómo se almacenan y eliminan archivos digitales de auditoría', bin: 'evidence', why: 'El tratamiento de evidencia debe ser seguro y acordado.' },
            { t: 'Considerar riesgos de seguridad de la información al usar herramientas virtuales', bin: 'evidence', why: 'El uso de tecnología incorpora riesgos que requieren control.' },
            { t: 'Evaluar competencia para seleccionar y usar métodos digitales', bin: 'competence', why: 'La competencia del auditor debe ajustarse a las técnicas que emplea.' },
            { t: 'Mantener desarrollo profesional continuo en auditoría y herramientas digitales', bin: 'competence', why: 'La revisión enfatiza aprendizaje y actualización continua.' },
            { t: 'Combinar habilidades técnicas, de auditoría y comunicación en el equipo', bin: 'competence', why: 'La competencia del equipo puede reunirse entre varias personas.' },
            { t: 'Reconocer límites de la evidencia cuando la observación es virtual', bin: 'evidence', why: 'El método debe permitir evidencia suficiente y confiable.' }
          ],
          lesson: 'ISO 19011:2026 fue publicada en mayo de 2026. La revisión amplía las directrices sobre auditorías remotas e híbridas, tecnología, riesgos y desarrollo profesional continuo. Sigue siendo una guía no certificable.'
        }
      ]
    },
    {
      id: '22301', code: 'ISO 22301', name: 'Isla Continuidad', color: '#3478c8', kind: 'lighthouse', x: 840, y: 800,
      what: 'Sistema de gestión de continuidad del negocio: prepararse para interrupciones y mantener o recuperar actividades prioritarias.',
      facts: ['Edición publicada vigente: ISO 22301:2019, con la enmienda climática de 2024.', 'La tercera edición está en desarrollo; un borrador no reemplaza la edición publicada.', 'La organización determina prioridades mediante análisis de impacto y riesgos.'],
      levels: [
        {
          type: 'sort', title: 'Prioridad en una interrupción',
          brief: 'No todas las actividades se recuperan al mismo tiempo. Primero entiende impactos, dependencias y objetivos de continuidad.',
          goal: 'Clasifica cada decisión como análisis, estrategia o preparación.',
          bins: [
            { id: 'analysis', label: 'Análisis', hint: 'Impactos y dependencias' },
            { id: 'strategy', label: 'Estrategia', hint: 'Cómo continuar o recuperar' },
            { id: 'prepare', label: 'Preparación', hint: 'Planes y pruebas' }
          ],
          cards: [
            { t: 'Determinar cuánto tiempo puede estar interrumpido un servicio crítico', bin: 'analysis', why: 'El análisis de impacto permite fijar prioridades y tiempos objetivo.' },
            { t: 'Identificar personal, instalaciones, información y proveedores necesarios', bin: 'analysis', why: 'Las dependencias ayudan a comprender impactos de la interrupción.' },
            { t: 'Elegir una ubicación alterna para operar durante una inundación', bin: 'strategy', why: 'Es una opción de continuidad para sostener actividades prioritarias.' },
            { t: 'Acordar capacidad de respaldo con un proveedor alterno', bin: 'strategy', why: 'La estrategia define recursos para continuar o recuperar.' },
            { t: 'Ensayar el plan de recuperación con responsables y observadores', bin: 'prepare', why: 'Los ejercicios comprueban si el plan puede ejecutarse.' },
            { t: 'Actualizar contactos y comunicar cómo activar el plan', bin: 'prepare', why: 'Un plan debe poder activarse y comunicar responsabilidades.' }
          ],
          lesson: 'Análisis de impacto → estrategias → planes y ejercicios. La continuidad se diseña para prioridades concretas, no como una carpeta genérica.'
        },
        {
          type: 'audit', title: 'Interrupción en RedVital',
          progressKey: '22301-audit-20',
          lives: 5,
          brief: 'RedVital presta servicios esenciales y aplica ISO 22301:2019. Resuelve 20 casos; cada error te cuesta una vida.',
          goal: 'Encuentra la evidencia problemática y elige el requisito aplicable.',
          cases: [
            auditCase('Análisis de impacto', 'El análisis no identifica qué productos y servicios deben recuperarse primero ni sus tiempos objetivo.', '8.2.2', 'Análisis de impacto en el negocio', 'El análisis determina prioridades, impactos y plazos de interrupción aceptables.', ['Los responsables de procesos participan en entrevistas.', 'Las dependencias de proveedores están documentadas.'], [{ c: '8.3', t: 'Estrategias y soluciones', why: 'No se puede elegir una estrategia sin establecer prioridades de impacto.' }, { c: '9.1', t: 'Seguimiento del desempeño', why: 'El hallazgo ocurre al analizar impactos, no al medir el sistema.' }]),
            auditCase('Proveedor de telecomunicaciones', 'El análisis ignora que la operación depende de un único proveedor de conectividad sin alternativa.', '8.2.2', 'Análisis de impacto y dependencias', 'Las dependencias de recursos y proveedores deben considerarse para entender impactos.', ['El proveedor tiene un contacto de emergencia.', 'Las funciones de recuperación están asignadas.'], [{ c: '8.3', t: 'Estrategia de continuidad', why: 'Primero debe comprenderse la dependencia; luego se decide la estrategia.' }, { c: '8.1', t: 'Planificación operacional', why: 'La brecha está en el análisis de continuidad.' }]),
            auditCase('Estrategia de recuperación', 'Se fija un objetivo de recuperación menor que el tiempo que realmente necesita el proceso para volver a operar.', '8.3', 'Estrategias y soluciones de continuidad', 'Las estrategias deben satisfacer los requisitos de continuidad y los tiempos identificados en el análisis.', ['El plan identifica actividades prioritarias.', 'Los recursos alternos se revisan cada semestre.'], [{ c: '8.2.2', t: 'Análisis de impacto', why: 'El impacto se evaluó; la solución elegida no permite cumplir el objetivo.' }, { c: '8.4', t: 'Planes de continuidad', why: 'La brecha es la estrategia y capacidad de recuperación elegida.' }]),
            auditCase('Plan de crisis', 'El plan no explica quién puede activarlo ni qué condiciones justifican su activación.', '8.4', 'Planes y procedimientos de continuidad', 'Los planes describen cómo responder, quién decide y cómo activar la continuidad.', ['El plan incluye rutas de escalamiento.', 'Los equipos de recuperación tienen suplentes.'], [{ c: '5.3', t: 'Roles y responsabilidades', why: 'La responsabilidad debe estar explicada dentro de la preparación operativa.' }, { c: '8.3', t: 'Estrategias', why: 'La falta está en el procedimiento para ejecutar la respuesta.' }]),
            auditCase('Prueba de recuperación', 'La empresa declara que recupera respaldos en cuatro horas, pero nunca realiza una prueba de restauración.', '8.5', 'Programa de ejercicios', 'Los ejercicios validan la capacidad para ejecutar estrategias y planes de continuidad.', ['Las copias se generan según calendario.', 'Los resultados de incidentes reales se registran.'], [{ c: '8.4', t: 'Planes y procedimientos', why: 'La prueba es necesaria para comprobar si el plan funciona en la práctica.' }, { c: '9.1', t: 'Seguimiento del desempeño', why: 'Se requiere un ejercicio planificado para validar la preparación.' }]),
            auditCase('Alcance del sistema', 'El alcance excluye el centro de atención que recibe todos los reportes de emergencia de clientes.', '4.3', 'Alcance del sistema de continuidad', 'El alcance debe considerar límites, dependencias e interfaces que afectan los resultados previstos.', ['Las sedes incluidas están enumeradas.', 'Los servicios cubiertos se describen en el alcance.'], [{ c: '4.1', t: 'Contexto', why: 'La definición del alcance debe reflejar las interfaces relevantes.' }, { c: '8.2.2', t: 'Análisis de impacto', why: 'El hallazgo es una exclusión inadecuada del sistema.' }]),
            auditCase('Cambio climático', 'El análisis del contexto descarta el cambio climático sin evaluar riesgos de calor extremo e inundación para la operación.', '4.1', 'Contexto de la organización', 'La enmienda de 2024 pide determinar si el cambio climático es pertinente para el contexto.', ['Se revisan interrupciones históricas de servicios.', 'Las partes interesadas relevantes están identificadas.'], [{ c: '8.2.3', t: 'Riesgos de interrupción', why: 'Primero debe determinarse la pertinencia en el contexto del sistema.' }, { c: '4.2', t: 'Partes interesadas', why: 'El hallazgo está en el análisis de contexto.' }]),
            auditCase('Expectativas del regulador', 'Se identifican requisitos del regulador sobre continuidad, pero nunca se decide cuáles serán atendidos por el sistema.', '4.2', 'Necesidades y expectativas de partes interesadas', 'Se determinan partes interesadas pertinentes y cuáles requisitos se abordarán.', ['Las obligaciones legales se mantienen actualizadas.', 'El alcance del sistema está aprobado.'], [{ c: '6.1', t: 'Riesgos y oportunidades', why: 'El caso trata de determinar requisitos pertinentes de partes interesadas.' }, { c: '4.3', t: 'Alcance del sistema', why: 'No se describe un problema de límites del sistema.' }]),
            auditCase('Objetivo de continuidad', 'El objetivo de recuperar operaciones no tiene indicador, recursos, responsables ni fechas de seguimiento.', '6.2', 'Objetivos de continuidad y planificación', 'Los objetivos deben ser medibles cuando sea posible y contar con planes para alcanzarlos.', ['La política está disponible al personal.', 'Las actividades prioritarias están identificadas.'], [{ c: '9.1', t: 'Seguimiento y evaluación', why: 'El objetivo carece desde el inicio de atributos y planificación.' }, { c: '8.3', t: 'Estrategias', why: 'El problema es cómo planear y medir el objetivo.' }]),
            auditCase('Competencia de respuesta', 'El equipo de crisis no sabe ejecutar sus funciones y no hay evidencia de formación o experiencia.', '7.2', 'Competencia', 'La organización determina y asegura competencia para quienes realizan tareas bajo su control.', ['Las funciones del equipo están documentadas.', 'Los suplentes reciben las comunicaciones del sistema.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'Conocer el plan no sustituye la competencia para desempeñar el rol.' }, { c: '8.4', t: 'Planes de continuidad', why: 'El problema está en competencia del personal asignado.' }]),
            auditCase('Comunicación de emergencia', 'Durante una interrupción no existe método para informar a clientes sobre el estado del servicio.', '7.4', 'Comunicación', 'La organización determina qué, cuándo, con quién y cómo comunicar en el sistema.', ['Los voceros autorizados están identificados.', 'Los contactos de proveedores se revisan periódicamente.'], [{ c: '8.4', t: 'Planes y procedimientos', why: 'La comunicación externa debe definirse como parte del sistema.' }, { c: '7.5', t: 'Información documentada', why: 'El problema es el proceso de comunicación, no conservar documentos.' }]),
            auditCase('Versiones del plan', 'La sala de control conserva una versión antigua del plan con teléfonos que ya no están activos.', '7.5', 'Información documentada', 'La información requerida debe estar disponible en el lugar y versión adecuados y protegerse frente a cambios no deseados.', ['Las versiones aprobadas tienen fecha y responsable.', 'Los documentos obsoletos se retiran del repositorio.'], [{ c: '8.4', t: 'Planes de continuidad', why: 'El contenido existe, pero se controla mal su versión y disponibilidad.' }, { c: '7.4', t: 'Comunicación', why: 'No se describe falta de comunicación sino control documental.' }]),
            auditCase('Proveedor alterno', 'El plan depende de un proveedor sustituto que nunca confirmó capacidad ni condiciones de activación.', '8.3', 'Estrategias y soluciones de continuidad', 'Las soluciones deben ser viables y estar disponibles para cumplir los objetivos de continuidad.', ['Los contratos vigentes asignan responsabilidades.', 'Los proveedores críticos están identificados.'], [{ c: '8.4', t: 'Planes y procedimientos', why: 'La estrategia no es viable sin verificar capacidad del proveedor.' }, { c: '8.2.3', t: 'Evaluación de riesgos', why: 'El hallazgo es que la solución seleccionada no está disponible.' }]),
            auditCase('Sustitución de personal', 'El plan asigna la recuperación a una sola persona y no contempla ausencias durante una crisis.', '8.4', 'Planes y procedimientos de continuidad', 'Los planes deben permitir responder con roles claros y recursos disponibles.', ['Los responsables tienen funciones descritas.', 'El sistema identifica competencias necesarias.'], [{ c: '8.3', t: 'Estrategias', why: 'La brecha está en la cobertura y ejecución del plan.' }, { c: '7.2', t: 'Competencia', why: 'El problema es falta de suplencia, no de conocimientos.' }]),
            auditCase('Indicadores de continuidad', 'Se registran tiempos de interrupción, pero nadie analiza si se cumplieron objetivos ni tendencias.', '9.1', 'Seguimiento, medición, análisis y evaluación', 'La organización evalúa el desempeño y eficacia del sistema con información apropiada.', ['Los eventos se registran con hora de inicio y fin.', 'Los responsables informan resultados de ejercicios.'], [{ c: '9.2', t: 'Auditoría interna', why: 'Los datos existen; falta analizarlos para evaluar el sistema.' }, { c: '8.5', t: 'Ejercicios', why: 'El hallazgo es el análisis del desempeño, no realizar el ejercicio.' }]),
            auditCase('Auditoría del BCMS', 'El programa omite auditorías a procesos prioritarios y no considera cambios ni resultados anteriores.', '9.2', 'Auditoría interna', 'El programa considera importancia de procesos, cambios y resultados de auditorías previas.', ['Los auditores tienen competencia asignada.', 'Los resultados se informan a los responsables.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'El hallazgo está en la cobertura y programación de auditoría.' }, { c: '5.2', t: 'Política de continuidad', why: 'La política existe; el problema es el programa auditor.' }]),
            auditCase('Revisión de dirección', 'La dirección no revisa resultados de ejercicios ni cambios de riesgos antes de aprobar el presupuesto anual.', '9.3', 'Revisión por la dirección', 'La revisión considera desempeño, cambios, objetivos y oportunidades de mejora del sistema.', ['Las reuniones directivas tienen calendario.', 'Los objetivos de continuidad están aprobados.'], [{ c: '9.1', t: 'Seguimiento y medición', why: 'La información está disponible, pero no se revisa por la dirección.' }, { c: '5.1', t: 'Liderazgo', why: 'El requisito específico es revisar el sistema a intervalos planificados.' }]),
            auditCase('Acción tras una caída', 'Después de una interrupción repetida se restaura el servicio, pero no se analizan causas ni eficacia de acciones.', '10.1', 'No conformidad y acción correctiva', 'Se reacciona, determinan causas, implementan acciones y se revisa su eficacia.', ['El incidente se comunica a las áreas afectadas.', 'Los datos de recuperación quedan registrados.'], [{ c: '8.4', t: 'Planes y procedimientos', why: 'La respuesta ocurrió; falta corregir la causa de la recurrencia.' }, { c: '10.2', t: 'Mejora continua', why: 'La situación requiere acción correctiva sobre una falla repetida.' }]),
            auditCase('Capacidad de recuperación', 'Después de un ejercicio fallido nadie evalúa si los planes, recursos o capacidades deben actualizarse.', '8.6', 'Evaluación de la documentación y capacidades de continuidad', 'Los resultados de ejercicios y eventos alimentan la evaluación y actualización de capacidades.', ['Las lecciones del ejercicio se registran.', 'Los planes vigentes tienen responsable.'], [{ c: '8.5', t: 'Programa de ejercicios', why: 'El ejercicio ya se ejecutó; falta evaluar las capacidades y documentación.' }, { c: '10.2', t: 'Mejora continua', why: 'La evaluación de capacidades tras un ejercicio es el requisito específico.' }]),
            auditCase('Control de proceso externo', 'Un centro de datos contratado cambia su método de recuperación sin que RedVital evalúe el impacto.', '8.1', 'Planificación y control operacional', 'Los procesos externalizados que afectan la continuidad se controlan según criterios definidos.', ['El contrato establece niveles de servicio.', 'Se revisan informes de disponibilidad del centro.'], [{ c: '8.3', t: 'Estrategias de continuidad', why: 'El cambio del proveedor requiere control del proceso externalizado.' }, { c: '7.4', t: 'Comunicación', why: 'La brecha es el control operativo del proveedor.' }])
          ],
          lesson: 'ISO 22301:2019 sustituyó a la edición 2012 y se alinea con la estructura común de sistemas de gestión. La enmienda de 2024 pide determinar si el cambio climático es pertinente para el contexto.'
        },
        {
          type: 'sort', title: 'Evolución de ISO 22301',
          brief: 'La edición 2019 sustituyó a la 2012 y alineó la continuidad del negocio con la estructura común de sistemas de gestión.',
          goal: 'Ubica los cambios y prácticas clave en los capítulos 4 al 10.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Entorno y alcance', tooltip: 'Capítulo 4: ¿Qué contexto, partes interesadas y alcance definen el sistema de continuidad?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Compromiso y política', tooltip: 'Capítulo 5: ¿Quién impulsa la política, asigna responsabilidades y demuestra compromiso?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Riesgos y objetivos', tooltip: 'Capítulo 6: ¿Qué riesgos afectan la continuidad y qué objetivos se establecen?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Recursos y competencia', tooltip: 'Capítulo 7: ¿Qué recursos, personas, comunicación e información necesita el plan?' },
            { id: 'c8', label: '8 · Operación', hint: 'Análisis y recuperación', tooltip: 'Capítulo 8: ¿Cómo se analizan impactos, se eligen estrategias y se ejecutan planes de continuidad?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Medición y auditoría', tooltip: 'Capítulo 9: ¿Cómo se mide el desempeño, se hacen ejercicios y se audita el sistema?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Acción correctiva', tooltip: 'Capítulo 10: ¿Cómo se corrigen fallas y se mejora la capacidad de continuidad?' }
          ],
          cards: [
            { t: 'Alinear la continuidad del negocio con la estructura común de sistemas de gestión', bin: 'c4', why: 'La edición 2019 adoptó la estructura armonizada y el enfoque de contexto.' },
            { t: 'Determinar si el cambio climático es pertinente para el contexto del BCMS', bin: 'c4', why: 'La enmienda común de 2024 incorporó esta consideración.' },
            { t: 'Asignar responsabilidades para dirigir y apoyar el sistema de continuidad', bin: 'c5', why: 'El liderazgo define dirección y responsabilidades.' },
            { t: 'Asegurar una política de continuidad coherente con el propósito', bin: 'c5', why: 'La política orienta objetivos y compromiso.' },
            { t: 'Determinar riesgos y oportunidades que afecten resultados de continuidad', bin: 'c6', why: 'La planificación considera incertidumbres que pueden afectar el sistema.' },
            { t: 'Establecer objetivos de continuidad medibles y acciones para lograrlos', bin: 'c6', why: 'Los objetivos deben planificarse y seguirse.' },
            { t: 'Asegurar competencia para roles de respuesta y recuperación', bin: 'c7', why: 'El personal debe poder realizar funciones asignadas.' },
            { t: 'Controlar información documentada y comunicaciones de crisis', bin: 'c7', why: 'El apoyo incluye recursos, comunicación y documentos controlados.' },
            { t: 'Usar análisis de impacto y riesgos como base para estrategias y planes', bin: 'c8', why: 'El análisis y la operación se integran en la cláusula 8.' },
            { t: 'Probar capacidades de continuidad mediante ejercicios y evaluaciones', bin: 'c8', why: 'Los ejercicios validan planes y soluciones seleccionadas.' },
            { t: 'Medir y evaluar la capacidad para cumplir objetivos de recuperación', bin: 'c9', why: 'El desempeño se evalúa con datos de ejercicios e interrupciones.' },
            { t: 'Auditar internamente el sistema y revisar resultados con la dirección', bin: 'c9', why: 'Auditoría y revisión directiva son herramientas de evaluación.' },
            { t: 'Investigar fallas, corregir causas y mejorar la capacidad de continuidad', bin: 'c10', why: 'La edición mantiene acción correctiva y mejora continua.' },
            { t: 'Revisar el sistema después de cambios e incidentes relevantes', bin: 'c10', why: 'La mejora se alimenta de resultados y cambios.' }
          ],
          lesson: 'La edición 2019 no debe confundirse con un borrador posterior: es la edición publicada vigente considerada aquí. La enmienda climática de 2024 se integra en el contexto del sistema.'
        }
      ]
    },
    {
      id: '42001', code: 'ISO/IEC 42001', name: 'Isla IA Responsable', color: '#5366d8', kind: 'castle', x: 160, y: 800,
      what: 'Sistema de gestión de inteligencia artificial: gobernar el desarrollo y uso de sistemas de IA considerando riesgos e impactos.',
      facts: ['ISO/IEC 42001:2023 es la primera edición del estándar para sistemas de gestión de IA.', 'La ficha consultada no registra una edición posterior publicada a la fecha de esta revisión.', 'La norma puede aplicarse a organizaciones que desarrollan o usan IA.'],
      levels: [
        {
          type: 'sort', title: 'Gobernar la inteligencia artificial',
          brief: 'Un sistema de gestión de IA conecta contexto, evaluación de impactos, riesgos, controles y supervisión.',
          goal: 'Clasifica cada actividad por su función en el sistema.',
          bins: [
            { id: 'context', label: 'Contexto', hint: 'Usos y partes interesadas' },
            { id: 'risk', label: 'Evaluación', hint: 'Riesgos e impactos' },
            { id: 'control', label: 'Controles', hint: 'Tratamiento y ciclo de vida' },
            { id: 'people', label: 'Personas', hint: 'Competencia y supervisión' }
          ],
          cards: [
            { t: 'Inventariar dónde se usa IA y con qué propósito', bin: 'context', why: 'El contexto y alcance deben describir usos y servicios de IA pertinentes.' },
            { t: 'Identificar usuarios, personas afectadas y expectativas', bin: 'context', why: 'Las partes interesadas ayudan a definir obligaciones y riesgos.' },
            { t: 'Valorar consecuencias de un sistema de selección automatizada', bin: 'risk', why: 'La evaluación de impacto estudia consecuencias para personas y sociedad.' },
            { t: 'Estimar probabilidad y efecto de una salida incorrecta del modelo', bin: 'risk', why: 'La evaluación de riesgos considera eventos y consecuencias.' },
            { t: 'Definir controles para validar datos y resultados antes del despliegue', bin: 'control', why: 'Los controles de ciclo de vida reducen riesgos identificados.' },
            { t: 'Asignar una persona con autoridad para revisar resultados sensibles', bin: 'people', why: 'La supervisión y competencia humanas apoyan un uso responsable.' }
          ],
          lesson: 'ISO/IEC 42001 no es una lista universal de controles técnicos: cada organización identifica el contexto de IA y decide cómo gestionar riesgos e impactos.'
        },
        {
          type: 'audit', title: 'Sistema de IA en DecideYa',
          progressKey: '42001-audit-20',
          lives: 5,
          brief: 'DecideYa usa IA para priorizar solicitudes y apoyar decisiones. Resuelve 20 casos basados en ISO/IEC 42001:2023; cada error te cuesta una vida.',
          goal: 'Encuentra la evidencia problemática y elige el requisito o control aplicable.',
          cases: [
            auditCase('Inventario de IA', 'La organización no sabe qué áreas usan modelos externos ni qué decisiones dependen de ellos.', '4.3', 'Alcance del sistema de gestión de IA', 'El alcance debe considerar contexto, partes interesadas, actividades y sistemas de IA pertinentes.', ['Los sistemas críticos tienen responsables asignados.', 'Los servicios incluidos están descritos.'], [{ c: '4.1', t: 'Contexto de la organización', why: 'El hallazgo concreto es no delimitar qué sistemas y áreas quedan en el alcance.' }, { c: '6.1.2', t: 'Evaluación de riesgos de IA', why: 'No se pueden evaluar riesgos de sistemas que no están identificados.' }]),
            auditCase('Reclutamiento automatizado', 'La evaluación no considera efectos de falsos rechazos sobre postulantes ni grupos potencialmente afectados.', '6.1.4', 'Evaluación de impacto del sistema de IA', 'La evaluación de impacto considera consecuencias para individuos y grupos a lo largo del ciclo de vida.', ['El modelo tiene propietario de negocio.', 'Los criterios de uso están documentados.'], [{ c: '6.1.2', t: 'Evaluación de riesgos de IA', why: 'El caso se centra en el impacto sobre personas y grupos.' }, { c: '8.1', t: 'Planificación y control operacional', why: 'La brecha es que no se evaluaron impactos antes de operar.' }]),
            auditCase('Riesgo del modelo', 'El método de evaluación no define criterios de aceptación ni cómo comparar resultados entre modelos.', '6.1.2', 'Proceso de evaluación de riesgos de IA', 'El proceso debe ser apropiado y producir resultados consistentes, válidos y comparables.', ['Los riesgos tienen propietarios.', 'Los cambios importantes activan una revisión.'], [{ c: '6.1.3', t: 'Tratamiento de riesgos de IA', why: 'El problema es el método de evaluación, no la selección de controles.' }, { c: '8.2', t: 'Evaluación operacional', why: 'La cláusula 6.1.2 define el proceso organizacional de evaluación.' }]),
            auditCase('Plan de tratamiento', 'Un riesgo alto se acepta sin aprobación ni explicación y no se determina riesgo residual.', '6.1.3', 'Tratamiento de riesgos de IA', 'El tratamiento define opciones, controles y aceptación del riesgo residual por quien corresponda.', ['La matriz de riesgos identifica responsables.', 'Los controles tienen fechas de revisión.'], [{ c: '6.1.4', t: 'Evaluación de impacto', why: 'El impacto debe analizarse, pero aquí falla la decisión de tratamiento.' }, { c: '8.3', t: 'Implementación del tratamiento', why: 'El problema es aprobar y documentar la decisión de tratamiento.' }]),
            auditCase('Política de IA', 'La política habla de innovación, pero no establece compromisos para gestionar riesgos e impactos de IA.', '5.2', 'Política de IA', 'La política debe orientar objetivos y comprometer a la organización con la gestión responsable de IA.', ['La dirección asigna responsables de IA.', 'Los servicios ofrecidos están identificados.'], [{ c: '6.2', t: 'Objetivos de IA', why: 'El problema es el compromiso rector de la política.' }, { c: '7.3', t: 'Concienciación', why: 'La brecha está en el contenido y compromiso de la política.' }]),
            auditCase('Responsabilidad del sistema', 'Nadie tiene autoridad para detener un modelo cuando aparecen resultados dañinos o fuera de lo esperado.', '5.3', 'Roles, responsabilidades y autoridades', 'Se asignan y comunican responsabilidades y autoridades para funciones relacionadas con IA.', ['Los propietarios de producto están identificados.', 'Los cambios de modelo requieren aprobación técnica.'], [{ c: '8.1', t: 'Control operacional', why: 'La autoridad debe asignarse antes de ejecutar controles.' }, { c: '7.2', t: 'Competencia', why: 'El problema no es conocimiento sino autoridad y responsabilidad.' }]),
            auditCase('Objetivo de IA', 'El objetivo de reducir errores no tiene métrica, responsable ni plan para revisar resultados por grupo.', '6.2', 'Objetivos de IA y planificación', 'Los objetivos deben ser coherentes con la política, medibles cuando sea posible y planificados.', ['La dirección revisa proyectos de IA.', 'Los datos de entrenamiento están inventariados.'], [{ c: '9.1', t: 'Seguimiento y evaluación', why: 'No puede evaluarse un objetivo que no se definió ni planificó.' }, { c: '6.1.2', t: 'Evaluación de riesgos', why: 'El hallazgo se refiere a establecer y planificar objetivos.' }]),
            auditCase('Competencia del equipo', 'Quienes validan el modelo no conocen sus límites ni cómo detectar errores relevantes para el uso previsto.', '7.2', 'Competencia', 'La organización asegura que las personas tengan competencias apropiadas para sus tareas de IA.', ['Los roles del equipo están documentados.', 'Los usuarios reciben instrucciones de operación.'], [{ c: '7.3', t: 'Concienciación', why: 'El caso es sobre habilidad necesaria para validar, no solo conocimiento general.' }, { c: '8.1', t: 'Control operacional', why: 'El déficit principal es competencia del personal.' }]),
            auditCase('Concienciación de usuarios', 'Los usuarios creen que la salida del asistente es siempre correcta y desconocen cómo escalar errores.', '7.3', 'Concienciación', 'Las personas deben comprender su contribución y las consecuencias de incumplir el sistema de IA.', ['La guía de uso está disponible.', 'Los modelos registran su versión.'], [{ c: '7.2', t: 'Competencia', why: 'El caso describe falta de conciencia sobre límites y escalamiento.' }, { c: '7.4', t: 'Comunicación', why: 'No se trata de definir qué comunicar entre partes.' }]),
            auditCase('Datos de entrenamiento', 'No se registra el origen, versión ni autorización de uso de los datos con los que se entrena el modelo.', '7.5', 'Información documentada', 'La información que permite controlar el sistema y demostrar decisiones debe mantenerse y protegerse.', ['Los conjuntos de prueba tienen versiones controladas.', 'Los resultados de validación se archivan.'], [{ c: '8.1', t: 'Planificación y control operacional', why: 'La evidencia apunta a trazabilidad documental de datos.' }, { c: '6.1.2', t: 'Evaluación de riesgos', why: 'Sin trazabilidad no se puede evaluar bien el riesgo, pero el control inmediato es documental.' }]),
            auditCase('Validación antes de publicar', 'El modelo se libera sin comprobar que sus resultados son adecuados para el propósito previsto.', '8.1', 'Planificación y control operacional', 'Los procesos deben controlarse de acuerdo con criterios definidos para el ciclo de vida de IA.', ['El equipo prueba cambios en entorno controlado.', 'Las versiones aprobadas quedan identificadas.'], [{ c: '9.1', t: 'Seguimiento del desempeño', why: 'La validación previa forma parte del control operacional.' }, { c: '8.2', t: 'Evaluación de riesgos', why: 'No se describe falta de evaluación de riesgo sino ausencia de validación.' }]),
            auditCase('Impacto antes del cambio', 'Una actualización amplia el uso del modelo a menores de edad sin repetir la evaluación de impacto.', '8.4', 'Evaluación del impacto del sistema de IA', 'El impacto se evalúa y actualiza cuando cambian contexto, uso o población afectada.', ['Los cambios se registran antes de desplegarse.', 'Las quejas se revisan por un responsable.'], [{ c: '8.3', t: 'Tratamiento de riesgos de IA', why: 'La brecha es no revaluar impactos del nuevo uso.' }, { c: '6.1.4', t: 'Proceso de evaluación de impacto', why: 'La cláusula 8.4 exige llevar el proceso a la operación.' }]),
            auditCase('Proveedor de modelo', 'Un proveedor externo cambia el modelo sin avisar y la organización no verifica sus controles ni resultados.', '8.1', 'Control operacional de IA', 'Los procesos y cambios externos que afectan al sistema deben permanecer bajo control de la organización.', ['El contrato identifica canales de soporte.', 'Los proveedores críticos tienen responsable interno.'], [{ c: '7.4', t: 'Comunicación', why: 'El hallazgo va más allá de comunicación: falta control del proveedor y del cambio.' }, { c: '8.3', t: 'Tratamiento de riesgos', why: 'El cambio no fue controlado operacionalmente.' }]),
            auditCase('Monitoreo de resultados', 'No se revisan deriva del modelo ni cambios de precisión después de modificar los datos de entrada.', '9.1', 'Seguimiento, medición, análisis y evaluación', 'El desempeño se monitorea con métodos y momentos que permitan evaluar eficacia del sistema.', ['Los incidentes se clasifican por gravedad.', 'Los cambios de versión se aprueban.'], [{ c: '8.1', t: 'Control operacional', why: 'El problema es no seguir desempeño tras la operación y cambios.' }, { c: '9.2', t: 'Auditoría interna', why: 'El seguimiento del modelo no sustituye una auditoría del sistema.' }]),
            auditCase('Incidente de IA', 'Un resultado discriminatorio se reporta, pero no se registra ni se analiza su causa o impacto.', '10.2', 'No conformidad y acción correctiva', 'La organización reacciona, evalúa causas e impactos y verifica la eficacia de acciones correctivas.', ['El canal de reporte está disponible.', 'El responsable de IA recibe notificaciones críticas.'], [{ c: '8.4', t: 'Evaluación de impacto', why: 'Además de evaluar impacto, hay que corregir la no conformidad y sus causas.' }, { c: '9.1', t: 'Seguimiento', why: 'El reporte ocurrió; falta investigar y corregir.' }]),
            auditCase('Auditoría del sistema', 'El equipo de proyecto audita su propio sistema y no se comprueba imparcialidad ni cobertura.', '9.2', 'Auditoría interna', 'El programa y los auditores deben dar información sobre conformidad y eficacia con objetividad.', ['Los criterios de auditoría se definen antes.', 'Los resultados llegan a la dirección responsable.'], [{ c: '7.2', t: 'Competencia', why: 'La brecha principal es independencia y cobertura del programa.' }, { c: '9.3', t: 'Revisión por la dirección', why: 'No se describe una revisión de resultados por la dirección.' }]),
            auditCase('Revisión de dirección', 'La dirección no revisa incidentes, desempeño del modelo ni cambios en el contexto de IA.', '9.3', 'Revisión por la dirección', 'La dirección revisa el sistema a intervalos planificados y toma decisiones sobre su eficacia.', ['Los indicadores están disponibles.', 'Los proyectos tienen responsables de negocio.'], [{ c: '9.1', t: 'Seguimiento y evaluación', why: 'Hay datos, pero falta la revisión directiva del sistema.' }, { c: '5.1', t: 'Liderazgo', why: 'La falla es el contenido de la revisión periódica.' }]),
            auditCase('Regulación de decisiones automatizadas', 'El análisis del contexto no revisa nuevas reglas que afectan el uso de IA en decisiones sobre personas.', '4.1', 'Contexto de la organización', 'El contexto considera cambios tecnológicos, sociales y legales que pueden afectar los resultados del sistema.', ['Las partes interesadas relevantes están identificadas.', 'El alcance del sistema de IA está aprobado.'], [{ c: '6.1.2', t: 'Evaluación de riesgos de IA', why: 'La organización primero debe comprender los cambios externos relevantes.' }, { c: '4.2', t: 'Partes interesadas', why: 'El hallazgo se centra en el entorno externo, no en expectativas de una parte concreta.' }]),
            auditCase('Requisitos de usuarios', 'Se conocen expectativas de transparencia de los usuarios, pero no se determina cuáles serán tratadas por el sistema.', '4.2', 'Necesidades y expectativas de partes interesadas', 'Se determina qué necesidades pertinentes se abordarán en el sistema de gestión de IA.', ['El alcance identifica los servicios de IA.', 'Los datos de prueba tienen responsables.'], [{ c: '7.4', t: 'Comunicación', why: 'La brecha no es emitir mensajes, sino determinar requisitos pertinentes.' }, { c: '4.3', t: 'Alcance', why: 'Las expectativas de partes interesadas deben decidirse antes de delimitar controles.' }]),
            auditCase('Información al usuario', 'El producto no indica que una recomendación proviene de IA ni cómo pedir revisión de una decisión.', '7.4', 'Comunicación', 'La organización determina comunicaciones necesarias sobre el sistema y sus responsabilidades.', ['El canal de soporte aparece en el producto.', 'Los cambios se aprueban antes de publicar.'], [{ c: '7.3', t: 'Concienciación', why: 'El usuario externo debe recibir información pertinente; no es solo formación interna.' }, { c: '8.1', t: 'Control operacional', why: 'El control del sistema no reemplaza la comunicación necesaria.' }])
          ],
          lesson: 'ISO/IEC 42001:2023 es la primera edición de la norma de sistemas de gestión de IA. Incluye evaluación de riesgos e impactos. Los controles se eligen según contexto; el juego no sustituye la norma.'
        },
        {
          type: 'sort', title: 'Estructura de ISO/IEC 42001:2023',
          brief: 'Esta primera edición crea un sistema de gestión de IA con requisitos para riesgos, impactos y ciclo de vida.',
          goal: 'Ubica cada práctica en el capítulo correspondiente.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Uso y partes interesadas', tooltip: 'Capítulo 4: ¿Qué usos de IA, asuntos organizacionales y partes interesadas forman el sistema?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Política y responsabilidades', tooltip: 'Capítulo 5: ¿Quién fija la política, autoridad y responsabilidades de la gestión de IA?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Riesgos e impactos', tooltip: 'Capítulo 6: ¿Qué riesgos e impactos de IA se identifican y cómo se planifica su tratamiento?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Personas y documentación', tooltip: 'Capítulo 7: ¿Qué competencia, comunicación y documentación respaldan el sistema de IA?' },
            { id: 'c8', label: '8 · Operación', hint: 'Ciclo de vida de IA', tooltip: 'Capítulo 8: ¿Cómo se controlan datos, desarrollo, cambios y uso a lo largo del ciclo de vida de IA?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Seguimiento y auditoría', tooltip: 'Capítulo 9: ¿Cómo se monitorean riesgos e impactos y se audita el sistema de IA?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Incidentes y corrección', tooltip: 'Capítulo 10: ¿Cómo se investigan incidentes, corrigen fallas y mejora el sistema de IA?' }
          ],
          cards: [
            { t: 'Identificar usos de IA, contexto organizacional y partes interesadas', bin: 'c4', why: 'El sistema se define a partir del contexto y alcance de la organización.' },
            { t: 'Analizar asuntos internos y externos que pueden afectar los resultados del sistema de IA', bin: 'c4', why: 'El contexto debe reflejar cuestiones tecnológicas, sociales y legales pertinentes.' },
            { t: 'Establecer política de IA y asignar autoridad para decisiones', bin: 'c5', why: 'El liderazgo establece dirección y responsabilidades.' },
            { t: 'Integrar gestión de IA en procesos y promover mejora', bin: 'c5', why: 'La dirección responde por la eficacia del sistema.' },
            { t: 'Evaluar riesgos de IA e impactos sobre individuos y grupos', bin: 'c6', why: 'La norma incluye procesos diferenciados de riesgo e impacto.' },
            { t: 'Planificar tratamiento y aceptación de riesgos residuales', bin: 'c6', why: 'La planificación define opciones de tratamiento y objetivos.' },
            { t: 'Asegurar competencias de quienes desarrollan, operan o supervisan IA', bin: 'c7', why: 'Las tareas de IA requieren competencia adecuada.' },
            { t: 'Controlar información sobre modelos, datos, decisiones y cambios', bin: 'c7', why: 'La información documentada permite demostrar y controlar el sistema.' },
            { t: 'Controlar procesos y cambios a lo largo del ciclo de vida del sistema', bin: 'c8', why: 'Los controles operacionales se aplican al desarrollo y uso de IA.' },
            { t: 'Aplicar los controles seleccionados de la Declaración de Aplicabilidad', bin: 'c8', why: 'Los controles del Anexo A se seleccionan según riesgos y tratamiento.' },
            { t: 'Monitorear desempeño, riesgos e impactos del sistema de IA', bin: 'c9', why: 'La organización evalúa el desempeño con métodos adecuados.' },
            { t: 'Auditar y revisar periódicamente el sistema de gestión de IA', bin: 'c9', why: 'Auditoría y revisión permiten evaluar eficacia.' },
            { t: 'Investigar incidentes y corregir no conformidades del sistema', bin: 'c10', why: 'La mejora trata causas y eficacia de acciones.' },
            { t: 'Mejorar el sistema cuando cambian tecnología, usos o impactos', bin: 'c10', why: 'La mejora continua responde al entorno cambiante de IA.' }
          ],
          lesson: 'ISO/IEC 42001:2023 no reemplaza una edición anterior: es la primera. El juego resume su estructura y requisitos base, sin presentar controles voluntarios como universales.'
        }
      ]
    },
    {
      id: '50001', code: 'ISO 50001', name: 'Isla Energía', color: '#ddaa24', kind: 'turbine', x: 840, y: 400,
      what: 'Sistema de gestión de energía: mejorar de forma sistemática el desempeño energético, la eficiencia y el consumo de la organización.',
      facts: ['Edición vigente: ISO 50001:2018, con la enmienda climática de 2024.', 'La edición 2018 alineó la estructura con otras normas de sistemas de gestión y aclaró indicadores, líneas base y datos energéticos.', 'La mejora del desempeño energético se apoya en información y medición.'],
      levels: [
        {
          type: 'sort', title: 'Medir para mejorar energía',
          brief: 'Un sistema energético efectivo enlaza revisión energética, indicadores, línea base, datos y acciones.',
          goal: 'Clasifica cada actividad como análisis, medición o acción.',
          bins: [
            { id: 'analysis', label: 'Análisis', hint: 'Usos y consumo' },
            { id: 'measure', label: 'Medición', hint: 'Datos e indicadores' },
            { id: 'action', label: 'Acción', hint: 'Diseño y compras' }
          ],
          cards: [
            { t: 'Identificar equipos que consumen una parte significativa de la energía', bin: 'analysis', why: 'La revisión energética identifica usos y consumos significativos.' },
            { t: 'Analizar variables que influyen en el consumo del proceso', bin: 'analysis', why: 'Las variables relevantes ayudan a interpretar el desempeño.' },
            { t: 'Definir un indicador que permita comparar desempeño energético', bin: 'measure', why: 'Los indicadores de desempeño permiten evaluar resultados.' },
            { t: 'Acordar qué datos, con qué frecuencia y por quién serán recolectados', bin: 'measure', why: 'El plan de recopilación de datos define mediciones necesarias.' },
            { t: 'Incluir eficiencia energética en el diseño de una nueva línea', bin: 'action', why: 'El diseño puede integrar oportunidades de mejora energética.' },
            { t: 'Evaluar eficiencia al comprar un compresor nuevo', bin: 'action', why: 'Los criterios de adquisición deben considerar desempeño energético.' }
          ],
          lesson: 'Revisión → línea base e indicadores → datos → compras y diseño. Lo que no se mide con método no se puede comparar con confianza.'
        },
        {
          type: 'audit', title: 'Consumo bajo la lupa en FríoAndino',
          progressKey: '50001-audit-20',
          lives: 5,
          brief: 'FríoAndino opera cámaras de refrigeración y una planta de alimentos. Resuelve 20 casos de ISO 50001:2018; cada error te cuesta una vida.',
          goal: 'Encuentra la evidencia problemática y elige el requisito aplicable.',
          cases: [
            auditCase('Revisión energética', 'La revisión no identifica los usos significativos ni considera datos históricos de consumo.', '6.3', 'Revisión energética', 'La revisión analiza usos y consumos, identifica áreas de uso significativo y oportunidades.', ['Las facturas energéticas están disponibles.', 'Los equipos de medición tienen responsables.'], [{ c: '6.4', t: 'Indicadores de desempeño energético', why: 'Antes del indicador se debe analizar el uso y consumo energético.' }, { c: '8.1', t: 'Planificación y control operacional', why: 'El hallazgo ocurre al realizar la revisión energética.' }]),
            auditCase('Indicador energético', 'El indicador de la cámara se expresa solo en consumo total, aunque el volumen almacenado cambia cada mes.', '6.4', 'Indicadores de desempeño energético', 'El indicador debe permitir comparar desempeño y considerar variables relevantes cuando corresponda.', ['La producción diaria se registra.', 'El consumo del equipo se mide cada hora.'], [{ c: '6.5', t: 'Línea base energética', why: 'El caso se centra en el indicador, no en el periodo de referencia.' }, { c: '6.6', t: 'Plan de recopilación de datos', why: 'Los datos existen; falta un indicador que permita comparar.' }]),
            auditCase('Línea base', 'La línea base mezcla un año de operación normal con meses de cierre sin justificar ajustes.', '6.5', 'Línea base energética', 'La línea base debe ser adecuada al periodo y ajustarse cuando los indicadores dejan de reflejar el desempeño.', ['Los indicadores están documentados.', 'Los periodos de producción se conservan.'], [{ c: '6.4', t: 'Indicadores de desempeño energético', why: 'El problema es el periodo de referencia utilizado para comparar.' }, { c: '6.3', t: 'Revisión energética', why: 'La revisión puede informar una línea base, pero el dato incoherente es el baseline.' }]),
            auditCase('Plan de datos', 'No se define quién recoge las lecturas de gas ni cómo se validan cuando falla el medidor.', '6.6', 'Planificación para la recopilación de datos energéticos', 'El plan determina datos, frecuencia, método y responsabilidades para seguimiento.', ['Los medidores tienen identificación única.', 'Los datos mensuales se archivan.'], [{ c: '9.1', t: 'Seguimiento y medición', why: 'El requisito específico es planificar la recopilación de datos.' }, { c: '7.5', t: 'Información documentada', why: 'La brecha incluye método y responsabilidades, no solo almacenamiento.' }]),
            auditCase('Objetivo de eficiencia', 'El objetivo de reducir consumo no tiene responsable, recursos ni plazo para evaluar avance.', '6.2', 'Objetivos energéticos y planificación', 'Los objetivos deben ser coherentes con política y contar con planes para alcanzarlos.', ['La política energética está aprobada.', 'Los responsables de equipos están identificados.'], [{ c: '9.1', t: 'Seguimiento y medición', why: 'Un objetivo requiere planes definidos antes de medir avance.' }, { c: '6.3', t: 'Revisión energética', why: 'No se describe falta de análisis de usos energéticos.' }]),
            auditCase('Compra de motor', 'Compras selecciona un motor solo por precio, sin criterio de eficiencia ni costo de ciclo de vida.', '8.3', 'Adquisición', 'Al adquirir productos, equipos y servicios que afectan el desempeño energético, se consideran criterios energéticos.', ['La solicitud de compra identifica la capacidad requerida.', 'El proveedor entrega ficha técnica.'], [{ c: '8.2', t: 'Diseño', why: 'El caso es una adquisición, no el diseño de una instalación.' }, { c: '8.1', t: 'Control operacional', why: 'La brecha se encuentra en el proceso de compra.' }]),
            auditCase('Diseño de cámara', 'El diseño de una ampliación no considera desempeño energético ni oportunidades de eficiencia.', '8.2', 'Diseño', 'Las oportunidades de mejora energética deben considerarse en actividades de diseño pertinentes.', ['El diseño cumple requisitos de seguridad.', 'Los equipos críticos tienen mantenimiento programado.'], [{ c: '8.3', t: 'Adquisición', why: 'La brecha ocurre al diseñar antes de adquirir los equipos.' }, { c: '6.2', t: 'Objetivos energéticos', why: 'No se describe falta de un objetivo, sino de criterios de diseño.' }]),
            auditCase('Operación de compresor', 'Los parámetros del compresor se modifican sin instrucciones ni criterios que aseguren operación eficiente.', '8.1', 'Planificación y control operacional', 'Las actividades relacionadas con usos significativos se operan bajo criterios establecidos.', ['Los operadores registran horas de funcionamiento.', 'Las alarmas críticas se prueban regularmente.'], [{ c: '6.3', t: 'Revisión energética', why: 'El hallazgo es de operación diaria de un uso significativo.' }, { c: '8.2', t: 'Diseño', why: 'No se trata del diseño de un equipo nuevo.' }]),
            auditCase('Operadores de caldera', 'El personal ajusta combustión sin competencia demostrada ni verificación de resultados.', '7.2', 'Competencia', 'La organización asegura competencia para tareas que afectan el desempeño energético.', ['Los manuales están disponibles.', 'Las lecturas de temperatura se registran.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'El caso requiere capacidad técnica, no solo conocer la política.' }, { c: '8.1', t: 'Control operacional', why: 'El déficit principal es competencia demostrada.' }]),
            auditCase('Conciencia energética', 'El personal deja puertas de cámaras abiertas y desconoce cómo su conducta afecta el consumo.', '7.3', 'Toma de conciencia', 'Las personas deben conocer la política, su contribución y consecuencias de desviarse.', ['La política energética está visible.', 'Los objetivos están comunicados a supervisores.'], [{ c: '7.2', t: 'Competencia', why: 'La evidencia apunta a conciencia del impacto de las acciones.' }, { c: '8.1', t: 'Control operacional', why: 'El equipo no conoce la importancia del procedimiento.' }]),
            auditCase('Cambio climático', 'El contexto no determina si olas de calor pueden elevar demanda y afectar metas de energía.', '4.1', 'Contexto de la organización', 'La enmienda de 2024 pide determinar si el cambio climático es pertinente para el contexto.', ['Se revisan tarifas y disponibilidad de energía.', 'Los usos energéticos significativos están identificados.'], [{ c: '6.1', t: 'Riesgos y oportunidades', why: 'La pertinencia climática debe determinarse primero en el contexto.' }, { c: '4.2', t: 'Partes interesadas', why: 'El caso pregunta por el contexto interno y externo.' }]),
            auditCase('Requisitos del cliente', 'Los clientes solicitan información de desempeño energético, pero no se decide si el sistema debe responder.', '4.2', 'Necesidades y expectativas de partes interesadas', 'Se determina qué necesidades pertinentes se abordarán en el sistema de gestión.', ['El alcance está documentado.', 'Los datos de consumo se conservan.'], [{ c: '7.4', t: 'Comunicación', why: 'La brecha es decidir qué expectativa se abordará, no transmitir información.' }, { c: '4.3', t: 'Alcance del sistema', why: 'No se describe un problema de límites del sistema.' }]),
            auditCase('Obligación energética', 'La planta desconoce una obligación aplicable de reportar su consumo a la autoridad.', '6.1', 'Acciones para abordar riesgos y oportunidades', 'La planificación considera obligaciones y riesgos que puedan afectar los resultados del sistema.', ['Los permisos y requisitos se guardan en repositorio.', 'La dirección recibe informes de energía.'], [{ c: '6.3', t: 'Revisión energética', why: 'El hallazgo es identificar y planificar frente a obligaciones aplicables.' }, { c: '9.1', t: 'Seguimiento', why: 'No se describe un problema de medición.' }]),
            auditCase('Medidor de vapor', 'El medidor usado para calcular indicadores tiene calibración vencida y lecturas imposibles no se investigan.', '9.1', 'Seguimiento, medición, análisis y evaluación', 'Los métodos y equipos deben producir información válida para evaluar desempeño energético.', ['Los registros de mantenimiento están disponibles.', 'El indicador se calcula por periodo.'], [{ c: '6.6', t: 'Plan de recopilación de datos', why: 'El plan existe; falla la confiabilidad de las mediciones.' }, { c: '7.1', t: 'Recursos', why: 'El asunto específico es la validez de los resultados de seguimiento.' }]),
            auditCase('Auditoría del sistema', 'El programa no considera resultados previos y una persona audita decisiones que ella misma tomó.', '9.2', 'Auditoría interna', 'El programa considera importancia de procesos y resultados anteriores y conserva objetividad.', ['Los criterios están definidos antes de cada auditoría.', 'Los resultados se informan a los responsables.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'La brecha es cobertura e imparcialidad de auditoría.' }, { c: '10.1', t: 'Acción correctiva', why: 'No se describe una acción correctiva pendiente.' }]),
            auditCase('Revisión de dirección', 'La dirección no revisa indicadores ni el avance de acciones de eficiencia antes de aprobar nuevas metas.', '9.3', 'Revisión por la dirección', 'La revisión considera desempeño energético, objetivos, auditorías y decisiones de mejora.', ['Las reuniones directivas tienen periodicidad definida.', 'Los objetivos tienen responsables asignados.'], [{ c: '9.1', t: 'Seguimiento energético', why: 'Los indicadores deben revisarse dentro de la revisión directiva.' }, { c: '5.1', t: 'Liderazgo', why: 'El problema es el contenido de la revisión periódica.' }]),
            auditCase('Desviación de consumo', 'Un incremento anormal de energía se corrige en el tablero, pero no se investiga su causa ni se revisa el resultado.', '10.1', 'No conformidad y acción correctiva', 'Se reacciona, determinan causas y se evalúa si la acción evita que el problema se repita.', ['La desviación queda registrada.', 'El responsable operativo fue notificado.'], [{ c: '9.1', t: 'Seguimiento', why: 'La desviación fue detectada; falta tratar su causa.' }, { c: '10.2', t: 'Mejora continua', why: 'El caso describe una desviación concreta que requiere acción correctiva.' }]),
            auditCase('Mejora energética', 'El sistema repite revisiones anuales, pero nunca analiza oportunidades para mejorar el desempeño energético.', '10.2', 'Mejora continua', 'La organización mejora continuamente la adecuación, suficiencia y eficacia del sistema y su desempeño.', ['Las acciones anteriores se registran.', 'Los indicadores se calculan cada mes.'], [{ c: '6.2', t: 'Objetivos energéticos', why: 'No se trata de un objetivo sin plan, sino de falta de mejora continua.' }, { c: '10.1', t: 'Acción correctiva', why: 'No se describe una no conformidad concreta sin corregir.' }]),
            auditCase('Información documentada', 'La hoja de cálculo que contiene la línea base puede ser reemplazada sin control de versión ni respaldo.', '7.5', 'Información documentada', 'La documentación se controla para mantener integridad, disponibilidad y cambios identificables.', ['Los registros de medición tienen acceso restringido.', 'Las instrucciones de operación están vigentes.'], [{ c: '6.5', t: 'Línea base energética', why: 'La línea base está definida; falla el control de su información documentada.' }, { c: '7.4', t: 'Comunicación', why: 'El problema es control documental, no comunicación.' }]),
            auditCase('Comunicación del objetivo', 'El equipo de mantenimiento desconoce el objetivo energético que depende de sus actividades.', '7.4', 'Comunicación', 'La organización determina comunicaciones internas y externas pertinentes para el sistema.', ['El objetivo está aprobado por la dirección.', 'Los indicadores se presentan en el tablero mensual.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'El caso muestra que no se comunica la información necesaria al equipo.' }, { c: '6.2', t: 'Objetivos energéticos', why: 'El objetivo existe; falta comunicarlo a quienes contribuyen.' }])
          ],
          lesson: 'ISO 50001:2018 refuerza el uso de indicadores, líneas base normalizadas y planes de datos energéticos. La enmienda climática de 2024 requiere determinar si el cambio climático es pertinente para el contexto.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO 50001:2018',
          brief: 'La edición 2018 reemplazó la de 2011 y precisó cómo planificar, medir y mejorar el desempeño energético.',
          goal: 'Clasifica las prácticas en el capítulo correspondiente.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Organización y alcance', tooltip: 'Capítulo 4: ¿Qué contexto, partes interesadas y alcance definen el sistema de gestión energética?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Política y responsabilidades', tooltip: 'Capítulo 5: ¿Quién aprueba la política energética y asigna responsabilidades y autoridad?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Revisión, indicadores y línea base', tooltip: 'Capítulo 6: ¿Cómo se revisan usos, consumos, indicadores, líneas base y objetivos energéticos?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Competencia y datos', tooltip: 'Capítulo 7: ¿Qué competencia, comunicación y datos confiables necesita el sistema energético?' },
            { id: 'c8', label: '8 · Operación', hint: 'Diseño y adquisiciones', tooltip: 'Capítulo 8: ¿Cómo se controlan operaciones, diseño, compra y uso de equipos con energía?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Resultados y auditoría', tooltip: 'Capítulo 9: ¿Cómo se evalúan indicadores, cumplimiento, auditorías y revisión directiva?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Acciones y mejora continua', tooltip: 'Capítulo 10: ¿Cómo se corrigen desviaciones y mejora continuamente el desempeño energético?' }
          ],
          cards: [
            { t: 'Adoptar la estructura armonizada para facilitar integración con otros sistemas', bin: 'c4', why: 'La edición 2018 siguió la estructura común de normas de sistemas de gestión.' },
            { t: 'Determinar pertinencia del cambio climático para el sistema energético', bin: 'c4', why: 'La enmienda climática de 2024 añadió esta consideración.' },
            { t: 'Reforzar el liderazgo y la responsabilidad directiva por el desempeño energético', bin: 'c5', why: 'La dirección debe sostener los resultados previstos.' },
            { t: 'Mantener una política energética coherente con el uso y consumo de la organización', bin: 'c5', why: 'La política dirige objetivos y decisiones.' },
            { t: 'Aclarar la revisión energética y el análisis de usos significativos', bin: 'c6', why: 'La revisión energética es la base de la planificación.' },
            { t: 'Precisar indicadores de desempeño y normalización por variables relevantes', bin: 'c6', why: 'Los indicadores deben permitir evaluar cambios reales en desempeño.' },
            { t: 'Fortalecer definición y actualización de la línea base energética', bin: 'c6', why: 'La línea base brinda un periodo de referencia apropiado.' },
            { t: 'Planificar recopilación de datos con método, frecuencia y responsables', bin: 'c6', why: 'El plan de datos energéticos se hizo más explícito.' },
            { t: 'Asegurar competencias y conciencia sobre contribución al desempeño energético', bin: 'c7', why: 'Las personas contribuyen al sistema y necesitan competencia.' },
            { t: 'Controlar datos y documentación para que sean trazables y confiables', bin: 'c7', why: 'La confiabilidad de datos apoya mediciones y decisiones.' },
            { t: 'Integrar criterios de energía en diseño de equipos e instalaciones', bin: 'c8', why: 'La eficiencia se considera antes de cerrar decisiones de diseño.' },
            { t: 'Evaluar desempeño energético al adquirir equipos, productos y servicios', bin: 'c8', why: 'La adquisición considera su efecto en usos y consumo de energía.' },
            { t: 'Evaluar indicadores y resultados con datos válidos', bin: 'c9', why: 'La evaluación depende de mediciones y análisis confiables.' },
            { t: 'Usar auditorías y revisión directiva para conocer eficacia del sistema', bin: 'c9', why: 'La evaluación del sistema integra auditoría y revisión.' },
            { t: 'Corregir desviaciones y mejorar de forma continua el desempeño energético', bin: 'c10', why: 'La mejora incluye acciones correctivas y mejora continua.' }
          ],
          lesson: 'La edición 2018 aclaró EnPIs, líneas base y la planificación de datos; no debe confundirse con una edición nueva. La enmienda 1:2024 agrega el análisis de pertinencia climática.'
        }
      ]
    },
    {
      id: '37001', code: 'ISO 37001', name: 'Isla Integridad', color: '#b84b65', kind: 'lighthouse', x: 500, y: 400,
      what: 'Sistema de gestión antisoborno: prevenir, detectar y responder a riesgos de soborno en las actividades y relaciones de la organización.',
      facts: ['Edición vigente: ISO 37001:2025, segunda edición; sustituyó a la edición 2016.', 'La revisión hace explícitos temas como cambio climático, cultura de cumplimiento y conflictos de interés, y adopta la estructura armonizada actual.', 'Es una norma de requisitos certificable; no sustituye las leyes aplicables.'],
      levels: [
        {
          type: 'sort', title: 'Prevenir, detectar y responder',
          brief: 'Un sistema antisoborno combina liderazgo, controles preventivos, canales de reporte e investigación.',
          goal: 'Clasifica cada medida según su función.',
          bins: [
            { id: 'prevent', label: 'Prevenir', hint: 'Evitar oportunidades de soborno' },
            { id: 'detect', label: 'Detectar', hint: 'Identificar señales y reportes' },
            { id: 'respond', label: 'Responder', hint: 'Investigar y corregir' }
          ],
          cards: [
            { t: 'Evaluar riesgos antes de contratar un intermediario', bin: 'prevent', why: 'La diligencia debida reduce riesgos antes de iniciar la relación.' },
            { t: 'Separar autorización de pagos y revisión contable', bin: 'prevent', why: 'Los controles financieros limitan pagos indebidos.' },
            { t: 'Permitir reportes confidenciales por varios canales', bin: 'detect', why: 'Los canales ayudan a identificar sospechas de soborno.' },
            { t: 'Revisar transacciones inusuales y conflictos declarados', bin: 'detect', why: 'El monitoreo permite identificar señales que requieren análisis.' },
            { t: 'Investigar de forma imparcial una denuncia recibida', bin: 'respond', why: 'La investigación determina hechos y respuesta apropiada.' },
            { t: 'Corregir controles que permitieron un pago indebido', bin: 'respond', why: 'La acción correctiva trata causas y evita recurrencias.' }
          ],
          lesson: 'Prevenir no basta: el sistema necesita detectar señales, responder a reportes y mejorar controles cuando algo falla.'
        },
        {
          type: 'audit', title: 'Alerta en Contratos del Caribe',
          progressKey: '37001-audit-20',
          lives: 5,
          brief: 'Contratos del Caribe trabaja con intermediarios y entidades públicas. Resuelve 20 casos de ISO 37001:2025; cada error te cuesta una vida.',
          goal: 'Encuentra la evidencia problemática y elige el requisito aplicable.',
          cases: [
            auditCase('Política antisoborno', 'La política prohíbe sobornos, pero no compromete a cumplir requisitos aplicables ni a mejorar el sistema.', '5.2', 'Política antisoborno', 'La política establece compromisos de cumplimiento, apoyo al sistema y expectativas de conducta.', ['La política está aprobada por la dirección.', 'El personal puede consultarla en la intranet.'], [{ c: '5.1', t: 'Liderazgo y compromiso', why: 'El hallazgo se refiere al contenido de la política.' }, { c: '7.3', t: 'Toma de conciencia', why: 'La disponibilidad no sustituye los compromisos que debe contener la política.' }]),
            auditCase('Riesgo de soborno', 'La evaluación de riesgos se hizo hace cinco años y no considera nuevos mercados ni intermediarios.', '4.5', 'Evaluación de riesgos de soborno', 'La evaluación considera contexto, cambios, relaciones y riesgos razonablemente previsibles.', ['Los riesgos tienen propietarios.', 'Las operaciones de alto riesgo reciben controles reforzados.'], [{ c: '6.1', t: 'Acciones para abordar riesgos', why: 'Antes de planificar acciones hay que evaluar riesgos actuales.' }, { c: '9.1', t: 'Seguimiento del sistema', why: 'La brecha es actualizar la evaluación de riesgos.' }]),
            auditCase('Intermediario comercial', 'Se firma con un agente local sin evaluar historial, reputación ni conexiones con funcionarios.', '8.2', 'Diligencia debida', 'La diligencia debida se aplica a transacciones, proyectos y relaciones que puedan presentar riesgo de soborno.', ['El contrato identifica servicios y comisión.', 'El proveedor está registrado en el sistema de compras.'], [{ c: '8.3', t: 'Controles financieros', why: 'El hallazgo ocurre antes de establecer la relación, en la evaluación del tercero.' }, { c: '8.5', t: 'Controles de organizaciones controladas y asociados', why: 'Primero debe hacerse diligencia debida sobre el asociado.' }]),
            auditCase('Comisión extraordinaria', 'Un intermediario solicita una comisión alta sin justificación y nadie activa revisión reforzada.', '8.2', 'Diligencia debida', 'Cambios y señales de riesgo en una relación activan evaluación y controles proporcionales.', ['Los pagos requieren factura y aprobación.', 'Las renovaciones contractuales se registran.'], [{ c: '8.3', t: 'Controles financieros', why: 'El caso es una señal de riesgo que debe desencadenar diligencia debida.' }, { c: '8.7', t: 'Regalos y hospitalidad', why: 'No se describe un regalo ni hospitalidad.' }]),
            auditCase('Regalo a funcionario', 'Un empleado ofrece un viaje costoso a un funcionario para acelerar la adjudicación de una licitación.', '8.7', 'Regalos, hospitalidad, donaciones y beneficios similares', 'Los beneficios se controlan para evitar que se usen para influir indebidamente.', ['Las atenciones de bajo valor se registran.', 'Los gastos de viaje se aprueban según política.'], [{ c: '8.3', t: 'Controles financieros', why: 'El beneficio ofrecido requiere aplicar controles sobre regalos y hospitalidad.' }, { c: '8.6', t: 'Compromisos antisoborno', why: 'La evidencia describe una oferta de beneficio indebido.' }]),
            auditCase('Donación política', 'Se realiza una donación a una fundación vinculada al decisor público sin evaluación ni aprobación especial.', '8.7', 'Donaciones y beneficios similares', 'Donaciones y patrocinios pueden usarse indebidamente y requieren controles adecuados.', ['Las donaciones se registran en contabilidad.', 'Los patrocinios se revisan por comunicaciones.'], [{ c: '8.3', t: 'Controles financieros', why: 'El riesgo específico es la donación potencialmente ligada a una decisión.' }, { c: '8.2', t: 'Diligencia debida', why: 'La diligencia es relevante, pero el control trata donaciones y patrocinios.' }]),
            auditCase('Conflicto de interés', 'El comprador asigna contrato a una empresa de un familiar y no declara el vínculo.', '8.4', 'Controles no financieros', 'Las decisiones no financieras requieren controles que gestionen conflictos y autorizaciones.', ['Las licitaciones comparan varias ofertas.', 'Las aprobaciones se registran en el sistema.'], [{ c: '8.3', t: 'Controles financieros', why: 'El riesgo surge en la decisión de compra y conflicto de interés.' }, { c: '7.2', t: 'Competencia', why: 'No es una brecha de habilidades.' }]),
            auditCase('Pago de urgencia', 'Una factura por “gestión urgente” se paga en efectivo sin soporte ni segunda aprobación.', '8.3', 'Controles financieros', 'Los controles financieros previenen pagos impropios y mantienen trazabilidad y autorización.', ['Las cuentas bancarias están conciliadas.', 'Los gastos ordinarios tienen comprobantes.'], [{ c: '8.4', t: 'Controles no financieros', why: 'La evidencia trata pago, autorización y registro contable.' }, { c: '8.7', t: 'Regalos y hospitalidad', why: 'No se describe un beneficio ofrecido como regalo.' }]),
            auditCase('Selección de proveedor', 'Se adjudica contrato a un único oferente sin justificación documentada ni revisión independiente.', '8.4', 'Controles no financieros', 'Los procesos de contratación necesitan controles para gestionar riesgos de soborno.', ['Los criterios de evaluación están definidos.', 'El contrato incluye alcance y obligaciones.'], [{ c: '8.3', t: 'Controles financieros', why: 'El hallazgo es la decisión de compra, no el registro del pago.' }, { c: '8.2', t: 'Diligencia debida', why: 'La evaluación del proveedor no sustituye controles del proceso de contratación.' }]),
            auditCase('Función de cumplimiento', 'La persona responsable de cumplimiento no puede acceder a la dirección ni tiene recursos para revisar alertas.', '5.3', 'Roles, responsabilidades y autoridad', 'La función antisoborno requiere autoridad, independencia y recursos proporcionales.', ['La dirección asigna responsables de procesos.', 'Los reportes de cumplimiento se conservan.'], [{ c: '7.1', t: 'Recursos', why: 'El hallazgo incluye autoridad y acceso organizacional de la función.' }, { c: '5.1', t: 'Liderazgo', why: 'La asignación y autoridad se describen en roles y responsabilidades.' }]),
            auditCase('Capacitación de ventas', 'El equipo que negocia con entidades públicas nunca recibe formación sobre soborno ni señales de alerta.', '7.2', 'Competencia', 'La organización asegura competencia mediante formación adecuada a funciones y riesgos.', ['La política está disponible en español.', 'Las metas de ventas están aprobadas.'], [{ c: '7.3', t: 'Toma de conciencia', why: 'El personal necesita formación adecuada a sus tareas de riesgo.' }, { c: '6.2', t: 'Objetivos antisoborno', why: 'El hallazgo se refiere a competencia del personal.' }]),
            auditCase('Canal de reporte', 'No existe un canal para reportar sospechas y la dirección no comunica cómo pedir asesoría.', '8.9', 'Planteamiento de inquietudes', 'Se facilitan canales para informar inquietudes de buena fe y solicitar orientación.', ['Los reportes recibidos se registran.', 'La organización prohíbe pagos de facilitación.'], [{ c: '7.4', t: 'Comunicación', why: 'El requisito específico es habilitar mecanismos para reportar inquietudes.' }, { c: '8.10', t: 'Investigación', why: 'No puede investigarse con eficacia si no hay forma de reportar.' }]),
            auditCase('Protección del denunciante', 'Un trabajador que reportó una solicitud de soborno recibe una sanción sin investigar el motivo.', '8.9', 'Planteamiento de inquietudes y protección', 'Los reportes de buena fe se reciben sin temor a represalias y se protegen según las reglas del sistema.', ['Los canales permiten reportes confidenciales.', 'El equipo de investigación tiene acceso restringido.'], [{ c: '8.10', t: 'Investigación', why: 'La represalia afecta el mecanismo de reporte y protección.' }, { c: '5.2', t: 'Política', why: 'La situación concreta es proteger a quien informa.' }]),
            auditCase('Investigación independiente', 'La denuncia sobre un directivo se asigna a una persona que depende directamente de ese directivo.', '8.10', 'Investigación y tratamiento del soborno', 'Las investigaciones se realizan de forma apropiada, imparcial y por personas competentes.', ['La denuncia se recibió por canal seguro.', 'Los documentos se preservan sin alteración.'], [{ c: '8.9', t: 'Planteamiento de inquietudes', why: 'La denuncia se recibió; falla la independencia de la investigación.' }, { c: '4.5', t: 'Evaluación de riesgos', why: 'El caso describe tratamiento de una denuncia concreta.' }]),
            auditCase('Compromiso de asociado', 'El agente se niega a comprometerse con la política antisoborno y aun así se renueva el contrato sin controles alternos.', '8.6', 'Compromisos antisoborno', 'Se buscan compromisos de asociados pertinentes y se establecen medidas adecuadas si no es posible obtenerlos.', ['El contrato define obligaciones y servicios.', 'El asociado entrega reportes de trabajo.'], [{ c: '8.5', t: 'Controles de asociados de negocio', why: 'El punto concreto es obtener o suplir un compromiso antisoborno.' }, { c: '8.2', t: 'Diligencia debida', why: 'La diligencia inicial no sustituye el compromiso esperado durante la relación.' }]),
            auditCase('Control de filial', 'Una filial controlada opera en un mercado de alto riesgo sin aplicar controles antisoborno del grupo.', '8.5', 'Implementación de controles por organizaciones controladas y asociados', 'La organización aplica medidas razonables y proporcionales a entidades bajo su control.', ['Las filiales presentan reportes financieros.', 'El grupo conoce las actividades de negocio de la filial.'], [{ c: '8.4', t: 'Controles no financieros', why: 'La brecha es la implementación de controles en una entidad controlada.' }, { c: '5.3', t: 'Responsabilidades', why: 'El control sobre la filial debe hacerse operativo.' }]),
            auditCase('Auditoría antisoborno', 'El auditor interno revisa pagos que él mismo autorizó y no se evalúa imparcialidad.', '9.2', 'Auditoría interna', 'El programa evalúa el sistema con objetividad y cobertura adecuada a riesgos.', ['Los auditores tienen formación documentada.', 'Los resultados se informan a la dirección.'], [{ c: '9.3', t: 'Revisión por la dirección', why: 'El hallazgo se refiere a independencia de auditoría.' }, { c: '8.3', t: 'Controles financieros', why: 'El control de pagos existe; se evalúa de forma parcial.' }]),
            auditCase('Revisión de dirección', 'La dirección no revisa incidentes, diligencia debida ni cambios en exposición a soborno antes de renovar objetivos.', '9.3', 'Revisión por la dirección', 'La dirección revisa el sistema considerando desempeño, incidentes, cambios y eficacia.', ['El programa de auditoría está aprobado.', 'Los objetivos tienen responsables asignados.'], [{ c: '9.1', t: 'Seguimiento y medición', why: 'El hallazgo es que la dirección no revisa la información disponible.' }, { c: '5.1', t: 'Liderazgo', why: 'El requisito específico es la revisión periódica del sistema.' }]),
            auditCase('Cambio de mercado', 'La organización entra a un nuevo país sin analizar cambios del contexto ni exposición a riesgos de soborno.', '4.1', 'Contexto de la organización', 'El sistema considera cambios externos e internos que pueden afectar su propósito y resultados.', ['Los asociados comerciales están registrados.', 'El alcance del sistema está documentado.'], [{ c: '4.5', t: 'Evaluación de riesgos de soborno', why: 'El análisis del contexto debe actualizarse cuando cambia el entorno.' }, { c: '6.1', t: 'Acciones sobre riesgos', why: 'Primero se comprende el cambio de contexto y luego se planifican acciones.' }]),
            auditCase('Acción correctiva', 'Tras confirmar un pago indebido se despide al empleado, pero no se revisan fallas de controles ni riesgos similares.', '10.1', 'No conformidad y acción correctiva', 'Se corrigen causas y se evalúa si existen no conformidades similares en otras áreas.', ['El incidente se investiga.', 'La dirección recibe los resultados.'], [{ c: '8.10', t: 'Investigación', why: 'La investigación ocurrió; falta corregir el sistema para evitar repetición.' }, { c: '10.2', t: 'Mejora continua', why: 'El caso es una no conformidad concreta que requiere acción correctiva.' }])
          ],
          lesson: 'ISO 37001:2025 es la edición vigente. El sistema combina evaluación de riesgos, diligencia debida, controles, canales de reporte e investigación; el juego es una paráfrasis educativa, no asesoría legal.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO 37001:2025',
          brief: 'La segunda edición actualiza el sistema antisoborno y hace más explícitos riesgos, responsabilidades y controles en las relaciones de negocio.',
          goal: 'Ubica cada práctica en el capítulo correspondiente.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Entorno y alcance', tooltip: 'Capítulo 4: ¿Qué contexto, partes interesadas y relaciones definen el sistema antisoborno?' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Política y cumplimiento', tooltip: 'Capítulo 5: ¿Quién lidera la cultura antisoborno y asigna autoridad a la función de cumplimiento?' },
            { id: 'c6', label: '6 · Planificación', hint: 'Riesgos y objetivos', tooltip: 'Capítulo 6: ¿Qué riesgos de soborno existen y qué objetivos y controles se planifican?' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Competencia y comunicación', tooltip: 'Capítulo 7: ¿Qué formación, comunicación y recursos apoyan el sistema antisoborno?' },
            { id: 'c8', label: '8 · Operación', hint: 'Diligencia y controles', tooltip: 'Capítulo 8: ¿Cómo se realizan diligencia, controles financieros, reportes e investigaciones?' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Seguimiento y auditoría', tooltip: 'Capítulo 9: ¿Cómo se mide la eficacia y se audita y revisa el sistema antisoborno?' },
            { id: 'c10', label: '10 · Mejora', hint: 'Corrección y mejora', tooltip: 'Capítulo 10: ¿Cómo se corrigen incidentes de soborno y mejora continuamente el sistema?' }
          ],
          cards: [
            { t: 'Revisar cómo cambios de mercado modifican exposición a soborno', bin: 'c4', why: 'El contexto y las partes interesadas orientan el sistema.' },
            { t: 'Precisar qué requisitos de partes interesadas se abordarán', bin: 'c4', why: 'La organización determina necesidades pertinentes.' },
            { t: 'Reforzar el compromiso visible de la alta dirección con una cultura antisoborno', bin: 'c5', why: 'El liderazgo sostiene la política y cultura de cumplimiento.' },
            { t: 'Dar autoridad y acceso a la función de cumplimiento antisoborno', bin: 'c5', why: 'Las responsabilidades y autoridad deben permitir que la función actúe.' },
            { t: 'Actualizar evaluación de riesgos cuando cambian actividades y relaciones', bin: 'c6', why: 'La planificación se apoya en una evaluación actual de riesgos.' },
            { t: 'Planificar objetivos y acciones proporcionales a riesgos de soborno', bin: 'c6', why: 'Los objetivos requieren responsables y medidas para lograrlos.' },
            { t: 'Incorporar explícitamente si el cambio climático es pertinente para el contexto', bin: 'c4', why: 'La edición 2025 incluye el tema climático en la estructura armonizada.' },
            { t: 'Formar a personas expuestas a riesgos según sus funciones', bin: 'c7', why: 'La competencia se ajusta al perfil de riesgo de cada rol.' },
            { t: 'Facilitar orientación y canales para plantear inquietudes', bin: 'c7', why: 'La comunicación y la toma de conciencia apoyan el cumplimiento.' },
            { t: 'Aplicar diligencia debida a asociados y transacciones de riesgo', bin: 'c8', why: 'La diligencia debida permite decidir controles antes y durante relaciones.' },
            { t: 'Fortalecer controles financieros y no financieros de procesos expuestos', bin: 'c8', why: 'Los controles abarcan pagos, compras, autorizaciones y decisiones.' },
            { t: 'Controlar regalos, hospitalidad, donaciones y conflictos de interés', bin: 'c8', why: 'Los beneficios y conflictos se gestionan para reducir oportunidades de soborno.' },
            { t: 'Identificar y gestionar conflictos de interés de forma explícita', bin: 'c8', why: 'La edición 2025 trata los conflictos de interés de forma más explícita.' },
            { t: 'Investigar reportes de forma imparcial y proteger a quienes informan', bin: 'c8', why: 'La respuesta operativa incluye reportes e investigación.' },
            { t: 'Evaluar si los controles y objetivos antisoborno son eficaces', bin: 'c9', why: 'El seguimiento utiliza información del sistema para medir resultados.' },
            { t: 'Revisar el programa mediante auditoría y revisión de la dirección', bin: 'c9', why: 'La evaluación independiente y directiva determina eficacia.' },
            { t: 'Corregir causas de soborno confirmado y mejorar controles del sistema', bin: 'c10', why: 'La edición mantiene acción correctiva y mejora continua.' }
          ],
          lesson: 'ISO 37001:2025 es la segunda edición y reemplaza la edición 2016. Estas tarjetas sintetizan áreas de revisión; confirma requisitos y transición con la edición oficial y tu organismo certificador.'
        }
      ]
    },
    {
      id: 'lab', code: 'Laboratorio', name: 'Nube de Práctica', color: '#167d9a', kind: 'fishbone', x: 500, y: 160,
      what: 'Construye un diagrama de Ishikawa propio y practica cómo organizar hipótesis antes de contrastarlas con evidencia.',
      facts: ['Describe primero el efecto que observas.', 'Usa las ramas como guía, no como una lista obligatoria.', 'Un diagrama ordena hipótesis; no demuestra por sí solo la causa raíz ni el cumplimiento de una norma.'],
      levels: [
        {
          type: 'fishbone', title: 'Diseña tu Ishikawa',
          brief: 'Crea un borrador de causa y efecto con un problema propio o de ejemplo.',
          goal: 'Describe el efecto y agrega causas posibles en las ramas que apliquen.',
          branches: [
            { id: 'people', label: 'Personas', hint: 'Competencia, comunicación y roles' },
            { id: 'machine', label: 'Equipos', hint: 'Máquinas, herramientas e infraestructura' },
            { id: 'method', label: 'Métodos', hint: 'Procesos, instrucciones y controles' },
            { id: 'material', label: 'Materiales', hint: 'Insumos, componentes y proveedores' },
            { id: 'measurement', label: 'Medición', hint: 'Datos, indicadores y seguimiento' },
            { id: 'environment', label: 'Entorno', hint: 'Condiciones internas y externas' }
          ],
          lesson: 'Ishikawa organiza hipótesis de causa y efecto; no prueba que una causa sea verdadera ni determina por sí solo conformidad con ISO. Contrasta las causas prioritarias con datos, observación y requisitos aplicables. Las 6M son una guía y no todas las ramas deben usarse.'
        }
      ]
    },
    {
      id: 'tools', code: 'Herramientas', name: 'Taller de Calidad', color: '#d56835', kind: 'toolbox', x: 840, y: 160,
      what: 'Un espacio para practicar herramientas que ayudan a comprender procesos, investigar causas y priorizar mejoras.',
      facts: ['Las herramientas apoyan el análisis; no sustituyen los requisitos de una norma ni la evidencia.', 'Empieza por describir el proceso, luego explora causas y prioriza acciones.', 'Adapta cada herramienta al contexto: no todo problema necesita la misma técnica.'],
      levels: [
        {
          type: 'sort', title: 'Construye un diagrama de tortuga',
          layout: 'turtle',
          focus: 'Preparación y despacho de pedidos',
          brief: 'Un diagrama de tortuga muestra qué entra y sale de un proceso, quién lo hace, cómo, con qué recursos y cómo se mide.',
          goal: 'Coloca cada elemento en la parte correcta del proceso.',
          bins: [
            { id: 'people', label: '¿Con quién?', hint: 'Personas y competencias' },
            { id: 'method', label: '¿Cómo?', hint: 'Métodos e instrucciones' },
            { id: 'measure', label: '¿Cómo se mide?', hint: 'Indicadores y seguimiento' },
            { id: 'inputs', label: '¿Qué entra?', hint: 'Información y materiales' },
            { id: 'outputs', label: '¿Qué sale?', hint: 'Resultados del proceso' },
            { id: 'resources', label: '¿Con qué?', hint: 'Equipos e infraestructura' }
          ],
          cards: [
            { t: 'Pedido aprobado con dirección y fecha de entrega', bin: 'inputs', why: 'Es información de entrada que activa el proceso.' },
            { t: 'Material de empaque identificado y disponible', bin: 'inputs', why: 'Los materiales necesarios ingresan al proceso.' },
            { t: 'Pedido completo y entregado al cliente', bin: 'outputs', why: 'Es el resultado esperado del proceso.' },
            { t: 'Registro de despacho con lote y transportista', bin: 'outputs', why: 'El registro es una salida que deja trazabilidad.' },
            { t: 'Auxiliar de bodega capacitado para preparar pedidos', bin: 'people', why: 'Describe quién realiza el trabajo y la competencia necesaria.' },
            { t: 'Coordinador que verifica pedidos antes del despacho', bin: 'people', why: 'Es una persona que participa en el proceso.' },
            { t: 'Instrucción para alistar, revisar y cerrar cada pedido', bin: 'method', why: 'Explica cómo se ejecuta el proceso.' },
            { t: 'Método para gestionar pedidos incompletos', bin: 'method', why: 'Define cómo actuar ante una condición del proceso.' },
            { t: 'Sistema de inventario y lector de códigos', bin: 'resources', why: 'Son herramientas necesarias para realizar el trabajo.' },
            { t: 'Estanterías y equipos de manipulación', bin: 'resources', why: 'Son infraestructura y equipos que apoyan el proceso.' },
            { t: 'Porcentaje de pedidos despachados a tiempo', bin: 'measure', why: 'Es un indicador para evaluar el desempeño.' },
            { t: 'Tasa de pedidos completos y sin errores', bin: 'measure', why: 'Permite medir si el proceso entrega el resultado previsto.' }
          ],
          lesson: 'La tortuga ayuda a describir el proceso de punta a punta. Sus preguntas pueden variar según el método usado; lo importante es relacionar entradas, salidas, personas, recursos, método y medición.'
        },
        {
          type: 'order', title: 'Investiga con los 5 porqués',
          brief: 'Un lote de pedidos salió tarde. Ordena la cadena desde el problema observado hasta una causa del sistema que pueda comprobarse.',
          goal: 'Sigue cada respuesta para llegar desde el efecto hacia una causa raíz posible.',
          items: [
            { t: '¿Por qué salió tarde el pedido? La revisión final retuvo el lote.', why: 'Comienza con el efecto visible y concreto.' },
            { t: '¿Por qué lo retuvo la revisión? Faltaba la etiqueta aprobada.', why: 'La falta de etiqueta explica la retención inmediata.' },
            { t: '¿Por qué faltaba la etiqueta? La aprobación del arte llegó después del cierre de producción.', why: 'La aprobación tardía explica por qué no estaba disponible.' },
            { t: '¿Por qué llegó tarde la aprobación? La solicitud se envió después del plazo y nadie hizo seguimiento.', why: 'La aprobación tardía se relaciona con una solicitud fuera de tiempo y sin seguimiento.' },
            { t: '¿Por qué nadie hizo seguimiento? El proceso no definía una persona responsable ni alertas para solicitudes pendientes.', why: 'La causa apunta a una brecha del proceso, no a culpar a una persona.' }
          ],
          lesson: 'Los 5 porqués son una guía, no una regla de que siempre existan exactamente cinco causas. Verifica cada respuesta con evidencia, considera causas múltiples y evita detenerte en culpar a alguien.'
        },
        {
          type: 'sort', title: 'Arma una espina de pescado',
          layout: 'fishbone',
          focusTitle: 'Efecto que analizamos',
          focus: 'Los sellos de los envases presentan fugas en la inspección final.',
          brief: 'El diagrama de Ishikawa organiza causas posibles por familias para investigar un efecto.',
          goal: 'Clasifica cada causa posible en la rama adecuada de las 6M.',
          bins: [
            { id: 'people', label: 'Personas', hint: 'Habilidades y comunicación' },
            { id: 'machine', label: 'Máquina', hint: 'Equipos y herramientas' },
            { id: 'method', label: 'Método', hint: 'Instrucciones y proceso' },
            { id: 'material', label: 'Materiales', hint: 'Insumos y componentes' },
            { id: 'measurement', label: 'Medición', hint: 'Datos y verificación' },
            { id: 'environment', label: 'Entorno', hint: 'Condiciones del lugar' }
          ],
          cards: [
            { t: 'Operadores nuevos ajustan la selladora sin práctica evaluada', bin: 'people', why: 'Es una posible causa relacionada con competencia.' },
            { t: 'El cambio de turno no comunica el último ajuste aplicado', bin: 'people', why: 'La comunicación entre personas podría afectar la continuidad del ajuste.' },
            { t: 'La mordaza de sellado está desgastada y presiona de forma irregular', bin: 'machine', why: 'Es una condición del equipo.' },
            { t: 'El sensor de temperatura presenta desviaciones intermitentes', bin: 'machine', why: 'El instrumento instalado puede estar fallando.' },
            { t: 'La instrucción no define parámetros para cada calibre de película', bin: 'method', why: 'La causa posible está en el método documentado.' },
            { t: 'Después de un cambio de formato no se exige aprobar la primera pieza', bin: 'method', why: 'El procedimiento puede no detectar el problema a tiempo.' },
            { t: 'Los rollos de película llegan con variación de espesor', bin: 'material', why: 'La variación puede originarse en el material de entrada.' },
            { t: 'Se mezclan lotes de película con propiedades de sellado distintas', bin: 'material', why: 'Es una posible diferencia entre materiales.' },
            { t: 'El manómetro no tiene verificación vigente', bin: 'measurement', why: 'La confiabilidad del dato de presión no está asegurada.' },
            { t: 'La prueba de fugas se realiza solo una vez por turno', bin: 'measurement', why: 'La frecuencia de medición podría no detectar variaciones.' },
            { t: 'La vibración de una línea cercana afecta la presión de sellado', bin: 'environment', why: 'Es una condición física del entorno de trabajo.' },
            { t: 'Corrientes de aire enfrían el área durante el sellado', bin: 'environment', why: 'Las condiciones ambientales podrían influir en el resultado.' }
          ],
          lesson: 'La espina de pescado organiza hipótesis de causa y efecto; no demuestra que una causa sea verdadera. Contrasta las causas más probables con observaciones, datos y pruebas antes de decidir acciones.'
        },
        {
          type: 'sort', title: 'Prioriza con Pareto',
          layout: 'pareto',
          total: 100,
          focusTitle: 'Defectos detectados en 100 lotes',
          focus: 'Cada barra representa cuántas veces apareció un tipo de defecto.',
          brief: 'Pareto ayuda a enfocar el análisis en las categorías que más contribuyen al problema.',
          goal: 'Separa las causas que, acumuladas, representan aproximadamente el 80% de los defectos.',
          bins: [
            { id: 'priority', label: 'Priorizar primero', hint: 'Las causas acumuladas que concentran la mayoría de defectos' },
            { id: 'rest', label: 'Resto de causas', hint: 'Mantener bajo seguimiento' }
          ],
          cards: [
            { t: 'Etiqueta ilegible · 45', value: 45, bin: 'priority', why: 'Es una de las causas más frecuentes y pertenece al grupo prioritario.' },
            { t: 'Fuga en el sello · 25', value: 25, bin: 'priority', why: 'Junto con las dos primeras categorías, el grupo prioritario suma 85 de 100 defectos.' },
            { t: 'Peso fuera de especificación · 15', value: 15, bin: 'priority', why: 'Las tres categorías más frecuentes acumulan el 85% de los defectos.' },
            { t: 'Envase rayado · 8', value: 8, bin: 'rest', why: 'Aporta menos al total observado; se mantiene en seguimiento.' },
            { t: 'Referencia incorrecta · 5', value: 5, bin: 'rest', why: 'Es menos frecuente en estos datos, aunque se evalúa su impacto.' },
            { t: 'Otros defectos · 2', value: 2, bin: 'rest', why: 'El grupo restante aporta el 15%; baja frecuencia no significa riesgo nulo.' }
          ],
          lesson: 'Con estos datos, etiqueta ilegible, fuga y peso fuera de especificación suman 85 de 100 casos. Pareto orienta dónde empezar; no reemplaza el análisis de gravedad ni justifica ignorar defectos poco frecuentes.'
        },
        {
          type: 'sort', title: 'Completa un plan 5W2H',
          brief: 'Una acción correctiva necesita claridad para ejecutarse y verificarse. 5W2H transforma una idea general en un plan concreto.',
          goal: 'Relaciona cada parte del plan con su pregunta.',
          bins: [
            { id: 'what', label: 'Qué', hint: '¿Qué se hará?' },
            { id: 'why', label: 'Por qué', hint: '¿Por qué se hará?' },
            { id: 'who', label: 'Quién', hint: '¿Quién responde?' },
            { id: 'when', label: 'Cuándo', hint: '¿Para cuándo?' },
            { id: 'where', label: 'Dónde', hint: '¿Dónde aplica?' },
            { id: 'how', label: 'Cómo', hint: '¿Cómo se hará?' },
            { id: 'howmuch', label: 'Cuánto', hint: '¿Qué recursos requiere?' }
          ],
          cards: [
            { t: 'Calibrar y validar las mordazas de sellado', bin: 'what', why: 'Describe la acción concreta: qué se hará.' },
            { t: 'Evitar que vuelvan a escaparse envases con fugas', bin: 'why', why: 'Explica el propósito de la acción.' },
            { t: 'Líder de mantenimiento, con verificación de Calidad', bin: 'who', why: 'Identifica quién responde por ejecutar y verificar.' },
            { t: 'Antes del siguiente turno de producción', bin: 'when', why: 'Define cuándo debe completarse la acción.' },
            { t: 'Línea 2, puesto de termosellado', bin: 'where', why: 'Delimita dónde se aplica la acción.' },
            { t: 'Usar patrón de prueba, registrar el ajuste y liberar la primera pieza', bin: 'how', why: 'Explica el método y cómo se comprobará la ejecución.' },
            { t: 'Dos horas de técnico y un sensor de repuesto', bin: 'howmuch', why: 'Indica recursos y costo estimado para realizarla.' }
          ],
          lesson: '5W2H pregunta qué, por qué, quién, cuándo, dónde, cómo y cuánto. Un plan completo facilita la ejecución, pero aún debes comprobar si la acción eliminó la causa y fue eficaz.'
        }
      ]
    }
  ]
};
