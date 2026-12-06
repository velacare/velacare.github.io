/* Plataforma Vela (demo): Home. O que a gestão do plano precisa ver ao abrir: risco da carteira, previsão e próximos dias. */
window.VelaHome = (function () {
  function render(app, D, toast) {
    var K = VelaKPI, C = VelaCharts, U = window.VelaUI, R = K.risk, F = K.forecast, B = K.bands, P = K.portfolio;
    var tot = R.high + R.medium + R.low;
    function pct(n) { return (n / tot * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%'; }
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
        '<div class="stl-m"><strong>' + U.fmt(n) + '</strong><div class="t"><b><i class="sq i-' + key + '"></i>Risco ' + label + ' <small>' + pct(n) + '</small></b><span>' + range + ' · <em class="' + (wk > 0 ? (key === 'low' ? 'down' : 'up') : 'down') + '">' + chg(wk) + '</em> em 7 dias</span></div></div>' +
        '<div class="kc-more"><div>' + b.drivers.map(function (d) { return '<div class="kc-row"><span>' + d[0] + '</span><b>' + d[1] + '</b></div>'; }).join('') +
        '<button class="kc-row ask" data-ask="' + key + '"><span>Converse com a Vela sobre como cuidar melhor desta faixa</span><b>Perguntar ↗</b></button></div></div></div>';
    }

    app.innerHTML =
      '<header class="ph"><div><span class="eb">Seu plano de saúde · Cuidado em Casa · ' + D.city + '</span>' +
      '<h1>Como está a <em>carteira</em> hoje</h1><p>' + D.today.label + ' · ' + U.fmt(K.followed) + ' idosos acompanhados pela Vela</p></div>' +
      '<div class="ph-act"><span class="ph-meta"><i></i>Atualizado às 09:40</span>' +
      '<button class="btn dark" id="report"><svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12.5h5M10 16h5"/></svg>Gerar relatório</button></div></header>' +

      /* números principais, em colunas de vidro */
      '<section class="kp" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Idosos acompanhados', U.fmt(K.followed), '', '<em>+' + K.newMonth + '</em> no mês', C.spark(followSpark, '#6c675f', 84, 28),
        [['Moram sozinhos', U.fmt(P.alone)], ['Em pós-alta de 30 dias', P.postDischarge], ['Internados hoje', P.hospitalized]]) +
      kc(2, 'Em risco alto', R.high, pct(R.high), '<em class="up">+' + R.wk.high + '</em> em 7 dias', C.spark(K.riskSpark, '#ae3a4e', 84, 28),
        [['Entraram no risco alto', K.highWeek.in], ['Saíram do risco alto', K.highWeek.out], ['Já com consulta ou visita marcada', K.highWeek.withCare + ' de ' + R.high]], 'hot') +
      kc(3, 'Internações · 7 dias', F.week, 'faixa ' + F.weekRange, 'pico qui e sex, com o calor', C.spark(K.forecastSpark, '#72246e', 84, 28),
        [['Vêm dos idosos de risco alto', F.fromHigh + '%'], ['Em 7 dias normais seriam', '9'], ['Próximos 30 dias', F.month + ' (' + F.monthRange + ')']]) +
      kc(4, 'Precisam da equipe hoje', K.team.today, '', 'de ' + K.ops24.changes + ' mudanças percebidas', C.spark(K.team.spark, '#6c675f', 84, 28),
        [['Resolvidas pela Vela em 24 h', K.ops24.solved + ' de ' + K.ops24.changes], ['Tempo até a equipe assumir', K.team.takeover], ['Últimos 30 dias', K.team.month + ' casos']]) +
      '</section>' +

      /* previsão + risco */
      '<div class="hm-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Previsão</span><h2>Internações esperadas nos próximos 14 dias</h2><p>Cada coluna é a média de internações que a Vela espera naquele dia, somando toda a carteira</p></div></div>' +
      '<p class="fc-take">Nos próximos 7 dias a Vela espera <b>' + F.week + ' internações</b>, uma a mais que numa semana normal. O calor de <b>quinta e sexta</b> concentra o pico.</p>' +
      '<div class="fc-stats">' +
      '<div><span>Próximos 7 dias</span><b>' + F.week + '</b><small>faixa ' + F.weekRange + '</small></div>' +
      '<div><span>Próximos 14 dias</span><b>' + F.two + '</b><small>faixa ' + F.twoRange + '</small></div>' +
      '<div><span>Próximos 30 dias</span><b>' + F.month + '</b><small>faixa ' + F.monthRange + '</small></div>' +
      '<div><span>Vêm do risco alto</span><b>' + F.fromHigh + '%</b><small>' + R.high + ' de ' + U.fmt(K.followed) + ' idosos</small></div>' +
      '</div>' +
      '<div class="chart fc-box" id="fc"></div>' +
      '<div class="box-f"><span class="lgk"><i class="k-col"></i>média esperada no dia</span><span class="lgk"><i class="k-hot"></i>dias de calor</span><span class="lgk"><i class="k-wh"></i>quanto pode variar</span><span class="lgk"><i class="k-norm"></i>um dia normal: ' + VelaCharts.num(F.normal, 1) + '</span></div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Risco da carteira</span><h2>Chance de internação em 30 dias</h2><p>Passe o mouse em cada faixa para ver o motivo e o cuidado</p></div></div>' +
      '<div class="rk-bar">' + [['high', R.high], ['medium', R.medium], ['low', R.low]].map(function (s) {
        return '<i class="s-' + s[0] + '" style="flex:' + Math.max(s[1] / tot * 100, 2.6) + '"></i>';
      }).join('') + '</div>' +
      '<div class="sta" id="sta">' +
      layer('high', 'alto', '40% ou mais', R.high, R.wk.high) +
      layer('medium', 'médio', '20 a 39%', R.medium, R.wk.medium) +
      layer('low', 'baixo', 'abaixo de 20%', R.low, R.wk.low) +
      '</div><div class="rk-f">Na semana, <b class="up">' + R.up + '</b> idosos subiram de faixa e <b class="down">' + R.down + '</b> desceram.</div>' +
      '</section></div>' +

      /* equipe, operação, próximos dias */
      '<div class="hm-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Exceções</span><h2>Precisam da equipe</h2><p>Casos que a Vela não resolve sozinha</p></div></div>' +
      '<div class="tm-top"><b>' + K.team.today + '</b><div><span>hoje</span><small>' + K.team.month + ' nos últimos 30 dias</small></div></div>' +
      '<div class="sv-t">Principais motivos · 30 dias</div>' +
      '<div class="sv">' + K.team.reasons.map(function (r) {
        return '<div class="sv-row w"><span>' + r[0] + '</span><div class="sv-bar"><i class="n" style="width:' + (r[1] / maxReason * 100) + '%"></i></div><b>' + Math.round(r[1] / K.team.month * 100) + '%</b></div>';
      }).join('') + '</div>' +
      '<button class="lnk solo" id="team">Ver os ' + K.team.today + ' casos de hoje <span class="arr">↗</span></button></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Operação · 24 horas</span><h2>O que a Vela fez sozinha</h2><p>Tempo até a primeira ação: ' + K.ops24.firstAction + '</p></div></div>' +
      '<div class="flow">' +
      '<div><b>' + U.fmt(K.ops24.talks) + '</b><span>conversas com idosos</span></div><i></i>' +
      '<div><b>' + K.ops24.changes + '</b><span>mudanças percebidas</span></div><i></i>' +
      '<div class="ok"><b>' + K.ops24.solved + '</b><span>resolvidas pela Vela</span></div><i></i>' +
      '<div class="tm"><b>' + K.ops24.team + '</b><span>para a equipe</span></div>' +
      '</div>' +
      '<div class="sv-t">Como a Vela resolveu</div>' +
      '<div class="sv">' + K.ops24.how.map(function (s) {
        return '<div class="sv-row"><span>' + s[0] + '</span><div class="sv-bar"><i style="width:' + (s[1] / maxHow * 100) + '%"></i></div><b>' + s[1] + '</b></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Próximos dias</span><h2>O que pode mudar o risco</h2><p>E o que a Vela já preparou</p></div></div>' +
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
      b.addEventListener('click', function (e) { e.stopPropagation(); VelaCopilot.ask('Como podemos cuidar melhor dos ' + R2[b.dataset.ask] + ' idosos de risco ' + { high: 'alto', medium: 'médio', low: 'baixo' }[b.dataset.ask] + '?'); });
    });
    app.querySelector('#report').addEventListener('click', function () { location.hash = '#/relatorio'; });
    app.querySelector('#team').addEventListener('click', function () { toast('Demonstração: abriria a fila da equipe com os 3 casos de hoje.'); });
  }

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { var el = document.getElementById('fc'); if (el) VelaCharts.forecast(el); }, 120);
  });

  return { render: render };
})();
