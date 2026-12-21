window.CourseCardComponent = (function () {
  function renderCard(curso) {
    return `
      <article class="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-light-primary/60 dark:hover:border-dark-primary/60 transition-colors">
        <div class="flex flex-col gap-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-label-sm text-light-secondary dark:text-dark-secondary">${curso.codigo}</span>
            <span class="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${curso.docente}</span>
          </div>
          <h3 class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            ${curso.titulo}
          </h3>
          <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            <strong class="font-semibold text-light-on-surface dark:text-dark-on-surface">Qué se ve:</strong> ${curso.queSeVe}
          </p>
          <div class="bg-light-surface-container-low dark:bg-dark-surface-container-high rounded-md p-3">
            <p class="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              <strong class="font-semibold">Proyectos:</strong> ${curso.proyectos}
            </p>
          </div>
        </div>

        <div class="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center flex-shrink-0">
              <span class="material-symbols-outlined text-title-lg" aria-hidden="true">${curso.icono}</span>
            </div>
            <div class="flex flex-col min-w-0">
              <span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Área</span>
              <span class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">${curso.area}</span>
            </div>
          </div>
          <button type="button" data-course-id="${curso.id}" class="course-detail-btn w-full inline-flex items-center justify-center gap-1.5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 rounded-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change font-label text-label-lg">
            <span>Ver proyecto del curso</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderGrids(filtroActivo) {
    const cursos = window.CURSOS_DATA || [];
    const homeGrid = document.getElementById('home-courses-grid');
    const fullGrid = document.getElementById('cursos-full-grid');
    if (homeGrid) {
      homeGrid.innerHTML = cursos.map(renderCard).join('');
    }
    if (fullGrid) {
      const lista = filtroActivo === 'todos' ? cursos : cursos.filter(c => c.categoria === filtroActivo);
      fullGrid.innerHTML = lista.map(renderCard).join('');
    }
  }

  return { renderGrids };
})();
