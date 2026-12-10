/* ================================================================
   NEWDOTS.JS — a small red dot marks something new until the
   visitor has seen it (same idea as the course sites' menu dot).

   NEWS lists each update with the last day it counts as new.
   Mark its place with data-new="<key>" (render.js does this for a
   project's `newKey` and for the bullets listed in `newBullets`).
   Opening that project counts as seen; remembered in this browser.
================================================================ */
(function () {
  var NEWS = { 'course-levels': '2027-03-08', 'dp2-online': '2027-03-10' };
  var K = 'portfolio-new-seen';
  function seen() { try { return JSON.parse(localStorage.getItem(K) || '[]') || []; } catch (e) { return []; } }
  function isNew(k) {
    var u = NEWS[k];
    return !!u && Date.now() <= new Date(u + 'T23:59:59').getTime() && seen().indexOf(k) < 0;
  }
  function paint(root) {
    (root || document).querySelectorAll('[data-new]').forEach(function (el) {
      var on = isNew(el.getAttribute('data-new'));
      var d = el.querySelector(':scope > .new-dot');
      if (on && !d) {
        d = document.createElement('span');
        d.className = 'new-dot';
        d.title = 'New';
        d.setAttribute('aria-label', 'New');
        d.setAttribute('role', 'img');
        el.appendChild(d);
      } else if (!on && d) d.remove();
    });
  }
  function markSeen(k) {
    if (!k || !NEWS[k]) return;
    var s = seen();
    if (s.indexOf(k) < 0) { s.push(k); try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  }
  window.NEWDOTS = { paint: paint, seen: markSeen, isNew: isNew };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { paint(); });
  else paint();
})();
