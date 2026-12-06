/* Plataforma Vela (demo): Resultados. A carteira com a Vela comparada a um grupo de idosos com o mesmo perfil, sem a Vela. Dados fictícios. */
window.VelaResults = (function () {
  var CAUSES = [['Insuficiência cardíaca', 17, 'falta de ar, inchaço'], ['DPOC', 10, 'crise respiratória'], ['Volta ao hospital após alta', 8, 'pós-alta de 30 dias'], ['Queda', 5, 'fratura, tontura'], ['Infecção urinária', 4, 'confusão, febre']];

  function render(app, D, toast) {
    var K = VelaKPI, Rz = K.results, C = VelaCharts;
    var rows = K.months.map(function (m, i) {
      var av = i >= K.start ? Math.round((K.cmp[i] - K.vela[i]) / 100 * K.followed) : null;
      return [m, K.vela[i], K.cmp[i], av, av == null ? null : av * K.avgCost];
    }).slice(K.start).reverse();

    app.innerHTML =
      '<header class="ph"><div><span class="eb">Resultados · março a novembro de 2035</span><h1>Como a carteira <em>mudou</em> com a Vela</h1>' +
      '<p>Comparada a um grupo de idosos da Avena com o mesmo perfil, que ainda não entrou na Vela</p></div>' +
      '<div class="ph-act"><button class="btn dark" id="report"><svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12.5h5M10 16h5"/></svg>Gerar relatório</button></div></header>' +

      '<section class="kp five" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Taxa de internação · 30 dias', Rz.drop, Rz.rate + ' contra ' + Rz.cmpRate, [['Com a Vela em novembro', Rz.rate], ['Grupo de comparação', Rz.cmpRate], ['Antes da Vela (jan e fev)', '3,5%']]) +
      kc(2, 'Internações a menos · nov', Rz.avoidedMonth, Rz.avoidedYear + ' desde março', [['Média por mês', '5'], ['Dias de hospital a menos em nov', '≈ 30'], ['Desde março', Rz.avoidedYear]]) +
      kc(3, 'Gasto a menos com internação · nov', Rz.savedMonth, Rz.savedYear + ' desde março', [['Custo médio de uma internação', 'R$ 36 mil'], [Rz.avoidedMonth + ' internações × R$ 36 mil', Rz.savedMonth], ['Desde março', Rz.savedYear]]) +
      kc(4, 'Pago à Vela · nov', Rz.feeMonth, U().fmt(K.followed) + ' idosos acompanhados', [['Por idoso, por mês', 'R$ ' + K.fee], ['Desde março', '≈ R$ 280 mil'], ['Cobrança', 'por idoso acompanhado']]) +
      kc(5, 'Retorno · nov', Rz.roi, 'gasto a menos ÷ pago à Vela', [['Desde março', Rz.roiYear], ['Para empatar no mês', '1 internação a menos'], ['Internações a menos em nov', Rz.avoidedMonth]]) +
      '</section>' +

      '<div class="rs-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Comparação</span><h2>Taxa de internação em 30 dias</h2><p>Com a Vela × grupo de comparação. A área entre as linhas são as internações a menos.</p></div>' +
      '<div class="lg"><span><i class="sw vela"></i>Com a Vela</span><span><i class="sw cmp"></i>Grupo de comparação</span></div></div>' +
      '<div class="chart" id="line" style="height:250px"></div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Onde</span><h2>Internações a menos, por causa</h2><p>Desde março · ' + Rz.avoidedYear + ' no total</p></div></div>' +
      '<div class="sv">' + CAUSES.map(function (c) {
        return '<div class="sv-row cz"><span>' + c[0] + '<small>' + c[2] + '</small></span><div class="sv-bar"><i style="width:' + (c[1] / CAUSES[0][1] * 100) + '%"></i></div><b>' + c[1] + '</b></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Insuficiência cardíaca concentra a maior diferença: a Vela percebe inchaço e falta de ar dias antes.</div></section>' +
      '</div>' +

      /* blocos novos: a Vela prevê bem? com quanta antecedência? e o resto do uso do plano */
      '<div class="rs-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">A previsão acerta?</span><h2>Internações de novembro que a Vela viu antes</h2></div></div>' +
      '<div class="big"><strong>72%</strong><span>das 39 internações de novembro estavam em risco alto ou médio na semana anterior</span></div>' +
      '<div class="stack-bar"><i class="s-high" style="flex:16"></i><i class="s-medium" style="flex:12"></i><i class="s-low" style="flex:11"></i></div>' +
      '<div class="sb-k"><span><i class="sq i-high"></i>alto · 16</span><span><i class="sq i-medium"></i>médio · 12</span><span><i class="sq i-low"></i>baixo · 11</span></div>' +
      '<div class="rk-f">As 11 de risco baixo foram, em geral, quedas e acidentes: eventos sem sinal antes.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Antecedência</span><h2>Quanto antes a Vela percebe a piora</h2></div></div>' +
      '<div class="big"><strong>4,2 <small>dias</small></strong><span>em média, entre o primeiro sinal e a internação, nas 28 que a Vela viu antes</span></div>' +
      '<div class="lead-rows">' + [['Mudança na rotina (sono, passos, banho)', '5,1 dias'], ['Fala e fôlego na ligação', '3,8 dias'], ['Remédio em falta na farmácia', '6,4 dias'], ['Relato da família', '2,2 dias']].map(function (r) {
        return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Uso do plano</span><h2>Outros sinais, contra a comparação</h2><p>Novembro, por 1.000 idosos</p></div></div>' +
      '<div class="cmp-l">' + [
        ['Idas ao pronto-socorro', 46, 51, ''], ['Volta ao hospital em 30 dias após alta', 14, 18, '%'], ['Dias internados', 128, 146, ''], ['Consultas de rotina feitas', 612, 540, '', true]
      ].map(function (r) {
        var mx = Math.max(r[1], r[2]);
        return '<div class="cmp-i"><div class="cmp-h"><span>' + r[0] + '</span><b class="' + (r[4] ? 'good' : (r[1] < r[2] ? 'good' : '')) + '">' + (r[1] > r[2] ? '+' : '−') + Math.round(Math.abs(r[1] - r[2]) / r[2] * 100) + '%</b></div>' +
          '<div class="cmp-b"><i class="v" style="width:' + (r[1] / mx * 100) + '%"></i><em>' + r[1] + r[3] + '</em></div>' +
          '<div class="cmp-b c"><i style="width:' + (r[2] / mx * 100) + '%"></i><em>' + r[2] + r[3] + '</em></div></div>';
      }).join('') + '</div>' +
      '<div class="sb-k"><span><i class="sw vela"></i>com a Vela</span><span><i class="sw cmp"></i>comparação</span></div></section>' +
      '</div>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Mês a mês</span><h2>Internações e gasto a menos</h2><p>Custo médio de uma internação de idoso na carteira: R$ ' + (K.avgCost / 1000) + ' mil</p></div></div>' +
      '<table class="tbl in"><thead><tr><th>Mês</th><th class="r">Com a Vela</th><th class="r">Comparação</th><th class="r">Internações a menos</th><th class="r">Gasto a menos (estimado)</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td>' + r[0] + ' 2035</td><td class="r">' + C.num(r[1], 2).replace(/0$/, '') + '%</td><td class="r mut">' + C.num(r[2], 1) + '%</td><td class="r"><b>' + r[3] + '</b></td><td class="r">R$ ' + Math.round(r[4] / 1000) + ' mil</td></tr>';
      }).join('') + '</tbody></table></section>' +
      '<p class="rs-note">Como ler: a diferença para o grupo de comparação mostra o que mudou na carteira desde que a Vela entrou. Não dá para garantir que cada internação a menos foi evitada pela Vela; por isso falamos em internações a menos, e não em evitadas.</p>';

    C.line(app.querySelector('#line'), { height: 250 });
    VelaLayers(app.querySelector('#kp'), '.kc', 0);
    app.querySelector('#report').addEventListener('click', function () { location.hash = '#/relatorio'; });
  }
  function U() { return window.VelaUI; }
  function kc(i, label, value, sub, more) {
    return '<div class="kc"><span class="kc-sheen"></span><div class="kc-top"><span class="kc-l">' + label + '</span><span class="kc-i">0' + i + '</span></div>' +
      '<div class="kc-v"><strong>' + value + '</strong></div><div class="kc-s"><span>' + sub + '</span></div>' +
      '<div class="kc-more"><div>' + more.map(function (r) { return '<div class="kc-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div></div></div>';
  }

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { var el = document.getElementById('line'); if (el && document.body.dataset.page === 'resultados') VelaCharts.line(el, { height: 250 }); }, 120);
  });
  return { render: render };
})();
