window.ModalComponent = (function () {
  function openModal(eyebrow, title, bodyHtml, showPrint) {
    const modal = document.getElementById('app-modal');
    document.getElementById('modal-eyebrow').textContent = eyebrow;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    const printBtn = document.getElementById('modal-print-btn');
    if (showPrint) printBtn.classList.remove('hidden');
    else printBtn.classList.add('hidden');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeModal() {
    const modal = document.getElementById('app-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openCourseModal(courseId) {
    const curso = (window.CURSOS_DATA || []).find(c => c.id === courseId);
    if (!curso) return;

    let extraHtml = '';
    if (curso.diagramaSvg) extraHtml += curso.diagramaSvg;
    if (curso.enlaceProyecto) {
      extraHtml += `
        <div class="pt-3">
          <a href="${curso.enlaceProyecto}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors shadow-sm">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
            <span>Visitar Proyecto Web en Vivo</span>
          </a>
        </div>
      `;
    }
    if (curso.archivos && curso.archivos.length > 0) {
      const botonesArchivos = curso.archivos.map(archivo => `
        <a href="${archivo.ruta}" download
           class="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container transition-colors shadow-sm">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">${archivo.icono || 'download'}</span>
          <span>${archivo.nombre}</span>
        </a>
      `).join('');

      extraHtml += `
        <div class="pt-3 flex flex-wrap gap-3">
          ${botonesArchivos}
        </div>
      `;
    }
    if (curso.imagenReal) {
      extraHtml += `
        <figure class="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high">
          <button type="button" data-zoom-src="${curso.imagenReal.src}" data-zoom-alt="${curso.imagenReal.caption}" class="zoom-img-btn block w-full text-left cursor-zoom-in" title="Clic para ampliar imagen completa">
            <img src="${curso.imagenReal.src}" alt="${curso.imagenReal.caption}" class="w-full h-auto object-contain mx-auto">
          </button>
          <figcaption class="p-3 text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-between gap-2">
            <span>${curso.imagenReal.caption}</span>
            <span class="font-mono text-xs text-light-primary dark:text-dark-primary">Clic en la imagen para ampliar</span>
          </figcaption>
        </figure>
      `;
    }
    if (curso.codigoSql) {
      extraHtml += `
        <div class="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface">
          <div class="px-4 py-2 bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
            <span class="font-mono text-label-sm text-dark-secondary">Practica5.sql · SQL Server</span>
            <button type="button" id="copy-sql-btn" class="px-2.5 py-1 rounded bg-light-primary text-light-on-primary text-label-sm font-mono">Copiar SQL</button>
          </div>
          <pre id="sql-code-block" class="p-4 text-xs font-mono overflow-x-auto leading-relaxed">${curso.codigoSql.replace(/</g, '&lt;')}</pre>
        </div>
      `;
    }
    if (curso.eticaExtra) extraHtml += curso.eticaExtra;
    if (curso.inglesExtra) extraHtml += curso.inglesExtra;

    const bodyHtml = `
      <div class="flex items-center justify-between gap-3 p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
        <div class="flex items-center gap-3">
          ${curso.docenteFoto
            ? `<img src="${curso.docenteFoto}" alt="${curso.docente}" class="w-11 h-11 rounded-full object-cover object-top border border-light-primary dark:border-dark-primary flex-shrink-0 bg-white">`
            : `<div class="w-11 h-11 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center flex-shrink-0"><span class="material-symbols-outlined" aria-hidden="true">${curso.icono}</span></div>`
          }
          <div>
            <div class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Docente</div>
            <div class="font-title text-title-md">${curso.docente}</div>
          </div>
        </div>
        <span class="font-mono text-label-sm text-light-secondary dark:text-dark-secondary">${curso.area}</span>
      </div>
      <div>
        <h4 class="font-title text-title-md mb-1">Descripción de la unidad didáctica</h4>
        <p class="text-light-on-surface-variant dark:text-dark-on-surface-variant">${curso.queSeVe}</p>
      </div>
      ${extraHtml}
      <div>
        <h4 class="font-title text-title-md mb-2">Evidencias y entregables</h4>
        <ul class="space-y-2">
          ${curso.evidencias.map(ev => `
            <li class="flex items-start gap-2">
              <span class="material-symbols-outlined text-light-secondary dark:text-dark-secondary text-base mt-0.5" aria-hidden="true">check_circle</span>
              <span>${ev}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
        <div class="font-label text-label-sm text-light-primary dark:text-dark-primary mb-1">Reflexión del curso</div>
        <p class="italic text-light-on-surface-variant dark:text-dark-on-surface-variant">${curso.reflexion}</p>
      </div>
    `;

    openModal(curso.codigo, curso.titulo, bodyHtml, false);

    const copyBtn = document.getElementById('copy-sql-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = document.getElementById('sql-code-block').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => { copyBtn.textContent = '¡Copiado!'; });
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copyBtn.textContent = '¡Copiado!';
        }
      });
    }
  }

  function openCvModal() {
    const p = window.PERFIL_ESTUDIANTE;
    const cursos = window.CURSOS_DATA || [];
    const bodyHtml = `
      <div class="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-4">
        <div class="w-16 h-16 rounded-full overflow-hidden border border-light-primary flex-shrink-0 bg-white">
          <img src="${p.foto}" alt="${p.nombre}" class="w-full h-full object-cover object-top">
        </div>
        <div class="flex flex-col">
          <span class="font-title text-title-md">${p.nombre}</span>
          <span class="text-light-on-surface-variant dark:text-dark-on-surface-variant">${p.carrera} · ${p.institucion}</span>
          <span class="font-mono text-label-sm text-light-secondary dark:text-dark-secondary">${p.ciclo}</span>
        </div>
      </div>

      <div class="p-4 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant space-y-2">
        <h4 class="font-title text-title-md text-light-primary dark:text-dark-primary">Medios de Contacto e Información Personal</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-body-md">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-base text-light-secondary dark:text-dark-secondary" aria-hidden="true">mail</span>
            <span><strong>Correo:</strong> ${p.correo}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-base text-light-secondary dark:text-dark-secondary" aria-hidden="true">call</span>
            <span><strong>Teléfono:</strong> ${p.telefono}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-base text-light-secondary dark:text-dark-secondary" aria-hidden="true">location_on</span>
            <span><strong>Ubicación:</strong> ${p.ubicacion}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-base text-light-secondary dark:text-dark-secondary" aria-hidden="true">translate</span>
            <span><strong>Idiomas:</strong> ${p.idiomas}</span>
          </div>
        </div>
      </div>

      <div>
        <h4 class="font-title text-title-md mb-1">Perfil Académico</h4>
        <p class="text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Estudiante enfocado en el desarrollo de software, administración de bases de datos, sistemas distribuidos y fundamentos de ingeniería de software, complementado con ética profesional e inglés técnico.
        </p>
      </div>

      <div>
        <h4 class="font-title text-title-md mb-2">Cursos incluidos en este portafolio (6)</h4>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${cursos.map(c => `
            <li class="p-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex items-center gap-2">
              <span class="material-symbols-outlined text-light-primary dark:text-dark-primary text-base" aria-hidden="true">${c.icono}</span>
              <div>
                <div class="text-sm font-medium">${c.titulo}</div>
                <div class="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">${c.docente}</div>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
    openModal('RESUMEN CURRICULAR Y CONTACTO', 'CV — ' + p.nombre, bodyHtml, true);
  }

  return { openCourseModal, openCvModal, closeModal };
})();
