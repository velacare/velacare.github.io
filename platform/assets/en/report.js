/* Plataforma Vela (demo): relatório mensal de uma página, para imprimir ou compartilhar. Dados fictícios. */
window.VelaReport = (function () {
  var el = null;

  function close() {
    if (!el) return;
    el.remove(); el = null; document.body.classList.remove('rp-open');
    if (location.hash.indexOf('#/relatorio') === 0) history.replaceState(null, '', '#/');
  }

  function open(D, toast) {
    if (el) return;
    var K = VelaKPI, Rz = K.results, R = K.risk, M = K.month, F = K.forecast, U = window.VelaUI;
    var tot = R.high + R.medium + R.low;
    function pct(n) { return (n / tot * 100).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%'; }

    el = document.createElement('div');
    el.className = 'rp-overlay';
    el.innerHTML =
      '<div class="rp-bar"><span>Monthly report · one page</span><div>' +
      '<button class="btn" id="rp-copy"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>Copy link</button>' +
      '<button class="btn dark" id="rp-print"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>Download PDF</button>' +
      '<button class="btn" id="rp-close" aria-label="Close">✕</button></div></div>' +

      '<article class="rp-page">' +
      '<header class="rp-h"><div class="rp-brand"><div class="plan-mark pm-empty"></div>' +
      '<div><b>Your health plan</b><span class="rp-pw">Care at Home · powered by <svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg></span></div></div>' +
      '<div class="rp-when"><b>Monthly report</b><span>' + M.name.charAt(0).toUpperCase() + M.name.slice(1) + '</span></div></header>' +

      '<h1>Your senior members on <em>one page</em></h1>' +
      '<p class="rp-lead">In November, the hospitalization rate for the ' + U.fmt(K.followed) + ' seniors Vela monitors was <b>' + Rz.rate + '</b>, vs. ' + Rz.cmpRate +
      ' in the comparison group (' + Rz.drop + '). That’s <b>' + Rz.avoidedMonth + ' fewer hospitalizations</b> and about <b>' + Rz.savedMonth + '</b> less spent on hospital care this month.</p>' +

      '<section class="rp-kpis">' +
      '<div><span>Seniors monitored</span><b>' + U.fmt(K.followed) + '</b><small>+' + K.newMonth + ' this month</small></div>' +
      '<div><span>Hospitalization rate</span><b>' + Rz.rate + '</b><small>comparison: ' + Rz.cmpRate + '</small></div>' +
      '<div><span>Fewer hospitalizations</span><b>' + Rz.avoidedMonth + '</b><small>' + Rz.avoidedYear + ' since March</small></div>' +
      '<div><span>Less spent</span><b>' + Rz.savedMonth + '</b><small>' + Rz.roi + ' return on Vela</small></div>' +
      '</section>' +

      '<section class="rp-sec"><div class="rp-t">30-day hospitalization rate · with Vela vs. comparison group</div><div id="rp-line"></div></section>' +

      '<section class="rp-2">' +
      '<div><div class="rp-t">Member risk today</div>' +
      '<div class="rp-stack"><i class="s-high" style="flex:' + R.high + '"></i><i class="s-medium" style="flex:' + R.medium + '"></i><i class="s-low" style="flex:' + R.low + '"></i></div>' +
      '<div class="rp-rows">' +
      '<div><span><i class="sq i-high"></i>High · 40% or higher</span><b>' + R.high + '</b><em>' + pct(R.high) + '</em></div>' +
      '<div><span><i class="sq i-medium"></i>Medium · 20–39%</span><b>' + R.medium + '</b><em>' + pct(R.medium) + '</em></div>' +
      '<div><span><i class="sq i-low"></i>Low · below 20%</span><b>' + U.fmt(R.low) + '</b><em>' + pct(R.low) + '</em></div>' +
      '</div></div>' +
      '<div><div class="rp-t">Operations this month</div><div class="rp-rows">' +
      '<div><span>Conversations with seniors</span><b>' + M.talks + '</b></div>' +
      '<div><span>Changes noticed</span><b>' + M.changes + '</b></div>' +
      '<div><span>Handled by Vela, without the team</span><b>' + M.solvedPct + '</b></div>' +
      '<div><span>Sent to the plan’s team</span><b>' + M.team + '</b></div>' +
      '<div><span>Average time to first action</span><b>' + M.firstAction + '</b></div>' +
      '</div></div></section>' +

      '<section class="rp-sec"><div class="rp-t">Next 30 days</div>' +
      '<p class="rp-p"><b>' + F.month + ' hospitalizations forecast</b> (range ' + F.monthRange + '), ' + F.fromHigh + '% of them among the ' + R.high + ' high-risk seniors. ' +
      'Heat wave on Dec 6–7: 418 hydration calls scheduled. Network on a reduced schedule Dec 24–Jan 1: Vela will move up appointments for 63 seniors.</p></section>' +

      '<section class="rp-sec"><div class="rp-t">Highlights</div><ul class="rp-ul">' +
      '<li>72% of November’s hospitalizations were among seniors at high or medium risk the week before. On average, Vela noticed the decline 4.2 days ahead.</li>' +
      '<li>Vela handled 92% of the changes it noticed on its own, through calls, reminders, pharmacy deliveries, or video visits.</li>' +
      '<li>The top reason for sending a case to the team was a senior who couldn’t be reached (31%). Vela suggests adding a neighbor as a backup contact.</li>' +
      '</ul></section>' +

      '<footer class="rp-f"><span>Generated by Vela on Dec 5, 2035, at 09:40</span><span>Comparison: seniors with the same profile in your member base who don’t use Vela · average hospitalization cost: R$36k</span></footer>' +
      '</article>';

    document.body.appendChild(el);
    document.body.classList.add('rp-open');
    VelaCharts.line(el.querySelector('#rp-line'), { width: 640, height: 190, interactive: false });

    el.querySelector('#rp-close').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    el.querySelector('#rp-print').addEventListener('click', function () { window.print(); });
    el.querySelector('#rp-copy').addEventListener('click', function () {
      var url = location.origin + location.pathname + '#/relatorio';
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(
        function () { toast('Report link copied.'); },
        function () { toast('Link: ' + url); });
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#/relatorio') !== 0) close(); });

  return { open: open, close: close };
})();
