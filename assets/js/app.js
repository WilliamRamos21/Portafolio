(function () {
  let vistaActual = 'inicio';
  let filtroActivo = 'todos';

  function updateNavActive() {
    document.querySelectorAll('.nav-link').forEach(btn => {
      const active = btn.dataset.nav === vistaActual;
      btn.className = active
        ? 'nav-link px-3 py-2 rounded-md text-label-lg bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary'
        : 'nav-link px-3 py-2 rounded-md text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors';
    });
    document.querySelectorAll('.mobile-nav-link').forEach(btn => {
      const active = btn.dataset.nav === vistaActual;
      btn.className = active
        ? 'mobile-nav-link w-full text-left px-3 py-2 rounded-md text-label-lg bg-light-primary/10 text-light-primary dark:text-dark-primary'
        : 'mobile-nav-link w-full text-left px-3 py-2 rounded-md text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.CourseCardComponent.renderGrids(filtroActivo);
    updateNavActive();
    window.PreloaderComponent.runPreloader();

    document.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        vistaActual = navBtn.dataset.nav;
        document.getElementById('mobile-menu').classList.add('hidden');
        updateNavActive();
        window.PreloaderComponent.showSkeletonThenView(vistaActual);
        return;
      }
      const detailBtn = e.target.closest('.course-detail-btn');
      if (detailBtn) {
        window.ModalComponent.openCourseModal(detailBtn.dataset.courseId);
        return;
      }
      const zoomBtn = e.target.closest('.zoom-img-btn');
      if (zoomBtn) {
        const lb = document.getElementById('img-lightbox');
        const lbImg = document.getElementById('lightbox-img');
        lbImg.src = zoomBtn.dataset.zoomSrc;
        lbImg.alt = zoomBtn.dataset.zoomAlt || '';
        lb.classList.remove('hidden');
        lb.classList.add('flex');
      }
    });

    document.getElementById('course-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filtroActivo = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        const active = b === btn;
        b.className = active
          ? 'filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm border transition-colors bg-light-primary text-light-on-primary border-light-primary dark:bg-dark-primary dark:text-dark-on-primary dark:border-dark-primary'
          : 'filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm border transition-colors bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high';
      });
      window.CourseCardComponent.renderGrids(filtroActivo);
    });

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    });

    document.getElementById('btn-open-cv-nav').addEventListener('click', window.ModalComponent.openCvModal);
    document.getElementById('btn-hero-cv').addEventListener('click', window.ModalComponent.openCvModal);
    document.getElementById('btn-sobre-cv').addEventListener('click', window.ModalComponent.openCvModal);
    document.getElementById('modal-close').addEventListener('click', window.ModalComponent.closeModal);
    document.getElementById('modal-close-footer').addEventListener('click', window.ModalComponent.closeModal);
    document.getElementById('modal-print-btn').addEventListener('click', () => window.print());
    document.getElementById('app-modal').addEventListener('click', (e) => {
      if (e.target.id === 'app-modal') window.ModalComponent.closeModal();
    });

    document.getElementById('lightbox-close').addEventListener('click', () => {
      const lb = document.getElementById('img-lightbox');
      lb.classList.add('hidden');
      lb.classList.remove('flex');
    });
    document.getElementById('img-lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'img-lightbox') {
        e.currentTarget.classList.add('hidden');
        e.currentTarget.classList.remove('flex');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const lb = document.getElementById('img-lightbox');
        if (!lb.classList.contains('hidden')) {
          lb.classList.add('hidden');
          lb.classList.remove('flex');
        } else {
          window.ModalComponent.closeModal();
        }
      }
    });

    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
    });
  });
})();
