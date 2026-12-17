// Aplica el tema guardado antes de pintar, para evitar el parpadeo. Archivo externo: la CSP no admite scripts inline.
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    var t = localStorage.getItem('tema');
    if (t === 'claro' || t === 'oscuro') d.setAttribute('data-theme', t === 'claro' ? 'light' : 'dark');
  } catch (e) {}
})();
