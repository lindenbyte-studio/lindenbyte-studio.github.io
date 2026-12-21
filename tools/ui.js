/* DOM wiring for the free hub calculators. Everything runs in the browser; nothing is sent or stored. */
(function () {
  'use strict';
  var C = window.Calc, $ = function (id) { return document.getElementById(id); };
  var val = function (row, k) { var e = row.querySelector('[data-k="' + k + '"]'); return e ? e.value : ''; };
  var rowsOf = function (id) { return Array.prototype.slice.call(document.querySelectorAll('#' + id + ' tbody tr')); };
  var money = function (n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var pct = function (n) { return (Math.round(n * 100) / 100) + '%'; };
  var span = function (m) { var y = Math.floor(m / 12), r = m % 12; return (y ? y + ' yr ' : '') + (r || !y ? r + ' mo' : ''); };
  function wire(form, tableId, calc) {
    form.addEventListener('input', calc);
    form.addEventListener('change', calc);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    var add = $('add');
    if (add) add.addEventListener('click', function () {
      var tb = document.querySelector('#' + tableId + ' tbody'), r = tb.rows[tb.rows.length - 1].cloneNode(true);
      Array.prototype.forEach.call(r.querySelectorAll('input'), function (i) { i.value = ''; });
      tb.appendChild(r); r.querySelector('input').focus(); calc();
    });
    var clear = $('clear');
    if (clear) clear.addEventListener('click', function () {
      Array.prototype.forEach.call(form.querySelectorAll('table input'), function (i) { i.value = ''; }); calc();
    });
    var pr = $('print');
    if (pr) pr.addEventListener('click', function () { window.print(); });
    calc();
  }
  if ($('timecard')) wire($('timecard'), 'tc', function () {
    var trs = rowsOf('tc');
    var r = C.timeCard(trs.map(function (t) { return { start: val(t, 'start'), end: val(t, 'end'), brk: val(t, 'brk') }; }),
      { weeklyAfter: $('weekly').value, dailyAfter: $('daily').value, rate: $('rate').value, multiplier: $('mult').value, step: +$('step').value });
    trs.forEach(function (t, i) {
      var d = r.days[i]; t.querySelector('output').textContent = !d ? '' : d.error ? d.error : C.hm(d.minutes) + ' (' + (d.minutes / 60).toFixed(2) + ')';
    });
    $('r-total').textContent = C.hm(r.total) + ' (' + (r.total / 60).toFixed(2) + ' hours)';
    $('r-reg').textContent = (r.regular / 60).toFixed(2) + ' hours';
    $('r-ot').textContent = (r.overtime / 60).toFixed(2) + ' hours';
    $('r-pay').textContent = r.pay === null ? 'enter an hourly rate' : money(r.pay);
  });
  if ($('grades')) wire($('grades'), 'gr', function () {
    var w = C.weighted(rowsOf('gr').map(function (t) { return { score: val(t, 'score'), weight: val(t, 'weight') }; }));
    $('r-avg').textContent = w.average === null ? 'enter a score and weight' : pct(w.average);
    $('r-weight').textContent = pct(w.weight) + (w.weight > 100.0001 ? ' (more than 100%: check the weights)' : '');
    var fw = C.num($('fweight').value), tg = C.num($('target').value), out = $('r-need');
    if (w.average === null || fw === null || tg === null) { out.textContent = 'fill in the final exam weight and target'; return; }
    var n = C.neededFinal(w.average, fw, tg);
    if (n === null) out.textContent = 'final weight must be above 0% and at most 100%';
    else if (n <= 0) out.textContent = 'already secured, even with 0% on the final';
    else out.textContent = pct(Math.ceil(n * 100 - 1e-6) / 100) + (n > 100 ? ' (not reachable without extra credit)' : '');
  });
  if ($('debts')) wire($('debts'), 'db', function () {
    var names = [], ds = [], bad = false;
    rowsOf('db').forEach(function (t) {
      var b = C.num(val(t, 'bal')), a = C.num(val(t, 'apr')), m = C.num(val(t, 'min'));
      if (b === null && a === null && m === null) return;
      if (b === null || b < 0 || (a !== null && a < 0) || (m !== null && m < 0)) { bad = true; return; }
      names.push(val(t, 'name') || 'Debt ' + (names.length + 1)); ds.push({ balance: b, apr: a || 0, min: m || 0 });
    });
    var x = C.num($('extra').value) || 0;
    var cell = function (id, r, f) { $(id).textContent = r && !r.never ? f(r) : r ? 'never at this payment' : ''; };
    var ok = ds.length && !bad && x >= 0;
    $('msg').textContent = bad || x < 0 ? 'Every debt needs a balance, and amounts cannot be negative.' : '';
    ['snowball', 'avalanche'].forEach(function (k) {
      var r = ok ? C.payoff(ds, x, k) : null, s = k.charAt(0);
      cell(s + '-time', r, function (q) { return span(q.months); });
      cell(s + '-int', r, function (q) { return money(q.interest); });
      cell(s + '-tot', r, function (q) { return money(q.paid); });
      cell(s + '-ord', r, function (q) { return q.order.map(function (o) { return names[o.index] + ' (month ' + o.month + ')'; }).join(', '); });
    });
  });
})();
