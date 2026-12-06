/* Plataforma Vela (demo): números da carteira usados em várias telas + gráficos em SVG. Dados fictícios. */
window.VelaKPI = {
  followed: 1312, newMonth: 38,
  portfolio: { alone: 402, postDischarge: 64, hospitalized: 7, replied: '96%' },
  highWeek: { in: 9, out: 4, withCare: 27 },
  bands: {
    high: { care: 'Ligação diária, teleconsulta em até 24 h e família avisada', drivers: [['Remédio em falta ou atrasado', 11], ['Rotina mudou (sono, banho, passos)', 9], ['Pós-alta recente', 7], ['Calor e mora sozinho', 5]] },
    medium: { care: 'Ligação 3 vezes por semana e revisão de remédios', drivers: [['Pressão ou glicemia fora do normal', 41], ['Rotina mudou', 37], ['Remédio atrasado', 33], ['Pós-alta', 28]] },
    low: { care: 'Bom-dia diário no WhatsApp e ligação semanal', drivers: [['Responderam a Vela esta semana', '96%'], ['Sem mudança em 30 dias', '1.018'], ['Com relógio ou celular ligados', '74%']] }
  },
  risk: { high: 32, medium: 139, low: 1141, wk: { high: 5, medium: -4, low: 9 }, up: 46, down: 61 },
  riskSpark: [26, 27, 27, 28, 26, 27, 27, 28, 29, 30, 31, 30, 31, 32],
  /* previsão de internações por dia, a partir de amanhã */
  forecast: {
    days: ['qui 6', 'sex 7', 'sáb 8', 'dom 9', 'seg 10', 'ter 11', 'qua 12', 'qui 13', 'sex 14', 'sáb 15', 'dom 16', 'seg 17', 'ter 18', 'qua 19'],
    v: [1.9, 2.1, 1.7, 1.2, 1.1, 1.1, 1.2, 1.2, 1.1, 1.1, 1.2, 1.3, 1.3, 1.5],
    heat: [0, 1], normal: 1.3,
    week: 10, weekRange: '7 a 14', two: 19, twoRange: '14 a 25', fromHigh: 58, month: 41, monthRange: '33 a 50'
  },
  forecastSpark: [8.6, 8.5, 8.8, 8.7, 8.5, 8.9, 9.0, 8.8, 9.1, 9.4, 9.6, 9.5, 9.9, 10.3],
  team: { today: 3, takeover: '22 min', spark: [4, 2, 3, 5, 3, 2, 4, 3, 2, 3, 4, 2, 3, 3], month: 87,
    reasons: [['Sem contato com o idoso', 27], ['Piora apesar do cuidado', 24], ['Recusou a orientação', 19], ['Fora das regras de cuidado', 17]] },
  ops24: { talks: 1240, changes: 38, solved: 35, team: 3, firstAction: '14 min',
    how: [['Orientação na ligação', 12], ['Lembrete de remédio', 9], ['Entrega de farmácia', 6], ['Teleconsulta agendada', 4], ['Família avisada', 4]] },
  upcoming: [
    { when: 'Amanhã', date: 'qui 6 dez', tone: 'medium', title: 'Onda de calor, 34 °C', text: '418 idosos com diurético ou que moram sozinhos recebem ligação de hidratação entre 14h e 17h.', tag: 'Programado pela Vela' },
    { when: 'Até segunda', date: '6 a 10 dez', tone: 'neutral', title: '5 altas hospitalares previstas', text: '7 idosos da carteira estão internados hoje. Quem receber alta entra no pós-alta de 30 dias.', tag: 'Programado pela Vela' },
    { when: 'Fim de ano', date: '24 dez a 1 jan', tone: 'high', title: 'Rede com agenda reduzida', text: 'A Vela vai antecipar consultas de 63 idosos de risco alto e médio para antes do dia 22.', tag: 'Precisa de agenda na rede' }
  ],
  /* resultados */
  months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov'],
  vela: [3.5, 3.4, 3.35, 3.3, 3.25, 3.2, 3.15, 3.1, 3.05, 3.0, 3.0],
  cmp: [3.5, 3.6, 3.4, 3.5, 3.6, 3.7, 3.8, 3.5, 3.4, 3.3, 3.4],
  start: 2, avgCost: 36000, fee: 25,
  results: { rate: '3,0%', cmpRate: '3,4%', drop: '−12%', avoidedMonth: 5, avoidedYear: 44, savedMonth: 'R$ 180 mil', savedYear: 'R$ 1,6 mi', feeMonth: 'R$ 32,8 mil', roi: '5,5x', roiYear: '5,7x' },
  month: { name: 'novembro de 2035', talks: '37.200', changes: '1.090', solvedPct: '92%', team: 87, firstAction: '16 min' }
};

