// Contenido del juego. Para añadir una norma nueva: agrega un objeto a `islands`.
// Tipos de nivel: 'sort' (clasificar en cajas), 'order' (ordenar pasos), 'audit' (encontrar la no conformidad y citar el requisito).
// Los textos son paráfrasis educativas, no reproducen el texto oficial de las normas.
window.WORLD = {
  islands: [
    {
      id: 'base', code: 'Annex SL', name: 'Puerto Estructura', color: '#ff6b4a', kind: 'lighthouse', x: 170, y: 470,
      what: 'Casi todas las normas de sistemas de gestión (9001, 14001, 27001, 45001, 22301, 50001…) comparten el mismo esqueleto de capítulos. Si aprendes uno, ya conoces la mitad de todas.',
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
          lesson: '4 Contexto, 5 Liderazgo, 6 Planificación, 7 Apoyo, 8 Operación, 9 Evaluación, 10 Mejora. Esta secuencia es la misma en ISO 9001, 14001, 27001, 45001 y muchas más: lo que cambia es el tema (calidad, ambiente, seguridad…).'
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
            { t: 'ISO 19011 Auditoría', bin: 'guia', why: 'ISO 19011 son directrices para auditar; nadie se “certifica” en ella.' },
            { t: 'ISO 31000 Gestión del riesgo', bin: 'guia', why: 'ISO 31000 da principios y directrices; no es certificable.' },
            { t: 'ISO 27002 Controles de seguridad', bin: 'guia', why: 'ISO/IEC 27002 explica cómo implementar controles; la certificable es la 27001.' },
            { t: 'ISO 26000 Responsabilidad social', bin: 'guia', why: 'ISO 26000 declara expresamente que no es para certificación.' }
          ],
          lesson: 'Normas de requisitos (9001, 14001, 27001, 45001, 22301…) se certifican. Normas guía (19011, 31000, 27002, 26000…) ayudan a implementarlas. Truco: si dice “debe”, es requisito.'
        }
      ]
    },
    {
      id: '9001', code: 'ISO 9001:2026', name: 'Isla Calidad', color: '#7b5cff', kind: 'factory', x: 400, y: 330,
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
          brief: 'Eres auditor interno. En cada caso, encuentra la evidencia que incumple ISO 9001 y luego indica qué requisito incumple.',
          goal: 'Toca la evidencia problemática y elige el requisito.',
          cases: [
            {
              place: 'Laboratorio de control de calidad',
              evidence: [
                { t: 'El operador del turno B tiene registro de formación firmado y vigente.', why: 'La competencia está evidenciada: es conforme.' },
                { t: 'El calibrador V-07 tiene la etiqueta de calibración vencida hace 4 meses y se usa para liberar lotes.', nc: true },
                { t: 'Los objetivos de calidad están publicados con indicador, meta y responsable.', why: 'Objetivos medibles y comunicados: conforme.' }
              ],
              options: [
                { c: '7.1.5', t: 'Recursos de seguimiento y medición', ok: true, why: 'Los equipos usados para verificar producto deben estar calibrados o verificados y protegidos de ajustes que invaliden el resultado.' },
                { c: '7.2', t: 'Competencia', why: 'El problema no es la persona: es el instrumento.' },
                { c: '8.4', t: 'Control de procesos externos', why: 'No hay ningún proveedor involucrado en esta evidencia.' },
                { c: '10.1', t: 'Mejora continua', why: 'La mejora continua no es el requisito concreto que se incumple aquí.' }
              ]
            },
            {
              place: 'Atención al cliente',
              evidence: [
                { t: 'Se mide la satisfacción del cliente con una encuesta semestral y se analizan resultados.', why: 'Seguimiento de satisfacción documentado: conforme.' },
                { t: 'Una queja por cajas deformadas se resolvió reponiendo el producto, pero nadie analizó la causa y el problema se repitió dos veces.', nc: true },
                { t: 'Las quejas se registran en un sistema con fecha y responsable.', why: 'Registro trazable: conforme.' }
              ],
              options: [
                { c: '8.7', t: 'Control de salidas no conformes', why: 'Trampa: el producto sí se trató (se repuso). Lo que faltó fue ir a la causa.' },
                { c: '10.2', t: 'No conformidad y acción correctiva', ok: true, why: 'Ante una no conformidad hay que determinar sus causas y actuar para que no vuelva a ocurrir. Reponer el producto es corrección, no acción correctiva.' },
                { c: '9.1.2', t: 'Satisfacción del cliente', why: 'La satisfacción sí se mide; el hallazgo es otro.' }
              ]
            },
            {
              place: 'Compras',
              evidence: [
                { t: 'Un proveedor nuevo de resina entrega desde hace 3 meses sin ninguna evaluación ni criterio de selección.', nc: true },
                { t: 'Las órdenes de compra especifican grado de la resina y certificado de análisis.', why: 'Información clara al proveedor: conforme.' },
                { t: 'Existe una lista de proveedores aprobados revisada este año.', why: 'Conforme, aunque el proveedor nuevo no pasó por ella.' }
              ],
              options: [
                { c: '7.5', t: 'Información documentada', why: 'No es un problema de documentos sino de controlar al proveedor.' },
                { c: '8.4', t: 'Control de procesos, productos y servicios externos', ok: true, why: 'La organización debe definir y aplicar criterios para evaluar, seleccionar y hacer seguimiento a sus proveedores externos.' },
                { c: '6.2', t: 'Objetivos de calidad', why: 'Los objetivos no tienen relación con este hallazgo.' }
              ]
            }
          ],
          lesson: 'Un buen hallazgo tiene tres partes: la evidencia (lo que viste), el requisito (qué cláusula) y por qué no se cumple. Y recuerda: corrección = apagar el fuego; acción correctiva = que no vuelva a encenderse.'
        },
        {
          type: 'sort', title: 'Cambios clave de ISO 9001:2026',
          brief: 'La sexta edición mantiene la estructura de capítulos, pero refuerza temas como cultura de calidad, riesgos y gestión del cambio. Identifica dónde se ubica cada novedad.',
          goal: 'Clasifica cada cambio en el capítulo correspondiente. Las tarjetas no muestran el número para que puedas poner a prueba lo aprendido.',
          bins: [
            { id: 'c4', label: '4 · Contexto', hint: 'Entorno y partes interesadas' },
            { id: 'c5', label: '5 · Liderazgo', hint: 'Dirección y política' },
            { id: 'c6', label: '6 · Planificación', hint: 'Riesgos y cambios' },
            { id: 'c7', label: '7 · Apoyo', hint: 'Personas y conocimiento' },
            { id: 'c8', label: '8 · Operación', hint: 'Clientes y producción' },
            { id: 'c9', label: '9 · Evaluación', hint: 'Seguimiento y auditorías' },
            { id: 'c10', label: '10 · Mejora', hint: 'Mejora continua' }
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
      id: '27001', code: 'ISO 27001', name: 'Fortaleza Segura', color: '#2c3a55', kind: 'castle', x: 650, y: 200,
      what: 'Sistema de gestión de seguridad de la información (SGSI): proteger confidencialidad, integridad y disponibilidad gestionando riesgos.',
      facts: ['Versión vigente: ISO/IEC 27001:2022.', 'El Anexo A tiene 93 controles en 4 temas.', 'La Declaración de Aplicabilidad justifica qué controles aplican y cuáles no.'],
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
          brief: 'DataNube es una empresa de software que quiere certificarse. Encuentra los hallazgos.',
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
            }
          ],
          lesson: 'En 27001 se auditan tanto las cláusulas 4–10 (el sistema) como los controles del Anexo A. Los hallazgos más comunes: accesos no retirados, copias sin probar y una Declaración de Aplicabilidad mal justificada.'
        }
      ]
    },
    {
      id: '14001', code: 'ISO 14001', name: 'Bosque Verde', color: '#2e9e5b', kind: 'turbine', x: 820, y: 430,
      what: 'Sistema de gestión ambiental: controlar cómo tus actividades afectan al ambiente y cumplir las obligaciones legales.',
      facts: ['Versión vigente: ISO 14001:2015.', 'Pide perspectiva de ciclo de vida.', 'Las “obligaciones de cumplimiento” incluyen leyes y compromisos voluntarios.'],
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
          brief: 'Una planta de pinturas tiene certificación ISO 14001. Revisa la evidencia.',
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
            }
          ],
          lesson: 'Identificar las leyes (6.1.3) no es lo mismo que evaluar si las cumples (9.1.2). Y las emergencias ambientales (8.2) se planifican y se prueban con simulacros.'
        }
      ]
    },
    {
      id: '45001', code: 'ISO 45001', name: 'Torre Segura', color: '#f2a900', kind: 'helmet', x: 560, y: 520,
      what: 'Sistema de gestión de seguridad y salud en el trabajo: prevenir lesiones y deterioro de la salud y dar lugares de trabajo seguros.',
      facts: ['Versión vigente: ISO 45001:2018, reemplazó a OHSAS 18001.', 'Exige consulta y participación de los trabajadores.', 'Usa una jerarquía de controles para reducir riesgos.'],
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
          brief: 'Revisa cómo se gestionan los cambios en la planta.',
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
            }
          ],
          lesson: 'La gran diferencia de 45001 frente a otras normas: los trabajadores no son solo “recursos”, deben ser consultados y participar (5.4).'
        }
      ]
    },
    {
      id: '19011', code: 'ISO 19011', name: 'Faro del Auditor', color: '#e2457a', kind: 'lens', x: 300, y: 150,
      what: 'Directrices para auditar cualquier sistema de gestión. Es la “norma de cómo auditar las otras normas”.',
      facts: ['Versión vigente: ISO 19011:2018.', 'No es certificable: es una guía.', 'Aplica a auditorías internas y a proveedores.'],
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
          lesson: 'No conformidad = incumple un requisito y debes poder citarlo. Si no puedes citar el requisito, probablemente es una oportunidad de mejora.'
        }
      ]
    },
    { id: 'soon1', code: 'ISO 22301', name: 'Continuidad', soon: true, x: 880, y: 140 },
    { id: 'soon2', code: 'ISO 42001', name: 'Inteligencia artificial', soon: true, x: 120, y: 260 },
    { id: 'soon3', code: 'ISO 50001', name: 'Energía', soon: true, x: 860, y: 590 },
    { id: 'soon4', code: 'ISO 37001', name: 'Antisoborno', soon: true, x: 330, y: 590 }
  ]
};
