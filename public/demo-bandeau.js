/* Bandeau de démo : auteur, lien vers le portfolio et avertissement. Isolé des styles de l'application (Shadow DOM). */
(function () {
  'use strict';
  if (window.__demoBandeau || document.documentElement.dataset.sansBandeau) return;
  window.__demoBandeau = true;
  var LIEN = 'https://rached-chakchouk.vercel.app/recruteur/';
  var NOTE = {"fr": "Livres fournis par l’API publique Open Library.", "en": "Books provided by the public Open Library API."};
  function creer() {
    var en = (document.documentElement.lang || 'fr').slice(0, 2) === 'en';
    var hote = document.createElement('div');
    hote.id = 'demo-bandeau'; hote.dir = 'ltr';
    var r = hote.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>' +
      ':host{all:initial}*{box-sizing:border-box}' +
      '.b{position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:8px 18px;' +
      'width:max-content;max-width:calc(100vw - 24px);padding:10px 10px 10px 16px;border-radius:10px;background:#1a3bdc;color:#fff;font:500 15px/1.4 system-ui,"Segoe UI",sans-serif;box-shadow:0 10px 30px -8px rgba(5,12,60,.6)}' +
      '.b p{margin:0;max-width:62ch}.b strong{font-weight:700}' +
      'a{flex:none;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:7px;background:#ffd02e;color:#0a1233;font-weight:700;text-decoration:none}' +
      'button{flex:none;font:600 14px/1 system-ui,"Segoe UI",sans-serif;color:#fff;background:none;border:0;text-decoration:underline;text-underline-offset:3px;min-height:40px;padding:0 8px;cursor:pointer}' +
      ':focus-visible{outline:3px solid #ffd02e;outline-offset:2px}a:focus-visible{outline-color:#fff}' +
      '.petit{left:12px;transform:none;padding:0;background:none;box-shadow:none}.petit p,.petit button{display:none}.petit a{box-shadow:0 6px 18px -6px rgba(5,12,60,.6);font-size:14px;min-height:36px;padding:0 12px}' +
      '@media(max-width:720px){.b{flex-wrap:wrap;width:calc(100vw - 24px);padding:12px 14px}.b p{flex:1 1 100%}.petit{width:auto;bottom:84px}}' +
      '@media print{.b{display:none}}</style>' +
      '<div class="b" role="complementary"><p></p><a target="_blank" rel="noopener"></a><button type="button"></button></div>';
    var b = r.querySelector('.b'), p = r.querySelector('p'), a = r.querySelector('a'), x = r.querySelector('button');
    b.setAttribute('aria-label', en ? 'About this demo' : 'À propos de cette démo');
    p.innerHTML = en ? '<strong>Demo by Rached Chakchouk</strong>, Full Stack Java &amp; Angular engineer. ' + NOTE.en
                     : '<strong>Démo de Rached Chakchouk</strong>, ingénieur Full Stack Java &amp; Angular. ' + NOTE.fr;
    a.href = LIEN; x.textContent = en ? 'Minimize' : 'Réduire';
    function etat(petit) { b.classList.toggle('petit', petit); a.textContent = petit ? (en ? 'Demo · Rached Chakchouk' : 'Démo · Rached Chakchouk') : (en ? 'See his portfolio' : 'Voir son portfolio'); }
    var cle = 'demo-bandeau-reduit', deja = false;
    try { deja = sessionStorage.getItem(cle) === '1'; } catch (e) {}
    etat(deja);
    x.addEventListener('click', function () { etat(true); try { sessionStorage.setItem(cle, '1'); } catch (e) {} });
    document.body.appendChild(hote);
  }
  if (document.body) creer(); else document.addEventListener('DOMContentLoaded', creer);
})();