window.VelaCharts = (function () {
  function num(v, f) { return v.toLocaleString('pt-BR', { minimumFractionDigits: f, maximumFractionDigits: f }); }

  /* linha pequena, sem eixos */
  function spark(v, color, w, h) {
    w = w || 120; h = h || 34;
    var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), r = (hi - lo) || 1;
    function x(i) { return 2 + i * (w - 6) / (v.length - 1); }
    function y(a) { return 3 + (h - 6) * (1 - (a - lo) / r); }
    var d = v.map(function (a, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(a).toFixed(1); }).join('');
    var L = v.length - 1;
    return '<svg class="spk" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<path d="' + d + 'L' + x(L).toFixed(1) + ' ' + h + 'L' + x(0) + ' ' + h + 'Z" fill="' + color + '" opacity=".08"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + x(L) + '" cy="' + y(v[L]) + '" r="3.5" fill="' + color + '" stroke="#fff" stroke-width="2"/></svg>';
  }

  /* rosca com vão de 2px entre as fatias */
  function donut(segs, size, label, sub) {
    size = size || 176; var r = size / 2 - 12, c = 2 * Math.PI * r, tot = 0, off = 0, gap = 2.5;
    segs.forEach(function (s) { tot += s.v; });
    var out = '<div class="donut" style="width:' + size + 'px;height:' + size + 'px"><svg width="' + size + '" height="' + size + '">';
    out += '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#f1f0ec" stroke-width="16"/>';
    segs.forEach(function (s) {
      var len = Math.max(c * s.v / tot - gap, 3);
      out += '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="16" ' +
        'stroke-dasharray="' + len.toFixed(1) + ' ' + c.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"><title>' + s.label + ': ' + s.v.toLocaleString('pt-BR') + '</title></circle>';
      off += c * s.v / tot;
    });
    return out + '</svg><div class="donut-c"><b>' + label + '</b><span>' + sub + '</span></div></div>';
  }

  /* previsão diária: colunas com intervalo e faixa da onda de calor */
  function forecast(box) {
    var F = VelaKPI.forecast, W = box.clientWidth, nar = W < 520, H = 250, pl = 30, pr = nar ? 58 : 78, pt = 26, pb = 30, max = 3.9, n = F.v.length;
    var slot = (W - pl - pr) / n, bw = Math.min(22, slot * 0.46);
    function cx(i) { return pl + slot * i + slot / 2; }
    function y(v) { return pt + (H - pt - pb) * (1 - v / max); }
    function lo(v) { return v * 0.55; } function hi(v) { return v * 1.6; }
    var s = '<svg width="' + W + '" height="' + H + '" class="fc">';
    var hx0 = pl + slot * F.heat[0], hx1 = pl + slot * (F.heat[F.heat.length - 1] + 1);
    s += '<rect x="' + hx0 + '" y="' + (pt - 18) + '" width="' + (hx1 - hx0) + '" height="' + (H - pt - pb + 18) + '" rx="6" class="heat"/>' +
      '<text x="' + ((hx0 + hx1) / 2) + '" y="' + (pt - 6) + '" class="heat-t" text-anchor="middle">calor 34 °C</text>';
    [0, 1, 2, 3].forEach(function (g) {
      s += '<line x1="' + pl + '" x2="' + (W - pr + 6) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="g"/>' +
        '<text x="' + (pl - 8) + '" y="' + (y(g) + 4) + '" class="ax" text-anchor="end">' + g + '</text>';
    });
    s += '<line x1="' + pl + '" x2="' + (W - pr + 6) + '" y1="' + y(F.normal) + '" y2="' + y(F.normal) + '" class="norm"/>' +
      '<text x="' + (W - pr + 12) + '" y="' + (y(F.normal) - 2) + '" class="norm-t">dia normal</text>' +
      '<text x="' + (W - pr + 12) + '" y="' + (y(F.normal) + 12) + '" class="norm-v">' + num(F.normal, 1) + ' por dia</text>';
    F.v.forEach(function (v, i) {
      var x = cx(i), top = y(v), base = y(0), rr = 4, hot = F.heat.indexOf(i) >= 0;
      s += '<rect class="rng" x="' + (x - bw / 2 - 4) + '" y="' + y(hi(v)) + '" width="' + (bw + 8) + '" height="' + (y(lo(v)) - y(hi(v))) + '" rx="' + ((bw + 8) / 2) + '"/>';
      s += '<path class="col' + (hot ? ' hot' : '') + (v > F.normal ? ' over' : '') + '" d="M' + (x - bw / 2) + ' ' + base + 'V' + (top + rr) + 'Q' + (x - bw / 2) + ' ' + top + ' ' + (x - bw / 2 + rr) + ' ' + top +
        'H' + (x + bw / 2 - rr) + 'Q' + (x + bw / 2) + ' ' + top + ' ' + (x + bw / 2) + ' ' + (top + rr) + 'V' + base + 'Z"/>';
      if (!nar || hot || i % 3 === 0) s += '<text x="' + x + '" y="' + (y(hi(v)) - 5) + '" class="fcv' + (hot ? ' hot' : '') + '" text-anchor="middle">' + num(v, 1) + '</text>';
      var parts = F.days[i].split(' ');
      if (!nar || i % 2 === 0) s += '<text x="' + x + '" y="' + (H - 15) + '" class="ax' + (i === 0 ? ' t' : '') + '" text-anchor="middle">' + (i === 0 && !nar ? 'amanhã' : parts[0]) + '</text>' +
        '<text x="' + x + '" y="' + (H - 3) + '" class="ax d" text-anchor="middle">' + parts[1] + '</text>';
      s += '<rect class="hit" data-i="' + i + '" x="' + (pl + slot * i) + '" y="0" width="' + slot + '" height="' + H + '"/>';
    });
    s += '</svg><div class="tip" hidden></div>';
    box.innerHTML = s;
    var tip = box.querySelector('.tip');
    box.querySelectorAll('.hit').forEach(function (h) {
      h.addEventListener('mouseenter', function () {
        var i = +h.dataset.i, v = F.v[i], d = v - F.normal;
        tip.innerHTML = '<b>' + F.days[i] + ' dez' + (i === 0 ? ' · amanhã' : '') + '</b>' +
          '<div>Internações esperadas<span>' + num(v, 1) + '</span></div>' +
          '<div>Pode variar entre<span>' + Math.floor(lo(v)) + ' e ' + Math.ceil(hi(v)) + '</span></div>' +
          '<div class="tot">' + (d > 0.05 ? num(d, 1) + ' acima de um dia normal' : d < -0.05 ? num(-d, 1) + ' abaixo de um dia normal' : 'Igual a um dia normal') +
          (F.heat.indexOf(i) >= 0 ? ', por causa do calor' : '') + '</div>';
        tip.hidden = false;
        var tx = cx(i) + 18; if (tx + 200 > W) tx = cx(i) - 218;
        tip.style.left = tx + 'px'; tip.style.top = '24px';
        box.querySelectorAll('.col')[i].classList.add('on');
      });
      h.addEventListener('mouseleave', function () { tip.hidden = true; box.querySelectorAll('.col')[+h.dataset.i].classList.remove('on'); });
    });
  }

  /* taxa de internação: com a Vela x grupo de comparação */
  function line(box, opt) {
    opt = opt || {};
    var K = VelaKPI, W = opt.width || box.clientWidth, Hh = opt.height || 230, pl = 34, pr = 128, pt = 14, pb = 26;
    var n = K.months.length, max = 4, min = 2;
    function x(i) { return pl + i * (W - pl - pr) / (n - 1); }
    function y(v) { return pt + (Hh - pt - pb) * (1 - (v - min) / (max - min)); }
    function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(''); }
    var s = '<svg width="' + W + '" height="' + Hh + '" class="lc">';
    [2, 2.5, 3, 3.5, 4].forEach(function (g) {
      s += '<line x1="' + pl + '" x2="' + (W - pr + 8) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="g"/>' +
        '<text x="' + (pl - 8) + '" y="' + (y(g) + 4) + '" class="ax" text-anchor="end">' + num(g, 1) + '%</text>';
    });
    K.months.forEach(function (m, i) { s += '<text x="' + x(i) + '" y="' + (Hh - 6) + '" class="ax" text-anchor="middle">' + m + '</text>'; });
    var xs = x(K.start);
    s += '<line x1="' + xs + '" x2="' + xs + '" y1="' + pt + '" y2="' + (Hh - pb) + '" class="mk"/>' +
      '<text x="' + (xs + 6) + '" y="' + (pt + 10) + '" class="mkt">Início da Vela</text>';
    var top = K.cmp.slice(K.start).map(function (v, i) { return [x(i + K.start), y(v)]; });
    var bot = K.vela.slice(K.start).map(function (v, i) { return [x(i + K.start), y(v)]; }).reverse();
    s += '<path class="gap" d="M' + top.concat(bot).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z"/>';
    s += '<path d="' + path(K.cmp) + '" class="ln cmp"/><path d="' + path(K.vela) + '" class="ln vela"/>';
    var L = n - 1;
    s += '<circle cx="' + x(L) + '" cy="' + y(K.cmp[L]) + '" r="4" class="dt cmp"/><circle cx="' + x(L) + '" cy="' + y(K.vela[L]) + '" r="4" class="dt vela"/>';
    s += '<text x="' + (x(L) + 10) + '" y="' + (y(K.cmp[L]) + 4) + '" class="dl"><tspan class="dv">' + num(K.cmp[L], 1) + '%</tspan> Comparação</text>';
    s += '<text x="' + (x(L) + 10) + '" y="' + (y(K.vela[L]) + 4) + '" class="dl"><tspan class="dv">' + num(K.vela[L], 1) + '%</tspan> Com a Vela</text>';
    if (opt.interactive !== false) {
      s += '<line class="xh" x1="0" x2="0" y1="' + pt + '" y2="' + (Hh - pb) + '" style="display:none"/>';
      s += '<rect class="hit" x="' + pl + '" y="0" width="' + (W - pl - pr) + '" height="' + Hh + '"/>';
    }
    s += '</svg>';
    if (opt.interactive === false) { box.innerHTML = s; return; }
    box.innerHTML = s + '<div class="tip" hidden></div>';
    var svg = box.querySelector('svg'), xh = box.querySelector('.xh'), tip = box.querySelector('.tip');
    box.querySelector('.hit').addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), mx = e.clientX - r.left;
      var i = Math.max(0, Math.min(n - 1, Math.round((mx - pl) / ((W - pl - pr) / (n - 1)))));
      xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); xh.style.display = '';
      var avoided = Math.round((K.cmp[i] - K.vela[i]) / 100 * K.followed);
      tip.innerHTML = '<b>' + K.months[i] + ' 2035</b>' +
        '<div><i class="sw vela"></i>Com a Vela<span>' + num(K.vela[i], 1) + '%</span></div>' +
        '<div><i class="sw cmp"></i>Grupo de comparação<span>' + num(K.cmp[i], 1) + '%</span></div>' +
        (i >= K.start ? '<div class="tot">Internações a menos<span>' + avoided + '</span></div>' : '<div class="tot muted">Antes da Vela</div>');
      tip.hidden = false;
      var tx = x(i) + 14; if (tx + 200 > W) tx = x(i) - 214;
      tip.style.left = tx + 'px'; tip.style.top = '18px';
    });
    box.querySelector('.hit').addEventListener('mouseleave', function () { xh.style.display = 'none'; tip.hidden = true; });
  }

  return { spark: spark, donut: donut, forecast: forecast, line: line, num: num };
})();
