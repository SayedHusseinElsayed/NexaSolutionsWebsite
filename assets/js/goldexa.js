/* =========================================================================
   Goldexa page: the «كسبت كام بجد؟» calculator. Same formulas as the program:
   paper profit = making profit + price difference;
   real profit  = paper profit − the extra cost of buying the same grams again.
   ========================================================================= */
(function () {
  'use strict';
  var box = document.getElementById('gd-calc');
  if (!box) return;
  var form = box.querySelector('form');
  var out = function (k) { return box.querySelector('[data-out="' + k + '"]'); };
  var money = function (n) { return (Math.round(n * 100) / 100 || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); };
  function num(name) { return Math.max(0, parseFloat(form.elements[name].value) || 0); }
  function show(k, n) { var el = out(k); el.textContent = money(n); el.classList.toggle('neg', n < 0); }
  function run() {
    var g = num('grams'), sell = num('sell'), cost = num('cost');
    var trade = (num('making') - num('makingCost')) * g;
    var diff = (sell - cost) * g, paper = trade + diff, real = paper - (num('again') - cost) * g;
    show('trade', trade); show('diff', diff); show('paper', paper); show('real', real);
    out('note').textContent = real < 0 ? 'البيعة دي هتكلفك من جيبك عشان ترجّع نفس الجرامات.'
      : paper > real ? 'لو صرفت الربح اللي على الورق كله، مش هتعرف ترجّع نفس الجرامات.'
      : 'هتقدر ترجّع نفس الجرامات ومكسبك كله معاك.';
  }
  form.addEventListener('input', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  run();
})();
