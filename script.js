(function () {
  'use strict';

  // Atualiza o ano no footer automaticamente
  var footer = document.querySelector('footer p');
  if (footer) {
    var year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace(/\d{4}/, year);
  }

  // Opcional: smooth scroll ao clicar em links âncora (se adicionar no futuro)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
