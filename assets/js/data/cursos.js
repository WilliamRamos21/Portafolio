window.PERFIL_ESTUDIANTE = {
  nombre: 'William Ramos Noa',
  institucion: 'IESTP Antenor Orrego Espinoza',
  carrera: 'Computación e Informática (APSTI)',
  ciclo: 'IV Ciclo · 2026-II',
  ubicacion: 'Lima, Perú',
  idiomas: 'Español (Nativo), Inglés (En curso)',
  correo: 'william.ramos.apsti@iestpantenororrego.edu.pe',
  telefono: '+51 988 504 926',
  foto: 'assets/img/william_foto.jpg'
};

window.CURSOS_DATA = [
  {
    id: 'sistemas-distribuidos',
    codigo: 'ISD-01 · Sistemas',
    categoria: 'datos',
    area: 'Arquitectura y Conectividad',
    docente: 'Mg./Ing. Aldo Farfán',
    docenteFoto: 'assets/img/docente_aldo_farfan.jpg',
    icono: 'hub',
    titulo: 'Implementación de sistemas distribuidos',
    enlaceProyecto: 'https://william5nn.infinityfreeapp.com/criollo1/',
    queSeVe: 'Arquitectura cliente-servidor, servicios web y APIs REST, comunicación entre nodos, concurrencia y tolerancia a fallos.',
    proyectos: 'Diseño de arquitectura distribuida, consumo de APIs y pruebas de comunicación entre procesos.',
    evidencias: [
      'Diseño de arquitectura cliente-servidor e intercambio de mensajes.',
      'Gestión de concurrencia y tolerancia a fallos en nodos conectados.',
      'Documentación de despliegue y pruebas de conectividad.'
    ],
    diagramaSvg: `
      <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
        <div class="font-mono text-label-sm text-light-secondary dark:text-dark-secondary mb-2">Esquema: Arquitectura Cliente-Servidor Distribuida</div>
        <svg viewBox="0 0 520 130" class="w-full h-auto" role="img" aria-label="Diagrama cliente servidor y nodos distribuidos">
          <rect x="10" y="35" width="110" height="60" rx="8" fill="#943519" fill-opacity="0.12" stroke="#943519" stroke-width="1.5"/>
          <text x="65" y="62" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Cliente Web</text>
          <text x="65" y="79" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">HTTP / JSON</text>
          <line x1="120" y1="65" x2="195" y2="65" stroke="#2C685B" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="195" y="30" width="130" height="70" rx="8" fill="#2C685B" fill-opacity="0.14" stroke="#2C685B" stroke-width="1.5"/>
          <text x="260" y="60" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">API Gateway</text>
          <text x="260" y="78" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Balanceo &amp; REST</text>
          <line x1="325" y1="50" x2="395" y2="30" stroke="#943519" stroke-width="1.5"/>
          <line x1="325" y1="80" x2="395" y2="100" stroke="#943519" stroke-width="1.5"/>
          <rect x="395" y="10" width="115" height="42" rx="6" fill="#C87D14" fill-opacity="0.14" stroke="#C87D14" stroke-width="1.5"/>
          <text x="452" y="35" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Nodo Servicio A</text>
          <rect x="395" y="78" width="115" height="42" rx="6" fill="#C87D14" fill-opacity="0.14" stroke="#C87D14" stroke-width="1.5"/>
          <text x="452" y="103" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Nodo BD / Réplica</text>
        </svg>
      </div>
    `,
    reflexion: 'El desarrollo de esta asignatura me permitió comprender cómo funcionan las aplicaciones modernas a gran escala mediante la interconexión de nodos y servicios.'
  },
  {
    id: 'fundamentos-ingenieria',
    codigo: 'FIS-02 · Ingeniería',
    categoria: 'ingenieria',
    area: 'Análisis, Diseño y Calidad',
    docente: 'Mg./Ing. Aldo Farfán',
    docenteFoto: 'assets/img/docente_aldo_farfan.jpg',
    icono: 'architecture',
    titulo: 'Fundamentos de ingeniería de software',
    enlaceProyecto: 'https://william5nn.infinityfreeapp.com/',
    queSeVe: 'Ingeniería de requerimientos, modelado UML, diseño arquitectónico, pruebas y aseguramiento de la calidad.',
    proyectos: 'Especificación de requerimientos (SRS), diagramas de casos de uso y matriz de casos de prueba.',
    evidencias: [
      'Documento de especificación de requerimientos funcionales y no funcionales (SRS).',
      'Diagramas UML (casos de uso, clases y secuencia).',
      'Plan de pruebas unitarias e integración para asegurar calidad.'
    ],
    diagramaSvg: `
      <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
        <div class="font-mono text-label-sm text-light-secondary dark:text-dark-secondary mb-2">Flujo de Construcción de Software (SRS → Calidad)</div>
        <svg viewBox="0 0 520 95" class="w-full h-auto" role="img" aria-label="Flujo de ingeniería de software">
          <rect x="8" y="22" width="112" height="50" rx="8" fill="#943519" fill-opacity="0.12" stroke="#943519" stroke-width="1.5"/>
          <text x="64" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">1. Requerimientos</text>
          <text x="64" y="61" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Documento SRS</text>
          <line x1="120" y1="47" x2="140" y2="47" stroke="#2C685B" stroke-width="2"/>
          <rect x="140" y="22" width="112" height="50" rx="8" fill="#2C685B" fill-opacity="0.12" stroke="#2C685B" stroke-width="1.5"/>
          <text x="196" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">2. Modelado UML</text>
          <text x="196" y="61" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Casos y Clases</text>
          <line x1="252" y1="47" x2="272" y2="47" stroke="#2C685B" stroke-width="2"/>
          <rect x="272" y="22" width="112" height="50" rx="8" fill="#C87D14" fill-opacity="0.14" stroke="#C87D14" stroke-width="1.5"/>
          <text x="328" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">3. Arquitectura</text>
          <text x="328" y="61" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Diseño Modular</text>
          <line x1="384" y1="47" x2="404" y2="47" stroke="#2C685B" stroke-width="2"/>
          <rect x="404" y="22" width="108" height="50" rx="8" fill="#2C685B" fill-opacity="0.16" stroke="#2C685B" stroke-width="1.5"/>
          <text x="458" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">4. Pruebas QA</text>
          <text x="458" y="61" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Validación</text>
        </svg>
      </div>
    `,
    reflexion: 'Esta experiencia curricular consolidó mi visión sobre cómo construir software de manera sistemática y profesional, más allá de solo escribir código.'
  },
  {
    id: 'administracion-bd',
    codigo: 'ABD-03 · Datos',
    categoria: 'datos',
    area: 'Gestión de Bases de Datos',
    docente: 'Mg./Ing. Ismael Bruno',
    icono: 'database',
    titulo: 'Administración de base de datos',
    archivos: [
      {
        nombre: 'Descargar Script SQL (Proyecto.sql)',
        ruta: 'assets/docs/Proyecto.sql',
        icono: 'database'
      },
      {
        nombre: 'Descargar Presentación (TechCore Store .pptx)',
        ruta: 'assets/docs/TechCore_Store_Proyecto_Final.pptx',
        icono: 'slideshow'
      }
    ],
    queSeVe: 'Modelado relacional, consultas SQL avanzadas, gestión de vistas, respaldo (Backup/Restore) y optimización.',
    proyectos: 'Práctica N° 5 en SQL Server (T-SQL): creación de BD Practica5, tabla Alumno, vistas turno y vgrado, Backup y Restore.',
    evidencias: [
      'Modelo entidad-relación y scripts DDL/DML normalizados.',
      'Vistas filtradas (turno y vgrado) sobre tabla Alumno.',
      'Políticas de respaldo (BACKUP DATABASE) y restauración (RESTORE DATABASE).'
    ],
    codigoSql: `-- 1. Crear una base de datos llamada Practica5\nCREATE DATABASE Practica5;\nGO\nUSE Practica5;\nGO\n\n-- 2. Crear una tabla por codificación llamada Alumno\nCREATE TABLE Alumno (\n    Id_alumno INT PRIMARY KEY,\n    Nombre VARCHAR(50) NOT NULL,\n    DNI CHAR(8) NOT NULL,\n    Edad INT NOT NULL,\n    Grado VARCHAR(20) NOT NULL,\n    Turno VARCHAR(20) NOT NULL\n);\nGO\n\n-- 3. Insertar los registros en la tabla Alumno\nINSERT INTO Alumno (Id_alumno, Nombre, DNI, Edad, Grado, Turno) VALUES\n(1, 'Leydi', '49856239', 6, 'primero', 'mañana'),\n(2, 'Antonio', '42448788', 7, 'segundo', 'mañana'),\n(3, 'Paolo', '49842999', 7, 'segundo', 'tarde');\nGO\n\n-- 4. Consulta que permite llamar a la tabla Alumno\nSELECT * FROM Alumno;\nGO\n\n-- 5. Crear vista 'turno' (alumnos con nombre y turno mañana)\nCREATE VIEW turno AS\nSELECT Nombre, Turno FROM Alumno WHERE Turno = 'mañana';\nGO\nSELECT * FROM turno;\nGO\n\n-- 6. Crear vista 'vgrado' (alumnos con nombre, DNI y grado segundo)\nCREATE VIEW vgrado AS\nSELECT Nombre, DNI, Grado FROM Alumno WHERE Grado = 'segundo';\nGO\nSELECT * FROM vgrado;\nGO\n\n-- 7. Backup de la base de datos Practica5 en carpeta con tu nombre en disco D\nBACKUP DATABASE Practica5\nTO DISK = 'D:\\William_Ramos\\Practica5.bak'\nWITH FORMAT, NAME = 'Backup Completo Practica5';\nGO\n\n-- 8. Restore de la base de datos Practica5 desde la carpeta en disco D\nUSE master;\nGO\nRESTORE DATABASE Practica5\nFROM DISK = 'D:\\William_Ramos\\Practica5.bak'\nWITH REPLACE;\nGO`,
    reflexion: 'Adquirí la capacidad de transformar necesidades de información en estructuras de datos sólidas, íntegras y eficientes mediante SQL Server.'
  },
  {
    id: 'metodologia-desarrollo',
    codigo: 'MDS-04 · Desarrollo',
    categoria: 'ingenieria',
    area: 'Procesos y Metodologías Ágiles',
    docente: 'Mg./Ing. Gustavo Paz',
    docenteFoto: 'assets/img/docente_gustavo_paz.jpg',
    icono: 'sync_alt',
    titulo: 'Metodología de desarrollo de software',
    archivos: [
      {
        nombre: 'Descargar Base de Datos (SQLQuery1.sql)',
        ruta: 'assets/docs/SQLQuery1.sql',
        icono: 'database'
      },
      {
        nombre: 'Descargar Proyecto NetBeans (VentasRamos.zip)',
        ruta: 'assets/docs/VentasRamos.zip',
        icono: 'folder_zip'
      }
    ],
    queSeVe: 'Ciclo de vida del software, marcos ágiles (Scrum y Kanban), historias de usuario, sprints y desarrollo modular.',
    proyectos: 'Sistema de ventas y gestión de productos en Java Swing (ProductoDAO.java, Cliente, Venta y Detalles).',
    evidencias: [
      'Definición de historias de usuario y criterios de aceptación.',
      'Tablero Kanban y cronograma de entregas por sprint.',
      'Implementación del módulo de ventas con patrón DAO en Java.'
    ],
    imagenReal: {
      src: 'assets/img/evidencia_java_ventas.jpg',
      caption: 'Captura real del sistema de ventas en Java Swing (ProductoDAO.java)'
    },
    reflexion: 'Esta asignatura me brindó herramientas prácticas para organizar, planificar y ejecutar proyectos de software de forma colaborativa y ordenada.'
  },
  {
    id: 'etica-profesional',
    codigo: 'ETI-05 · Transversal',
    categoria: 'transversal',
    area: 'Formación Ética y Ciudadana',
    docente: 'Mg./Dr. Carlos Basantes Ronchi',
    icono: 'balance',
    titulo: 'Ética profesional',
    queSeVe: 'Deontología profesional, los 7 valores éticos fundamentales (Dignidad, Solidaridad, Igualdad, Justicia, Libertad, Responsabilidad e Integridad).',
    proyectos: 'Resumen de la II Unidad y desarrollo del cuestionario de clase sobre valores morales e integridad.',
    evidencias: [
      'Evidencia 1: Clase 2 – Unidad II: Comportamiento Ético y Valores Éticos Fundamentales (Resumen teórico y cuestionario resuelto).',
      'Evidencia 2: Estudio de caso sobre responsabilidad social y código deontológico profesional.'
    ],
    eticaExtra: `
      <div class="space-y-4">
        <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant space-y-2.5">
          <h4 class="font-title text-title-md text-light-primary dark:text-dark-primary">II Unidad: Los 7 Valores Éticos Fundamentales</h4>
          <ol class="space-y-1.5 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-decimal pl-5">
            <li><strong>Dignidad:</strong> Exige tratar a todo ser humano con máximo respeto (máxima de Immanuel Kant frente a Maquiavelo).</li>
            <li><strong>Solidaridad:</strong> Impulsa la cooperación, ayuda mutua y apoyo desinteresado en situaciones difíciles.</li>
            <li><strong>Igualdad:</strong> Mismos derechos y oportunidades sin distinción de raza, religión, clase o género.</li>
            <li><strong>Justicia:</strong> Dar a cada quien lo que le corresponde de manera equitativa e imparcial.</li>
            <li><strong>Libertad:</strong> Capacidad de elegir de manera autónoma y consciente, sin coacción.</li>
            <li><strong>Responsabilidad:</strong> Reconocer, asumir y reparar las consecuencias de nuestros actos.</li>
            <li><strong>Integridad:</strong> Coherencia entre lo que se piensa, dice y hace (Cnel. Francisco Bolognesi).</li>
          </ol>
        </div>
        <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant space-y-2.5">
          <h4 class="font-title text-title-md text-light-secondary dark:text-dark-secondary">Desarrollo del Cuestionario de Clase</h4>
          <div class="space-y-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <p><strong>1. ¿Para qué sirven los valores morales?</strong> Orientan nuestra conducta y guían nuestras decisiones para lograr una convivencia pacífica, justa y el desarrollo pleno.</p>
            <p><strong>2. Ejemplos con la temática del COVID-19:</strong> Dignidad (atención médica humanizada a adultos mayores), Solidaridad (ollas comunes y donación de oxígeno), Igualdad (acceso equitativo a vacunas), Libertad (autocuidado consciente) y Responsabilidad (aislamiento preventivo).</p>
            <p><strong>3. Ejemplo histórico de personaje íntegro:</strong> Nelson Mandela (27 años en prisión sin renunciar a sus ideales de igualdad y justicia) y Francisco Bolognesi.</p>
            <p><strong>4. ¿Cuál es el valor ético más importante?</strong> La Dignidad Humana (seguida de la Integridad), porque constituye la base sobre la cual se sostienen todos los demás valores.</p>
          </div>
        </div>
      </div>
    `,
    reflexion: 'El curso de Ética fortaleció mi criterio moral y mi sentido de responsabilidad para asumir un compromiso transparente en el ejercicio de la computación.'
  },
  {
    id: 'ingles',
    codigo: 'ING-06 · Comunicación',
    categoria: 'transversal',
    area: 'Idioma Técnico',
    docente: 'Lic./Mg. Lorena Cueva',
    docenteFoto: 'assets/img/docente_lorena_cueva.jpg',
    icono: 'translate',
    titulo: 'Inglés',
    archivos: [
      {
        nombre: 'Descargar Proyecto Word (My Future Professional Life.docx)',
        ruta: 'assets/docs/My_Future_Professional_Life.docx',
        icono: 'description'
      }
    ],
    queSeVe: 'Comprensión lectora de documentación técnica, redacción profesional y uso de Future Simple (WILL / WON\'T) en contextos de TI.',
    proyectos: 'Proyecto comunicativo "My Future Professional Life" con traducción al español y tabla gramatical.',
    evidencias: [
      'Ensayo "My Future Professional Life" (4 afirmativas WILL, 3 negativas WON\'T, 3 preguntas).',
      'Traducción e interpretación técnica aplicada al sector TI.',
      'Glosario de términos de programación, ciberseguridad y soporte.'
    ],
    inglesExtra: `
      <div class="space-y-4">
        <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant space-y-2">
          <h4 class="font-title text-title-md text-light-primary dark:text-dark-primary">Proyecto: "My Future Professional Life" (Future Simple – WILL)</h4>
          <p class="italic text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed">
            "By 2031, after finishing my studies at the Antenor Orrego Institute, I will get a job as a systems analyst in a modern bank or clinic. I will protect important digital data from cyberattacks and viruses. I will also automate office tasks to make workers more productive. Besides, I will earn a good salary to support my family and buy my own equipment. Of course, I won't waste my time on unproductive activities during work hours. I won't ignore new cybersecurity threats or system updates. I won't leave my hometown without helping local businesses modernize their networks. Will I lead an IT support team in the future? Yes, I will. Will I get international certifications in cloud computing? Yes, I will. Will I work remotely for foreign clients someday? Maybe, I will."
          </p>
        </div>
        <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant space-y-2">
          <h4 class="font-title text-title-md text-light-secondary dark:text-dark-secondary">Traducción al Español</h4>
          <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
            Para el 2031, después de terminar mis estudios en el Instituto Antenor Orrego, conseguiré un trabajo como analista de sistemas en un banco o clínica moderna. Protegeré datos digitales importantes contra ciberataques y virus. También automatizaré tareas de oficina para hacer que los trabajadores sean más productivos. Además, ganaré un buen sueldo para apoyar a mi familia y comprar mi propio equipo. Por supuesto, no desperdiciaré mi tiempo en actividades improductivas durante las horas de trabajo. No ignoraré nuevas amenazas de ciberseguridad ni actualizaciones del sistema. No me iré de mi ciudad sin ayudar a los negocios locales a modernizar sus redes. ¿Lideraré un equipo de soporte de TI en el futuro? Sí, lo haré. ¿Obtendré certificaciones internacionales en computación en la nube? Sí, lo haré. ¿Trabajaré de forma remota para clientes extranjeros algún día? Tal vez lo haga.
          </p>
        </div>
        <div class="overflow-x-auto rounded-lg border border-light-outline-variant dark:border-dark-outline-variant">
          <table class="w-full text-left text-body-md">
            <thead class="bg-light-primary text-light-on-primary">
              <tr>
                <th class="px-3 py-2 font-semibold">Estructura Gramatical</th>
                <th class="px-3 py-2 font-semibold">Cantidad</th>
                <th class="px-3 py-2 font-semibold">Ejemplos Aplicados</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-light-outline-variant dark:divide-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
              <tr>
                <td class="px-3 py-2 font-medium">Afirmativas (WILL)</td>
                <td class="px-3 py-2 font-mono">4</td>
                <td class="px-3 py-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">I will get a job as a systems analyst... / I will protect important digital data...</td>
              </tr>
              <tr>
                <td class="px-3 py-2 font-medium">Negativas (WON'T)</td>
                <td class="px-3 py-2 font-mono">3</td>
                <td class="px-3 py-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">I won't waste my time... / I won't ignore new cybersecurity threats...</td>
              </tr>
              <tr>
                <td class="px-3 py-2 font-medium">Preguntas + Respuestas</td>
                <td class="px-3 py-2 font-mono">3</td>
                <td class="px-3 py-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">Will I lead an IT support team in the future? Yes, I will.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    reflexion: 'El fortalecimiento de mis habilidades comunicativas en inglés representa una ventaja estratégica indispensable en el ámbito tecnológico.'
  }
];
