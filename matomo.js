// Ilmastobudjetti – Matomo, Meita. Ladataan vain työkalun pääsivulla.
(function () {
  'use strict';
  const { protocol, hostname, origin, pathname } = window.location;
  if (protocol !== 'https:' || /^(localhost|127(?:\.\d+){3}|\[::1\])$/.test(hostname)) return;

  // Älä lähetä vaihtuvaa kuntaa, talousarviovuotta tai osoitteen lisätietoja.
  const _paq = window._paq = window._paq || [];
  _paq.push(['setDocumentTitle', 'Ilmastobudjetti']);
  _paq.push(['setCustomUrl', origin + pathname]);
  _paq.push(['setReferrerUrl', '']);

  const u = 'https://analytics.meitadev.fi/';
  _paq.push(['setTrackerUrl', u + 'matomo.php']);
  _paq.push(['setSiteId', '171']);
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = u + 'matomo.js';
  document.head.appendChild(script);
})();
