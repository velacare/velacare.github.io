/* Plataforma Vela (demo): aba Ações. O que foi feito com cada mudança percebida: a Vela resolve sozinha, aciona a rede do plano
   ou passa para a equipe do plano. A mesma tela serve às duas visões:
   - plano: só a Avena;
   - Vela: todos os planos, com filtro. Dados fictícios. */
window.VelaAcoes = (function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('pt-BR'); }

  /* n = [mudanças percebidas, a Vela resolveu sozinha, acionou a rede do plano, foi para a equipe do plano] nas últimas 24 h */
  var PLANS = [
    { id: 'avena', name: 'Avena Saúde', short: 'Avena', n: [38, 25, 10, 3], first: 14, post: 64, ret: 58, net: [41, 19, 12, 3, 1], meds: 58 },
    { id: 'p2', name: 'Norvale', short: 'Norvale', n: [61, 40, 16, 5], first: 11, post: 104, ret: 97, net: [66, 31, 20, 5, 2], meds: 92 },
    { id: 'p3', name: 'Marévia', short: 'Marévia', n: [24, 15, 7, 2], first: 19, post: 41, ret: 36, net: [24, 11, 7, 1, 1], meds: 35 }
  ];
  /* camada 2: o que a rede do plano faz quando a Vela aciona */
  var NET = [
    ['Teleconsulta', 'marcada em 2 h, em média'],
    ['Ajuste de remédio', 'o médico da rede revisa no mesmo dia'],
    ['Exame em casa', 'coleta no dia seguinte'],
    ['Home care', 'começa em até 2 dias'],
    ['SAMU', 'chamado na hora pela regra de urgência']
  ];
  var COLS = [
    ['now', 'Percebeu agora', 'A Vela já está cuidando'],
    ['ia', 'A Vela resolveu', 'ligou, orientou, pediu remédio, avisou a família'],
    ['rede', 'Acionou a rede do plano', 'teleconsulta, exame em casa, ajuste de remédio, home care, SAMU'],
    ['exc', 'Foi para a equipe do plano', 'fora das regras de cuidado']
  ];

  /* cartões do quadro: [coluna, plano, nome, o que foi feito, hora] */
  var CARDS = [
    ['ia', 'avena', 'Benedito Carvalho', 'Bom-dia respondido: foi à feira. Remédios em dia.', '09:33'],
    ['ia', 'avena', 'Irene Nascimento', 'Lembrou a filha de renovar a receita do anticoagulante, que vence sexta.', '09:27'],
    ['ia', 'avena', 'Conceição Rodrigues', 'Pós-alta, dia 19: peso estável e sem falta de ar.', '08:30'],
    ['rede', 'avena', 'Geraldo Ribeiro', 'Coração acelerado há 5 dias: eletrocardiograma em casa na sexta.', '09:22'],
    ['rede', 'avena', 'José Almeida', 'Bombinha de alívio 6 vezes ao dia: teleconsulta hoje às 16h com o pneumologista.', '09:20'],
    ['rede', 'avena', 'Antônia Ferreira', 'Peso subiu 1,8 kg: visita do home care às 11h, com coleta de sangue.', '09:10'],
    ['rede', 'avena', 'Lourdes Pereira', 'Caiu ontem e levantou sozinha: teste de marcha em casa na quinta.', '09:00'],
    ['rede', 'avena', 'Sebastião Lima', 'Pós-alta, dia 6: raio-x de controle marcado na rede para o dia 10.', '08:51'],
    ['exc', 'avena', 'Francisco Oliveira', 'A cuidadora contou que os tornozelos incharam. Foi para a equipe da Avena.', '08:25'],
    ['exc', 'avena', 'Joaquim Teixeira', 'A família pediu para pausar as ligações. A equipe da Avena fala com ela hoje.', '07:50'],
    ['ia', 'p2', 'Oswaldo Moreira', 'Remédio da pressão retirado na farmácia ontem, sem atraso.', '08:30'],
    ['rede', 'p2', 'Raimundo Santos', 'Exame de potássio em casa, pelo laboratório da Norvale, amanhã às 7h.', '09:36'],
    ['exc', 'p2', 'Oswaldo Moreira', 'Dor no peito na ligação: SAMU e família na hora. A equipe da Norvale acompanha.', '09:39'],
    ['exc', 'p2', 'Raimundo Santos', 'Recusou a consulta duas vezes. Foi para a equipe da Norvale.', '09:06'],
    ['ia', 'p3', 'Helena Costa', 'Calor de 34 °C amanhã: lembrete de água e ventilador.', '09:15'],
    ['rede', 'p3', 'Helena Costa', 'Teleconsulta com a clínica da Marévia hoje às 16h.', '08:47'],
    ['exc', 'p3', 'Aparecida Gomes', 'Queda pelo relógio e não atendeu. A equipe da Marévia assumiu.', '09:31']
  ];
  /* o que chega em "Percebeu agora" e depois anda para a coluna certa: [plano, nome, sinal, destino, o que foi feito] */
  var INCOMING = [
    ['avena', 'Maria Souza', 'Risco subiu de 18% para 72%: dormiu mal, voz cansada, peso +1,4 kg.', 'rede', 'Teleconsulta às 14h30 com a Dra. Helena. Furosemida a caminho.'],
    ['p2', 'Raimundo Santos', 'Não retirou o remédio da pressão na data.', 'ia', 'Pediu na farmácia e avisou a filha. Entrega às 15h.'],
    ['avena', 'Benedito Carvalho', 'Passos caíram pela metade ontem.', 'ia', 'Ligou: dia de chuva, ficou em casa. Nova ligação amanhã.'],
    ['p3', 'Helena Costa', 'Tosse nova no áudio de bom-dia.', 'rede', 'Teleconsulta com a clínica da Marévia hoje às 17h.'],
    ['avena', 'Irene Nascimento', 'Não respondeu o bom-dia.', 'ia', 'Ligou de novo às 10h: estava na fisioterapia. Tudo bem.'],
    ['p3', 'Aparecida Gomes', 'A vizinha contou que ela está com dor no quadril.', 'rede', 'Visita de enfermagem da Marévia hoje às 15h.']
  ];
  /* pós-alta com nome e foto na régua (só da Avena) */
  var POSTNAMED = [['Sebastião Lima', 6, 'pneumonia'], ['Conceição Rodrigues', 19, 'cardíaca'], ['Irene Nascimento', 27, 'fratura']];

  function slug(name) { return name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-'); }
  var PHOTOS = ['maria-souza', 'jose-almeida', 'antonia-ferreira', 'sebastiao-lima', 'francisco-oliveira', 'lourdes-pereira', 'conceicao-rodrigues', 'geraldo-ribeiro', 'irene-nascimento', 'benedito-carvalho', 'joaquim-teixeira', 'helena-costa', 'raimundo-santos', 'aparecida-gomes', 'oswaldo-moreira'];
  function av(name) {
    var id = slug(name);
    return PHOTOS.indexOf(id) >= 0 ? '<span class="cv-av"><img src="assets/fotos/' + id + '.jpg" alt=""></span>'
      : '<span class="cv-av ini">' + name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('') + '</span>';
  }
  function patientId(name) {
    var D = window.VELA, id = slug(name);
    return D && D.patients.some(function (p) { return p.id === id; }) ? id : '';
  }
  function planOf(id) { return PLANS.filter(function (p) { return p.id === id; })[0]; }

  var timer = null, GEN = 0, state = { scope: 'plano', plan: 'avena' };

  function render(app, toast, scope, plan) {
    clearInterval(timer);
    state.scope = scope || 'plano';
    if (state.scope === 'plano') state.plan = 'avena';
    else if (plan !== undefined) state.plan = plan;
    else state.plan = '';
    var all = state.scope === 'vela';
    var pick = PLANS.filter(function (p) { return !state.plan || p.id === state.plan; });
    var showPlan = all && !state.plan;
    function tot(i) { return pick.reduce(function (a, p) { return a + p.n[i]; }, 0); }
    function sumK(k) { return pick.reduce(function (a, p) { return a + p[k]; }, 0); }
    var n = [tot(0), tot(1), tot(2), tot(3)];
    var first = Math.round(pick.reduce(function (a, p) { return a + p.first * p.n[0]; }, 0) / n[0]);
    var byPlan = function (i) { return pick.map(function (p) { return [p.name, fmt(p.n[i])]; }); };
    var cards = CARDS.filter(function (c) { return !state.plan || c[1] === state.plan; }).sort(function (a, b) { return a[4] < b[4] ? 1 : -1; });
    var inc = INCOMING.filter(function (c) { return !state.plan || c[0] === state.plan; });

    function card(c, fresh) {
      var id = patientId(c[2]);
      return '<div class="ac-card' + (fresh ? ' fresh' : '') + '"' + (id ? ' data-id="' + id + '" tabindex="0" role="button"' : '') + '>' + av(c[2]) +
        '<div><div class="ac-ch"><b>' + esc(c[2]) + '</b>' + (showPlan ? '<span class="cv-pl">' + planOf(c[1]).short + '</span>' : '') + '<time>' + c[4] + '</time></div>' +
        '<p>' + esc(c[3]) + '</p></div></div>';
    }
    var counts = { now: 0, ia: n[1], rede: n[2], exc: n[3] };

    var head = all
      ? '<header class="ph"><div><span class="eb">Central da Vela · Ações · últimas 24 h</span><h1>O que foi feito com <em>cada mudança</em></h1>' +
        '<p>A Vela resolve sozinha o que está nas regras de cuidado de cada plano, aciona a rede do plano quando precisa e passa o resto para a equipe do plano</p></div>' +
        '<div class="ph-act"><div class="cv-filt ac-pf" id="ac-pf"><button data-p=""' + (!state.plan ? ' class="on"' : '') + '>Todos</button>' +
        PLANS.map(function (p) { return '<button data-p="' + p.id + '"' + (state.plan === p.id ? ' class="on"' : '') + '>' + p.short + '</button>'; }).join('') + '</div></div></header>'
      : '<header class="ph"><div><span class="eb">Ações · últimas 24 h</span><h1>O que foi feito com <em>cada mudança</em></h1>' +
        '<p>A Vela resolve sozinha o que está nas regras de cuidado da Avena, aciona a rede da Avena quando precisa e passa o resto para a sua equipe</p></div>' +
        '<div class="ph-act"><span class="cv-live"><i></i>ao vivo</span></div></header>';

    var netCounts = NET.map(function (x, i) { return pick.reduce(function (a, p) { return a + p.net[i]; }, 0); });
    var netMax = Math.max.apply(null, netCounts);
    var post = sumK('post'), ret = sumK('ret');

    /* régua dos 30 dias: quantos estão em cada dia (sempre igual para o mesmo plano) */
    var seed = post * 7 + 3, days = [];
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var d = 1; d <= 30; d++) days.push(1);
    for (var k = 30; k < post; k++) days[Math.floor(Math.pow(rnd(), 1.25) * 30)]++;
    var dMax = Math.max.apply(null, days);

    app.innerHTML = head +
      '<section class="kp five" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Mudanças percebidas', n[0], 'sono, fôlego, remédio, rotina', showPlan ? byPlan(0) : [['Pela ligação ou áudio', Math.round(n[0] * .45)], ['Pelo relógio ou celular', Math.round(n[0] * .3)], ['Pela família ou farmácia', n[0] - Math.round(n[0] * .45) - Math.round(n[0] * .3)]]) +
      kc(2, 'A Vela resolveu sozinha', n[1], Math.round(n[1] / n[0] * 100) + '% das mudanças', showPlan ? byPlan(1) : [['Ligou e orientou', Math.round(n[1] * .48)], ['Pediu remédio na farmácia', Math.round(n[1] * .24)], ['Avisou a família', n[1] - Math.round(n[1] * .48) - Math.round(n[1] * .24)]]) +
      kc(3, 'Acionou a rede do plano', n[2], 'teleconsulta, exame, remédio', showPlan ? byPlan(2) : [['Teleconsulta', Math.round(n[2] * .4)], ['Exame em casa', Math.round(n[2] * .3)], ['Ajuste de remédio', n[2] - Math.round(n[2] * .4) - Math.round(n[2] * .3)]]) +
      kc(4, 'Foi para a equipe do plano', n[3], 'fora das regras de cuidado', showPlan ? byPlan(3) : [['Recusou a orientação', Math.ceil(n[3] / 3)], ['Sem contato', Math.floor(n[3] / 3)], ['Pedido da família', n[3] - Math.ceil(n[3] / 3) - Math.floor(n[3] / 3)]]) +
      kc(5, 'Até a primeira ação', first + ' min', 'da mudança até a Vela agir', showPlan ? pick.map(function (p) { return [p.name, p.first + ' min']; }) : [['Urgência', 'na hora'], ['Remédio em falta', '9 min'], ['Mudança no sono ou fôlego', '22 min']]) +
      '</section>' +

      '<section class="box ac-board-box"><div class="box-h"><div><span class="mono">Quadro do dia</span><h2>Cada mudança, do sinal à ação</h2>' +
      '<p>Um cartão por mudança. Quando a Vela percebe algo, o cartão entra em "Percebeu agora" e anda para a coluna do que foi feito.' + (all ? '' : ' Clique para abrir a ficha.') + '</p></div></div>' +
      '<div class="ac-board" id="ac-board">' + COLS.map(function (c) {
        var list = c[0] === 'now' ? '' : cards.filter(function (x) { return x[0] === c[0]; }).map(function (x) { return card(x); }).join('');
        return '<div class="ac-col ' + c[0] + '" data-col="' + c[0] + '"><div class="ac-colh"><div><b>' + c[1] + '</b><small>' + c[2] + '</small></div><span class="ac-n">' + fmt(counts[c[0]]) + '</span></div>' +
          '<div class="ac-list">' + list + (c[0] === 'now' ? '<div class="ac-empty">Nenhuma mudança nova neste minuto</div>' : '') + '</div></div>';
      }).join('') + '</div></section>' +

      '<div class="ac-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Rede do plano · 30 dias</span><h2>O que a Vela pediu à rede' + (all && !state.plan ? ' dos planos' : state.plan && all ? ' da ' + planOf(state.plan).short : ' da Avena') + '</h2>' +
      '<p>Cada pedido sai de uma regra de cuidado do plano. Passe o mouse para ver quanto a rede demora.</p></div></div>' +
      '<div class="ac-net">' + NET.map(function (x, i) {
        return '<div class="ac-nr"><div class="ac-nh"><span>' + x[0] + '</span><b>' + fmt(netCounts[i]) + '</b></div><div class="ac-nb"><i style="width:' + Math.max(2, netCounts[i] / netMax * 100) + '%"></i></div><small>' + x[1] + '</small></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Além disso, a Vela pediu ' + fmt(sumK('meds')) + ' remédios direto na farmácia, sem precisar de ninguém da rede.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Pós-alta · 30 dias</span><h2>' + fmt(post) + ' idosos voltando do hospital</h2>' +
      '<p>A Vela liga em dias alternados, confere os remédios e marca o retorno. Cada ponto é um idoso, no dia em que está.</p></div></div>' +
      '<div class="ac-ruler">' +
      (all && state.plan !== 'avena' ? '' : '<div class="ac-named">' + POSTNAMED.map(function (x) {
        var id = patientId(x[0]);
        return '<div class="ac-pin" style="left:' + ((x[1] - .5) / 30 * 100) + '%"' + (id ? ' data-id="' + id + '" tabindex="0" role="button"' : '') + '>' + av(x[0]) + '<span class="ac-pl"><b>' + x[0].split(' ')[0] + '</b> dia ' + x[1] + ' · ' + x[2] + '</span></div>';
      }).join('') + '</div>') +
      '<div class="ac-days">' + days.map(function (v, i) {
        return '<div class="ac-day' + (i < 7 ? ' w1' : '') + '" title="Dia ' + (i + 1) + ': ' + v + ' idosos"><span style="height:' + (v / dMax * 100) + '%"></span></div>';
      }).join('') + '</div>' +
      '<div class="ac-axis"><span>dia 1</span><span>semana 1: o risco maior</span><span>dia 30</span></div></div>' +
      '<div class="cv-cal"><div><span>Ligação em dias alternados</span><b>' + fmt(post) + ' de ' + fmt(post) + '</b></div><div><span>Retorno com o médico marcado</span><b>' + fmt(ret) + ' de ' + fmt(post) + '</b></div><div><span>Remédios conferidos na primeira semana</span><b>' + fmt(days.slice(0, 7).reduce(function (a, b) { return a + b; }, 0)) + ' de ' + fmt(days.slice(0, 7).reduce(function (a, b) { return a + b; }, 0)) + '</b></div></div></section>' +
      '</div>' +

      (showPlan ? '<section class="box"><div class="box-h"><div><span class="mono">Por plano</span><h2>Como cada plano está agindo</h2><p>Últimas 24 h. Clique num plano para filtrar.</p></div></div>' +
        '<table class="tbl in cv-tbl"><thead><tr><th>Plano</th><th class="r">Mudanças</th><th class="r">A Vela resolveu</th><th class="r">Rede do plano</th><th class="r">Equipe do plano</th><th class="r">Primeira ação</th></tr></thead><tbody>' +
        PLANS.map(function (p) {
          return '<tr class="cv-go" data-plan="' + p.id + '"><td><b>' + p.name + '</b></td><td class="r">' + p.n[0] + '</td><td class="r"><b>' + p.n[1] + '</b> <span class="mut">' + Math.round(p.n[1] / p.n[0] * 100) + '%</span></td>' +
            '<td class="r">' + p.n[2] + '</td><td class="r">' + p.n[3] + '</td><td class="r">' + p.first + ' min</td></tr>';
        }).join('') + '</tbody></table></section>' : '');

    VelaLayers(app.querySelector('#kp'), '.kc', 1);

    /* quadro ao vivo: um sinal entra em "Percebeu agora" e, alguns segundos depois, anda para a coluna do que foi feito */
    var board = app.querySelector('#ac-board'), step = 0, clock = 9 * 60 + 40, gen = ++GEN;
    function col(k) { return board.querySelector('[data-col="' + k + '"]'); }
    var KCI = { now: 0, ia: 1, rede: 2, exc: 3 }, kcs = app.querySelectorAll('#kp .kc');
    function pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    function bump(k, d) {
      var el = col(k).querySelector('.ac-n'); counts[k] += d; el.textContent = fmt(counts[k]); pop(el);
      if (d < 0) return;
      n[KCI[k]] += 1; var s = kcs[KCI[k]].querySelector('.kc-v strong'); s.textContent = fmt(n[KCI[k]]); pop(s);
      kcs[1].querySelector('.kc-s span').textContent = Math.round(n[1] / n[0] * 100) + '% das mudanças';
    }
    function tm() { clock++; return ('0' + Math.floor(clock / 60)).slice(-2) + ':' + ('0' + clock % 60).slice(-2); }
    function tick() {
      if (gen !== GEN) return;
      if (!document.body.contains(board)) { clearInterval(timer); return; }
      if (!inc.length) return;
      var nowList = col('now').querySelector('.ac-list'), pending = nowList.querySelector('.ac-card');
      if (pending) {
        var e = inc[+pending.dataset.k], dest = col(e[3]).querySelector('.ac-list');
        pending.classList.add('leave');
        setTimeout(function () {
          pending.remove(); bump('now', -1);
          dest.insertAdjacentHTML('afterbegin', card([e[3], e[0], e[1], e[4], pending.dataset.t], true));
          while (dest.children.length > 6) dest.lastElementChild.remove();
          bump(e[3], 1);
          nowList.querySelector('.ac-empty').hidden = false;
        }, 380);
      } else {
        var x = inc[step++ % inc.length], t = tm();
        nowList.querySelector('.ac-empty').hidden = true;
        nowList.insertAdjacentHTML('afterbegin', card(['now', x[0], x[1], x[2], t], true));
        nowList.firstElementChild.dataset.k = (step - 1) % inc.length; nowList.firstElementChild.dataset.t = t;
        nowList.firstElementChild.classList.add('sig');
        bump('now', 1);
      }
    }
    setTimeout(tick, 900);
    timer = setInterval(tick, 3200);

    var pf = app.querySelector('#ac-pf');
    if (pf) pf.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (b) render(app, toast, 'vela', b.dataset.p);
    });
    app.querySelectorAll('tr[data-plan]').forEach(function (r) {
      r.addEventListener('click', function () { render(app, toast, 'vela', r.dataset.plan); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
  }
  function kc(i, label, value, sub, more) {
    return '<div class="kc"><span class="kc-sheen"></span><div class="kc-top"><span class="kc-l">' + label + '</span><span class="kc-i">0' + i + '</span></div>' +
      '<div class="kc-v"><strong>' + value + '</strong></div><div class="kc-s"><span>' + sub + '</span></div>' +
      '<div class="kc-more"><div>' + more.map(function (r) { return '<div class="kc-row"><span>' + r[0] + '</span><b>' + (typeof r[1] === 'number' ? fmt(r[1]) : r[1]) + '</b></div>'; }).join('') + '</div></div></div>';
  }
  return { render: render };
})();
