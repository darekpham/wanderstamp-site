/* The small menu in the header, on every page (markup: scripts/site-chrome.mjs).
   Without this script the links simply show in the header (on a phone, in a row below the logo).
   With it, phones get a menu button that opens the list; Escape, a tap outside or choosing a
   link closes it, and focus goes back to the button. Also draws the header's hairline once the
   page scrolls. */
(function () {
  var head = document.querySelector('.site-head');
  if (!head) return;
  var btn = head.querySelector('.menu-btn');
  var list = head.querySelector('.menu-list');
  head.classList.add('has-menu');
  btn.hidden = false;

  function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
  function setOpen(open, refocus) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    head.classList.toggle('menu-open', open);
    if (!open && refocus) btn.focus();
  }
  btn.addEventListener('click', function () {
    setOpen(!isOpen());
    if (isOpen()) { var first = list.querySelector('a'); if (first) first.focus(); }
  });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) { setOpen(false, true); }
  });
  document.addEventListener('click', function (e) {
    if (isOpen() && !e.target.closest('.menu')) setOpen(false);
  });
  // Focus leaving the open list (Tab past the last link, or back to the logo) closes it.
  head.addEventListener('focusout', function (e) {
    var to = e.relatedTarget;
    if (isOpen() && to && to !== btn && !list.contains(to)) setOpen(false);
  });
  var wide = matchMedia('(min-width: 720px)');
  (wide.addEventListener ? wide.addEventListener.bind(wide, 'change') : wide.addListener.bind(wide))(function () { if (wide.matches) setOpen(false); });

  var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
})();
