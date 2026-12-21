window.PreloaderComponent = (function () {
  let skeletonTimer = null;

  function detectSlowNetwork() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    return ['slow-2g', '2g', '3g'].includes(conn.effectiveType);
  }

  function showSkeletonThenView(targetView, onAfterSwitch, durationMs) {
    if (skeletonTimer) clearTimeout(skeletonTimer);
    const delay = typeof durationMs === 'number' ? durationMs : (detectSlowNetwork() ? 1400 : 450);
    const skel = document.getElementById('skeleton-container');
    const content = document.getElementById('view-content');

    document.querySelectorAll('.skeleton-view').forEach(sv => sv.classList.add('hidden'));
    const activeSkel = document.getElementById('skeleton-' + targetView) || document.getElementById('skeleton-inicio');
    if (activeSkel) activeSkel.classList.remove('hidden');

    content.classList.add('hidden');
    skel.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    skeletonTimer = setTimeout(() => {
      skel.classList.add('hidden');
      document.querySelectorAll('.view-panel').forEach(p => p.classList.add('hidden'));
      const panel = document.getElementById('view-' + targetView);
      if (panel) panel.classList.remove('hidden');
      content.classList.remove('hidden');
      if (typeof onAfterSwitch === 'function') onAfterSwitch(targetView);
    }, delay);
  }

  function runPreloader(onReady) {
    const preloader = document.getElementById('preloader');
    const bar = document.getElementById('preloader-bar');
    const pct = document.getElementById('preloader-percent');
    const status = document.getElementById('preloader-status');
    const steps = [
      { p: 30, msg: 'Cargando perfil de William Ramos Noa...' },
      { p: 65, msg: 'Organizando 6 unidades didácticas...' },
      { p: 90, msg: 'Preparando evidencias y SQL...' },
      { p: 100, msg: '¡Portafolio listo!' }
    ];
    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + 7);
      bar.style.width = progress + '%';
      pct.textContent = progress + '%';
      const step = steps.find(s => progress <= s.p);
      if (step) status.textContent = step.msg;

      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add('preloader-hidden');
          showSkeletonThenView('inicio', onReady, detectSlowNetwork() ? 1500 : 450);
        }, 200);
      }
    }, 32);
  }

  return { runPreloader, showSkeletonThenView };
})();
