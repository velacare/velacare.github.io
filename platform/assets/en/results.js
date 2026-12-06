/* Plataforma Vela (demo): Resultados. A carteira com a Vela comparada a um grupo de idosos com o mesmo perfil, sem a Vela. Dados fictícios. */
window.VelaResults = (function () {
  var CAUSES = [['Heart failure', 17, 'shortness of breath, swelling'], ['COPD', 10, 'breathing flare-up'], ['Readmission after discharge', 8, 'post-discharge (30 days)'], ['Fall', 5, 'fracture, dizziness'], ['Urinary tract infection', 4, 'confusion, fever']];

  function render(app, D, toast) {
    var K = VelaKPI, Rz = K.results, C = VelaCharts;
    var rows = K.months.map(function (m, i) {
      var av = i >= K.start ? Math.round((K.cmp[i] - K.vela[i]) / 100 * K.followed) : null;
      return [m, K.vela[i], K.cmp[i], av, av == null ? null : av * K.avgCost];
    }).slice(K.start).reverse();

    app.innerHTML =
      '<header class="ph"><div><span class="eb">Results · March to November 2035</span><h1>What <em>changed</em> for your members with Vela</h1>' +
      '<p>Compared with a group of Avena seniors with the same profile who haven’t joined Vela yet</p></div>' +
      '<div class="ph-act"><button class="btn dark" id="report"><svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12.5h5M10 16h5"/></svg>Generate report</button></div></header>' +

      '<section class="kp five" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Hospitalization rate · 30 days', Rz.drop, Rz.rate + ' vs. ' + Rz.cmpRate, [['With Vela in November', Rz.rate], ['Comparison group', Rz.cmpRate], ['Before Vela (Jan and Feb)', '3.5%']]) +
      kc(2, 'Fewer hospitalizations · Nov', Rz.avoidedMonth, Rz.avoidedYear + ' since March', [['Monthly average', '5'], ['Fewer hospital days in Nov', '≈ 30'], ['Since March', Rz.avoidedYear]]) +
      kc(3, 'Less spent on hospitalizations · Nov', Rz.savedMonth, Rz.savedYear + ' since March', [['Average cost of a hospitalization', 'R$36k'], [Rz.avoidedMonth + ' hospitalizations × R$36k', Rz.savedMonth], ['Since March', Rz.savedYear]]) +
      kc(4, 'Paid to Vela · Nov', Rz.feeMonth, U().fmt(K.followed) + ' seniors monitored', [['Per senior, per month', 'R$' + K.fee], ['Since March', '≈ R$280k'], ['Billing', 'per senior monitored']]) +
      kc(5, 'Return · Nov', Rz.roi, 'less spent ÷ paid to Vela', [['Since March', Rz.roiYear], ['To break even in a month', '1 fewer hospitalization'], ['Fewer hospitalizations in Nov', Rz.avoidedMonth]]) +
      '</section>' +

      '<div class="rs-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Comparison</span><h2>30-day hospitalization rate</h2><p>With Vela vs. comparison group. The area between the lines is the drop in hospitalizations.</p></div>' +
      '<div class="lg"><span><i class="sw vela"></i>With Vela</span><span><i class="sw cmp"></i>Comparison group</span></div></div>' +
      '<div class="chart" id="line" style="height:250px"></div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Where</span><h2>Fewer hospitalizations, by cause</h2><p>Since March · ' + Rz.avoidedYear + ' total</p></div></div>' +
      '<div class="sv">' + CAUSES.map(function (c) {
        return '<div class="sv-row cz"><span>' + c[0] + '<small>' + c[2] + '</small></span><div class="sv-bar"><i style="width:' + (c[1] / CAUSES[0][1] * 100) + '%"></i></div><b>' + c[1] + '</b></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Heart failure shows the biggest difference: Vela picks up swelling and shortness of breath days earlier.</div></section>' +
      '</div>' +

      /* blocos novos: a Vela prevê bem? com quanta antecedência? e o resto do uso do plano */
      '<div class="rs-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Is the forecast right?</span><h2>November hospitalizations Vela saw coming</h2></div></div>' +
      '<div class="big"><strong>72%</strong><span>of November’s 39 hospitalizations were high or medium risk the week before</span></div>' +
      '<div class="stack-bar"><i class="s-high" style="flex:16"></i><i class="s-medium" style="flex:12"></i><i class="s-low" style="flex:11"></i></div>' +
      '<div class="sb-k"><span><i class="sq i-high"></i>high · 16</span><span><i class="sq i-medium"></i>medium · 12</span><span><i class="sq i-low"></i>low · 11</span></div>' +
      '<div class="rk-f">The 11 low-risk cases were mostly falls and accidents: events with no warning signs.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Lead time</span><h2>How early Vela notices a decline</h2></div></div>' +
      '<div class="big"><strong>4.2 <small>days</small></strong><span>on average from the first signal to the hospitalization, across the 28 Vela saw coming</span></div>' +
      '<div class="lead-rows">' + [['Change in routine (sleep, steps, bathing)', '5.1 days'], ['Speech and breathing on the call', '3.8 days'], ['Missed pharmacy refill', '6.4 days'], ['Family report', '2.2 days']].map(function (r) {
        return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Plan utilization</span><h2>Other signals vs. the comparison group</h2><p>November, per 1,000 seniors</p></div></div>' +
      '<div class="cmp-l">' + [
        ['ER visits', 46, 51, ''], ['Readmissions within 30 days of discharge', 14, 18, '%'], ['Hospital days', 128, 146, ''], ['Routine visits completed', 612, 540, '', true]
      ].map(function (r) {
        var mx = Math.max(r[1], r[2]);
        return '<div class="cmp-i"><div class="cmp-h"><span>' + r[0] + '</span><b class="' + (r[4] ? 'good' : (r[1] < r[2] ? 'good' : '')) + '">' + (r[1] > r[2] ? '+' : '−') + Math.round(Math.abs(r[1] - r[2]) / r[2] * 100) + '%</b></div>' +
          '<div class="cmp-b"><i class="v" style="width:' + (r[1] / mx * 100) + '%"></i><em>' + r[1] + r[3] + '</em></div>' +
          '<div class="cmp-b c"><i style="width:' + (r[2] / mx * 100) + '%"></i><em>' + r[2] + r[3] + '</em></div></div>';
      }).join('') + '</div>' +
      '<div class="sb-k"><span><i class="sw vela"></i>with Vela</span><span><i class="sw cmp"></i>comparison</span></div></section>' +
      '</div>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Month by month</span><h2>Fewer hospitalizations and less spent</h2><p>Average cost of a senior’s hospitalization in your member base: R$ ' + (K.avgCost / 1000) + 'k</p></div></div>' +
      '<table class="tbl in"><thead><tr><th>Month</th><th class="r">With Vela</th><th class="r">Comparison</th><th class="r">Fewer hospitalizations</th><th class="r">Less spent (estimated)</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td>' + r[0] + ' 2035</td><td class="r">' + C.num(r[1], 2).replace(/0$/, '') + '%</td><td class="r mut">' + C.num(r[2], 1) + '%</td><td class="r"><b>' + r[3] + '</b></td><td class="r">R$ ' + Math.round(r[4] / 1000) + 'k</td></tr>';
      }).join('') + '</tbody></table></section>' +
      '<p class="rs-note">How to read this: the gap to the comparison group shows what changed in your member base since Vela started. We can’t claim Vela prevented each of these hospitalizations, which is why we say “fewer hospitalizations,” not “avoided.”</p>';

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
