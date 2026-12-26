/* Bandeau de démo : auteur, lien vers le portfolio et avertissement. Isolé des styles de l'application (Shadow DOM). */
(function () {
  'use strict';
  if (window.__demoBandeau || document.documentElement.dataset.sansBandeau) return;
  window.__demoBandeau = true;
  var LIEN = 'https://rached-chakchouk.vercel.app/recruteur/';
  var NOTE = {"fr": "Livres fournis par l’API publique Open Library.", "en": "Books provided by the public Open Library API."};
  var COMPTES = null;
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
      '.petit{left:12px;transform:none;width:auto;padding:5px;gap:4px;flex-wrap:nowrap}.petit p,.petit .k{display:none}.petit a{font-size:14px;min-height:40px;padding:0 12px}' +
      '.c{flex:1 1 100%;order:9;margin:0;padding:10px 0 4px;border-top:1px solid rgba(255,255,255,.35)}.c[hidden]{display:none}.b.ouvert{flex-wrap:wrap}' +
      '.c dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:0}.c dt{font-weight:500}.c dd{margin:0;font-weight:700;user-select:all;overflow-wrap:anywhere}.petit .c{display:none}' +
      '@media(max-width:480px){.c dl{grid-template-columns:1fr;gap:0}.c dd{margin-bottom:6px}}' +
      '@media(max-width:720px){.b{flex-wrap:wrap;width:calc(100vw - 24px);padding:12px 14px}.b p{flex:1 1 100%}.petit{width:auto;bottom:84px;padding:5px;flex-wrap:nowrap}}' +
      '@media print{.b{display:none}}</style>' +
      '<div class="b" role="complementary"><p></p><a target="_blank" rel="noopener"></a><button type="button" class="r"></button></div>';
    var b = r.querySelector('.b'), p = r.querySelector('p'), a = r.querySelector('a'), x = r.querySelector('.r');
    b.setAttribute('aria-label', en ? 'About this demo' : 'À propos de cette démo');
    p.innerHTML = en ? '<strong>Demo by Rached Chakchouk</strong>, Full Stack Java &amp; Angular engineer. ' + NOTE.en
                     : '<strong>Démo de Rached Chakchouk</strong>, ingénieur Full Stack Java &amp; Angular. ' + NOTE.fr;
    a.href = LIEN;
    if (COMPTES) {
      var k = document.createElement('button'), c = document.createElement('div'), dl = document.createElement('dl');
      k.type = 'button'; k.className = 'k'; k.textContent = en ? 'Demo accounts' : 'Comptes de démo'; k.setAttribute('aria-expanded', 'false');
      c.className = 'c'; c.hidden = true;
      COMPTES.liste.map(function (l) { return [en ? l.en : l.fr, l.mail]; }).concat([[en ? 'Password for all' : 'Mot de passe pour tous', COMPTES.mdp]]).forEach(function (l) {
        var dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = l[0]; dd.textContent = l[1]; dl.appendChild(dt); dl.appendChild(dd);
      });
      c.appendChild(dl); b.insertBefore(k, x); b.appendChild(c);
      k.addEventListener('click', function () { c.hidden = !c.hidden; b.classList.toggle('ouvert', !c.hidden); k.setAttribute('aria-expanded', String(!c.hidden)); });
    }
    function etat(petit) {
      x.textContent = petit ? (en ? 'Expand' : 'Agrandir') : (en ? 'Minimize' : 'Réduire');
      x.setAttribute('aria-expanded', String(!petit));
      b.classList.toggle('petit', petit); a.textContent = petit ? (en ? 'Demo · Rached Chakchouk' : 'Démo · Rached Chakchouk') : (en ? 'See his portfolio' : 'Voir son portfolio'); }
    var cle = 'demo-bandeau-reduit', deja = false;
    try { deja = sessionStorage.getItem(cle) === '1'; } catch (e) {}
    etat(deja);
    x.addEventListener('click', function () {
      var petit = !b.classList.contains('petit');
      etat(petit);
      try { sessionStorage.setItem(cle, petit ? '1' : '0'); } catch (e) {}
    });
    document.body.appendChild(hote);
  }
  if (document.body) creer(); else document.addEventListener('DOMContentLoaded', creer);
})();
