/* Plataforma Vela (demo): Home. O que a gestão do plano precisa ver ao abrir: risco da carteira, previsão e próximos dias. */
window.VelaHome = (function () {
  function render(app, D, toast) {
    var K = VelaKPI, C = VelaCharts, U = window.VelaUI, R = K.risk, F = K.forecast, B = K.bands, P = K.portfolio;
    var tot = R.high + R.medium + R.low;
    function pct(n) { return (n / tot * 100).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%'; }
    function chg(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
    function rows(list) { return '<div class="kc-more"><div>' + list.map(function (r) { return '<div class="kc-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div></div>'; }
    var followSpark = [1274, 1277, 1281, 1283, 1286, 1290, 1292, 1295, 1298, 1301, 1303, 1306, 1309, 1312];
    var maxReason = K.team.reasons[0][1], maxHow = K.ops24.how[0][1];

    function kc(i, label, value, small, sub, spark, more, cls) {
      return '<div class="kc' + (cls ? ' ' + cls : '') + '"><span class="kc-sheen"></span>' +
        '<div class="kc-top"><span class="kc-l">' + label + '</span><span class="kc-i">0' + i + '</span></div>' +
        '<div class="kc-v"><strong>' + value + '</strong>' + (small ? '<small>' + small + '</small>' : '') + '</div>' +
        '<div class="kc-s"><span>' + sub + '</span>' + spark + '</div>' + rows(more) + '</div>';
    }
    function layer(key, label, range, n, wk) {
      var b = B[key];
      return '<div class="stl l-' + key + '"><span class="kc-sheen"></span>' +
        '<div class="stl-m"><strong>' + U.fmt(n) + '</strong><div class="t"><b><i class="sq i-' + key + '"></i>' + label + ' risk <small>' + pct(n) + '</small></b><span>' + range + ' · <em class="' + (wk > 0 ? (key === 'low' ? 'down' : 'up') : 'down') + '">' + chg(wk) + '</em> in 7 days</span></div></div>' +
        '<div class="kc-more"><div>' + b.drivers.map(function (d) { return '<div class="kc-row"><span>' + d[0] + '</span><b>' + d[1] + '</b></div>'; }).join('') +
        '<button class="kc-row ask" data-ask="' + key + '"><span>Ask Vela how to better care for this group</span><b>Ask ↗</b></button></div></div></div>';
    }

    app.innerHTML =
      '<header class="ph"><div><span class="eb">Your health plan · Care at Home · ' + D.city + '</span>' +
      '<h1>How your <em>members</em> are doing today</h1><p>' + D.today.label + ' · ' + U.fmt(K.followed) + ' seniors monitored by Vela</p></div>' +
      '<div class="ph-act"><span class="ph-meta"><i></i>Updated at 09:40</span>' +
      '<button class="btn dark" id="report"><svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12.5h5M10 16h5"/></svg>Generate report</button></div></header>' +

      /* números principais, em colunas de vidro */
      '<section class="kp" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Seniors monitored', U.fmt(K.followed), '', '<em>+' + K.newMonth + '</em> this month', C.spark(followSpark, '#6c675f', 84, 28),
        [['Live alone', U.fmt(P.alone)], ['Post-discharge (30 days)', P.postDischarge], ['In the hospital today', P.hospitalized]]) +
      kc(2, 'High risk', R.high, pct(R.high), '<em class="up">+' + R.wk.high + '</em> in 7 days', C.spark(K.riskSpark, '#ae3a4e', 84, 28),
        [['Moved into high risk', K.highWeek.in], ['Moved out of high risk', K.highWeek.out], ['Visit or appointment already booked', K.highWeek.withCare + ' of ' + R.high]], 'hot') +
      kc(3, 'Expected hospitalizations · 7 days', F.week, 'range ' + F.weekRange, 'heat drives a peak on Thu and Fri', C.spark(K.forecastSpark, '#72246e', 84, 28),
        [['From high-risk seniors', F.fromHigh + '%'], ['In a normal week', '9'], ['Next 30 days', F.month + ' (' + F.monthRange + ')']]) +
      kc(4, 'Need the team today', K.team.today, '', 'of ' + K.ops24.changes + ' changes noticed', C.spark(K.team.spark, '#6c675f', 84, 28),
        [['Handled by Vela in 24 h', K.ops24.solved + ' of ' + K.ops24.changes], ['Time for the team to take over', K.team.takeover], ['Last 30 days', K.team.month + ' cases']]) +
      '</section>' +

      /* previsão + risco */
      '<div class="hm-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Forecast</span><h2>Expected hospitalizations, next 14 days</h2><p>Each column is the average number of hospitalizations Vela expects that day, across all your members</p></div></div>' +
      '<p class="fc-take">Over the next 7 days, Vela expects <b>' + F.week + ' hospitalizations</b>, one more than in a normal week. The heat on <b>Thursday and Friday</b> drives the peak.</p>' +
      '<div class="fc-stats">' +
      '<div><span>Next 7 days</span><b>' + F.week + '</b><small>range ' + F.weekRange + '</small></div>' +
      '<div><span>Next 14 days</span><b>' + F.two + '</b><small>range ' + F.twoRange + '</small></div>' +
      '<div><span>Next 30 days</span><b>' + F.month + '</b><small>range ' + F.monthRange + '</small></div>' +
      '<div><span>From high risk</span><b>' + F.fromHigh + '%</b><small>' + R.high + ' of ' + U.fmt(K.followed) + ' seniors</small></div>' +
      '</div>' +
      '<div class="chart fc-box" id="fc"></div>' +
      '<div class="box-f"><span class="lgk"><i class="k-col"></i>expected average for the day</span><span class="lgk"><i class="k-hot"></i>heat days</span><span class="lgk"><i class="k-wh"></i>possible range</span><span class="lgk"><i class="k-norm"></i>a normal day: ' + VelaCharts.num(F.normal, 1) + '</span></div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Member risk</span><h2>30-day hospitalization risk</h2><p>Hover over each band to see what drives it and how Vela cares for it</p></div></div>' +
      '<div class="rk-bar">' + [['high', R.high], ['medium', R.medium], ['low', R.low]].map(function (s) {
        return '<i class="s-' + s[0] + '" style="flex:' + Math.max(s[1] / tot * 100, 2.6) + '"></i>';
      }).join('') + '</div>' +
      '<div class="sta" id="sta">' +
      layer('high', 'High', '40% or higher', R.high, R.wk.high) +
      layer('medium', 'Medium', '20–39%', R.medium, R.wk.medium) +
      layer('low', 'Low', 'below 20%', R.low, R.wk.low) +
      '</div><div class="rk-f">This week, <b class="up">' + R.up + '</b> seniors moved up a band and <b class="down">' + R.down + '</b> moved down.</div>' +
      '</section></div>' +

      /* equipe, operação, próximos dias */
      '<div class="hm-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Exceptions</span><h2>Need the team</h2><p>Cases Vela can’t handle on its own</p></div></div>' +
      '<div class="tm-top"><b>' + K.team.today + '</b><div><span>today</span><small>' + K.team.month + ' in the last 30 days</small></div></div>' +
      '<div class="sv-t">Top reasons · 30 days</div>' +
      '<div class="sv">' + K.team.reasons.map(function (r) {
        return '<div class="sv-row w"><span>' + r[0] + '</span><div class="sv-bar"><i class="n" style="width:' + (r[1] / maxReason * 100) + '%"></i></div><b>' + Math.round(r[1] / K.team.month * 100) + '%</b></div>';
      }).join('') + '</div>' +
      '<button class="lnk solo" id="team">See today’s ' + K.team.today + ' cases <span class="arr">↗</span></button></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Operations · 24 hours</span><h2>What Vela handled on its own</h2><p>Time to first action: ' + K.ops24.firstAction + '</p></div></div>' +
      '<div class="flow">' +
      '<div><b>' + U.fmt(K.ops24.talks) + '</b><span>conversations with seniors</span></div><i></i>' +
      '<div><b>' + K.ops24.changes + '</b><span>changes noticed</span></div><i></i>' +
      '<div class="ok"><b>' + K.ops24.solved + '</b><span>handled by Vela</span></div><i></i>' +
      '<div class="tm"><b>' + K.ops24.team + '</b><span>sent to the team</span></div>' +
      '</div>' +
      '<div class="sv-t">How Vela handled it</div>' +
      '<div class="sv">' + K.ops24.how.map(function (s) {
        return '<div class="sv-row"><span>' + s[0] + '</span><div class="sv-bar"><i style="width:' + (s[1] / maxHow * 100) + '%"></i></div><b>' + s[1] + '</b></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Next few days</span><h2>What could change the risk</h2><p>And what Vela has already set up</p></div></div>' +
      '<div class="up-l">' + K.upcoming.map(function (u) {
        return '<div class="up-i t-' + u.tone + '"><div class="up-d"><b>' + u.when + '</b><span>' + u.date + '</span></div>' +
          '<div class="up-b"><b>' + u.title + '</b><p>' + u.text + '</p><span class="up-tag">' + u.tag + '</span></div></div>';
      }).join('') + '</div></section>' +
      '</div>';

    C.forecast(app.querySelector('#fc'));
    VelaLayers(app.querySelector('#kp'), '.kc', 1);
    VelaLayers(app.querySelector('#sta'), '.stl', 0);
    var R2 = { high: R.high, medium: R.medium, low: U.fmt(R.low) };
    app.querySelectorAll('[data-ask]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); VelaCopilot.ask('How can we better care for the ' + R2[b.dataset.ask] + ' ' + { high: 'high', medium: 'medium', low: 'low' }[b.dataset.ask] + '-risk seniors?'); });
    });
    app.querySelector('#report').addEventListener('click', function () { location.hash = '#/relatorio'; });
    app.querySelector('#team').addEventListener('click', function () { toast('Demo: this would open the team queue with today’s 3 cases.'); });
  }

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { var el = document.getElementById('fc'); if (el) VelaCharts.forecast(el); }, 120);
  });

  return { render: render };
})();
