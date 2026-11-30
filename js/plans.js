/* The plans switch on the home page and pricing.html: Monthly, Annually, 5 years or Lifetime.
   Every price and line is already in the page, in a data-<term> attribute on the element that shows it,
   so this only swaps text (never markup) and the page reads the same without it: the monthly prices,
   with the switch hidden. Nothing is stored and nothing is sent. Any card can be picked to highlight it. */
(function () {
  document.querySelectorAll('[data-plans]').forEach(function (plans) {
    var row = plans.querySelector('.pl-switch-row');
    if (!row) return;
    var buttons = row.querySelectorAll('button[data-term]');
    function show(term) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-term') === term)); });
      plans.querySelectorAll('[data-term-text]').forEach(function (el) {
        var text = el.getAttribute('data-' + term);
        if (text !== null) el.textContent = text;
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-term')); });
    });
    row.hidden = false;

    // Any card can be the highlighted one: a click, a tap or keyboard focus inside it moves the teal
    // border and the teal button there (Personal is highlighted until then).
    var cards = plans.querySelectorAll('.pl-card');
    function pick(card) {
      cards.forEach(function (c) {
        var on = c === card;
        c.classList.toggle('pick', on);
        var cta = c.querySelector('.pl-cta');
        if (cta) { cta.classList.toggle('teal', on); cta.classList.toggle('outline', !on); }
      });
    }
    cards.forEach(function (c) {
      c.addEventListener('click', function () { pick(c); });
      c.addEventListener('focusin', function () { pick(c); });
    });
  });
})();
