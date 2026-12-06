/* Plataforma Vela (demo): visão da Vela. A central da operação da própria empresa, olhando todos os planos clientes. Dados fictícios. */
window.VelaCentral = (function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('pt-BR'); }

  /* planos clientes (fictícios). Os números da Avena são os mesmos da visão do plano. */
  var PLANS = [
    { id: 'avena', name: 'Avena Saúde', city: 'São Paulo', since: 'mar 2035', seniors: 1312, high: 32, rate: '3,0%', cmp: '3,4%', drop: '−12%', talks: 1240, changes: 38, solved: 35, team: 3, stage: 'Contrato' },
    { id: 'p2', name: 'Norvale', city: 'Belo Horizonte', since: 'jan 2035', seniors: 2140, high: 51, rate: '2,8%', cmp: '3,3%', drop: '−15%', talks: 2010, changes: 61, solved: 56, team: 5, stage: 'Contrato' },
    { id: 'p3', name: 'Marévia', city: 'Recife', since: 'out 2035', seniors: 846, high: 19, rate: '3,6%', cmp: '3,7%', drop: 'medindo', talks: 790, changes: 24, solved: 22, team: 2, stage: 'Piloto' }
  ];
  function sum(k) { return PLANS.reduce(function (a, p) { return a + p[k]; }, 0); }

  /* o que já aconteceu hoje (o feed começa com isto e recebe eventos novos) */
  var FEED0 = [
    ['09:38', 'ia', 'Maria Souza', 'avena', 'Bom-dia respondido por áudio. A voz está mais cansada que o normal dela.'],
    ['09:36', 'rede', 'Raimundo Santos', 'p2', 'Exame de potássio marcado no laboratório da rede Norvale, amanhã às 7h.'],
    ['09:33', 'ia', 'Benedito Carvalho', 'avena', 'Ligação de rotina: tomou os remédios, dormiu bem, sem queixas.'],
    ['09:31', 'exc', 'Aparecida Gomes', 'p3', 'Queda detectada pelo relógio e não atendeu a ligação. Subiu para a equipe da Marévia.'],
    ['09:27', 'ia', 'Irene Nascimento', 'avena', 'Lembrou a filha de renovar a receita do anticoagulante, que vence sexta.'],
    ['09:22', 'rede', 'Geraldo Ribeiro', 'avena', 'Coração acelerado há 5 dias: eletrocardiograma em casa marcado para sexta.'],
    ['09:15', 'ia', 'Helena Costa', 'p3', 'Calor de 34 °C amanhã: mandou lembrete de água e de deixar o ventilador ligado.'],
    ['08:58', 'ia', 'Antônia Ferreira', 'avena', 'Ouviu o áudio da neta no grupo da família: tudo bem, sem sinal novo.']
  ];
  var POOL = [
    ['ia', 'Francisco Oliveira', 'avena', 'Bom-dia respondido. Passos de ontem no normal dele.'],
    ['rede', 'Maria Souza', 'avena', 'Farmácia confirmou: a furosemida saiu às 09:12 e chega até as 12h.'],
    ['ia', 'Sebastião Lima', 'avena', 'Pós-alta, dia 6: sem febre e comendo bem. Segue o plano de 30 dias.'],
    ['ia', 'Raimundo Santos', 'p2', 'Conta de luz da madrugada no normal: dormiu a noite toda.'],
    ['exc', 'Oswaldo Moreira', 'p2', 'Dor no peito relatada na ligação. Regra de urgência: SAMU acionado e família avisada.'],
    ['rede', 'Aparecida Gomes', 'p3', 'A equipe da Marévia assumiu o caso e ligou para a vizinha, que foi até a casa.'],
    ['ia', 'Lourdes Pereira', 'avena', 'Remédio da pressão retirado na farmácia ontem, sem atraso.'],
    ['rede', 'Antônia Ferreira', 'avena', 'Peso subiu 1,8 kg: visita do home care da Avena hoje às 11h.']
  ];
  var TAG = { ia: ['Vela resolveu', 'ia'], rede: ['Acionou a rede do plano', 'rede'], exc: ['Exceção para o plano', 'exc'] };

  /* fila de exceções: o que saiu das regras e foi para gente do plano */
  var QUEUE = [
    ['Oswaldo Moreira', 'p2', 'Dor no peito na ligação', 'SAMU acionado pela regra de urgência', 'agora', 'urg'],
    ['Aparecida Gomes', 'p3', 'Queda e não atendeu', 'A equipe da Marévia assumiu', '9 min', 'on'],
    ['Maria Souza', 'avena', 'Risco subiu de 18% para 72%', 'Teleconsulta 14h30 com a Dra. Helena', '2 h', 'on'],
    ['Raimundo Santos', 'p2', 'Recusou a consulta duas vezes', 'Foi para a equipe da Norvale', '34 min', 'wait'],
    ['Joaquim Teixeira', 'avena', 'Família pediu para pausar as ligações', 'Foi para a equipe da Avena', '1 h', 'wait']
  ];
  var QST = { urg: 'Urgência', on: 'Com o plano', wait: 'Aguardando' };

  /* regras de cuidado de cada plano */
  var RULES = [
    ['Remédio do coração em falta', 'Pedir na farmácia da rede e avisar a família', 'Avena · Norvale · Marévia', 214, 0],
    ['Peso ou inchaço subindo na insuficiência cardíaca', 'Marcar teleconsulta em até 24 h', 'Avena · Norvale', 96, 4],
    ['Pós-alta de 30 dias', 'Ligar em dias alternados e marcar o retorno', 'Avena · Norvale · Marévia', 141, 2],
    ['Calor acima de 32 °C', 'Lembrete de água para quem mora sozinho', 'Avena · Norvale · Marévia', 1180, 0],
    ['Dor no peito, desmaio ou falta de ar forte', 'SAMU e família na hora, sem esperar ninguém', 'Avena · Norvale · Marévia', 7, 7]
  ];

  var SOURCES = [
    ['Ligação e áudio', 'todos os idosos', 100], ['WhatsApp da família', '3.610 famílias', 84], ['Relógio ou celular', '2.880 idosos', 67],
    ['Conta de luz (Open Energy)', '1.120 que moram sozinhos', 26], ['Farmácias da rede', '4 redes', 100], ['Sistema do plano', 'guias, altas e exames', 100]
  ];

  var timer = null;
  var PHOTOS = ['maria-souza', 'jose-almeida', 'antonia-ferreira', 'sebastiao-lima', 'francisco-oliveira', 'lourdes-pereira', 'conceicao-rodrigues', 'geraldo-ribeiro', 'irene-nascimento', 'benedito-carvalho', 'joaquim-teixeira', 'helena-costa', 'raimundo-santos', 'aparecida-gomes', 'oswaldo-moreira'];
  function photo(name) {
    var id = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');
    var has = PHOTOS.indexOf(id) >= 0;
    return has ? '<span class="cv-av"><img src="assets/fotos/' + id + '.jpg" alt=""></span>'
      : '<span class="cv-av ini">' + name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('') + '</span>';
  }
  function planName(id) { return PLANS.filter(function (p) { return p.id === id; })[0].name; }
  function feedItem(e, fresh) {
    var t = TAG[e[1]];
    return '<li class="cv-ev ' + t[1] + (fresh ? ' fresh' : '') + '">' + photo(e[2]) +
      '<div><div class="cv-evh"><b>' + esc(e[2]) + '</b><span class="cv-pl">' + planName(e[3]) + '</span><time>' + e[0] + '</time></div>' +
      '<p>' + esc(e[4]) + '</p><span class="cv-tag ' + t[1] + '">' + t[0] + '</span></div></li>';
  }
  function kc(i, label, value, sub, more) {
    return '<div class="kc"><span class="kc-sheen"></span><div class="kc-top"><span class="kc-l">' + label + '</span><span class="kc-i">0' + i + '</span></div>' +
      '<div class="kc-v"><strong>' + value + '</strong></div><div class="kc-s"><span>' + sub + '</span></div>' +
      '<div class="kc-more"><div>' + more.map(function (r) { return '<div class="kc-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div></div></div>';
  }

  function render(app, toast) {
    clearInterval(timer);
    var seniors = sum('seniors'), talks = sum('talks'), changes = sum('changes'), solved = sum('solved'), team = sum('team');
    var byPlan = function (k, f) { return PLANS.map(function (p) { return [p.name, f ? f(p[k]) : fmt(p[k])]; }); };

    app.innerHTML =
      '<header class="ph"><div><span class="eb">Central da Vela · qua, 5 dez 2035 · 09:40</span><h1>O que a Vela está <em>fazendo agora</em></h1>' +
      '<p>' + PLANS.length + ' planos de saúde · ' + fmt(seniors) + ' idosos acompanhados · a IA resolve sozinha o que está nas regras e sobe o resto para gente do plano</p></div>' +
      '<div class="ph-act"><span class="cv-live"><i></i>ao vivo</span></div></header>' +

      '<section class="kp five" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Idosos acompanhados', fmt(seniors), PLANS.length + ' planos', byPlan('seniors')) +
      kc(2, 'Conversas da IA · 24 h', fmt(talks), 'ligações, bom-dias e áudios', [['Ligações', '1.380'], ['Bom-dia no WhatsApp', '2.240'], ['Áudios da família ouvidos', '420']]) +
      kc(3, 'Mudanças percebidas · 24 h', changes, 'sono, fôlego, remédio, rotina', byPlan('changes')) +
      kc(4, 'Resolvidas pela Vela', Math.round(solved / changes * 100) + '%', solved + ' de ' + changes + ', pelas regras', [['Pediu remédio', '41'], ['Marcou consulta ou exame', '38'], ['Orientou o idoso ou a família', '34']]) +
      kc(5, 'Subiram para o plano', team, 'exceções às regras', byPlan('team')) +
      '</section>' +

      '<div class="cv-row">' +
      '<section class="box cv-feed"><div class="box-h"><div><span class="mono">Ao vivo</span><h2>O que a Vela fez agora há pouco</h2><p>Cada linha é uma ação. Passe o mouse para ver o idoso e o plano.</p></div>' +
      '<div class="cv-filt" id="cv-filt"><button class="on" data-f="">Tudo</button><button data-f="ia">Vela resolveu</button><button data-f="rede">Rede do plano</button><button data-f="exc">Exceções</button></div></div>' +
      '<ul class="cv-list" id="cv-list">' + FEED0.map(function (e) { return feedItem(e); }).join('') + '</ul></section>' +

      '<section class="box cv-q"><div class="box-h"><div><span class="mono">Exceções</span><h2>Casos que foram para a equipe do plano</h2><p>A Vela avisa e acompanha até alguém do plano assumir</p></div></div>' +
      '<div class="cv-ql">' + QUEUE.map(function (q) {
        return '<div class="cv-qi ' + q[5] + '">' + photo(q[0]) + '<div><div class="cv-evh"><b>' + esc(q[0]) + '</b><span class="cv-pl">' + planName(q[1]) + '</span></div>' +
          '<p><strong>' + esc(q[2]) + '</strong></p><p class="mut">' + esc(q[3]) + '</p></div>' +
          '<div class="cv-qs"><span class="cv-st ' + q[5] + '">' + QST[q[5]] + '</span><time>' + q[4] + '</time></div></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Tempo médio até alguém do plano assumir: 22 min. Urgência não espera: a regra chama o SAMU na hora.</div></section>' +
      '</div>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Planos clientes</span><h2>Como está cada plano</h2><p>Taxa de internação em 30 dias, com a Vela × grupo de comparação do próprio plano</p></div></div>' +
      '<table class="tbl in cv-tbl"><thead><tr><th>Plano</th><th>Desde</th><th class="r">Idosos</th><th class="r">Risco alto</th><th class="r">Taxa com a Vela</th><th class="r">Comparação</th><th class="r">Diferença</th><th class="r">Exceções hoje</th></tr></thead><tbody>' +
      PLANS.map(function (p) {
        return '<tr' + (p.id === 'avena' ? ' class="cv-go" data-go="#/"' : '') + '><td><b>' + p.name + '</b><small>' + p.city + '</small></td><td><span class="cv-stage ' + (p.stage === 'Piloto' ? 'pil' : '') + '">' + p.stage + '</span> ' + p.since + '</td>' +
          '<td class="r">' + fmt(p.seniors) + '</td><td class="r"><span class="cv-rk">Alto · ' + p.high + '</span></td><td class="r"><b>' + p.rate + '</b></td><td class="r mut">' + p.cmp + '</td>' +
          '<td class="r"><b class="' + (p.drop === 'medindo' ? 'mut' : 'good') + '">' + p.drop + '</b></td><td class="r">' + p.team + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="rk-f">A Marévia está no piloto: o primeiro resultado sai 90 dias depois do contrato. Clique na Avena para ver a plataforma como o plano vê.</div></section>' +

      '<div class="cv-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Regras de cuidado</span><h2>O que a Vela faz sem pedir</h2><p>Todos os planos, últimos 30 dias</p></div></div>' +
      '<div class="cv-rules">' + RULES.map(function (r) {
        return '<div class="cv-rule"><div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><small>' + r[2] + '</small></div><div class="cv-rn"><strong>' + fmt(r[3]) + '</strong><small>vezes</small>' +
          (r[4] ? '<em>' + r[4] + ' foram para o plano</em>' : '') + '</div></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">O modelo</span><h2>A previsão está acertando?</h2><p>Todos os planos, novembro</p></div></div>' +
      '<div class="big"><strong>72%</strong><span>das internações estavam em risco alto ou médio na semana anterior</span></div>' +
      '<div class="cv-cal"><div><span>Antecedência média</span><b>4,2 dias</b></div><div><span>Alarme falso no risco alto</span><b>1 em 3</b></div><div><span>Calibração (previsto × real)</span><b>3,1% × 3,0%</b></div></div>' +
      '<div class="rk-f">Quedas e acidentes continuam difíceis de prever: são a maior parte dos 28% que a Vela não viu antes.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Fontes de dados</span><h2>De onde vêm os sinais</h2><p>Parte dos ' + fmt(seniors) + ' idosos coberta por cada fonte</p></div></div>' +
      '<div class="cv-src">' + SOURCES.map(function (s) {
        return '<div><div class="cv-sh"><span>' + s[0] + '</span><b>' + s[2] + '%</b></div><div class="cv-sb"><i style="width:' + s[2] + '%"></i></div><small>' + s[1] + '</small></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Nada é instalado na casa do idoso: usa o que ele já tem.</div></section>' +
      '</div>';

    VelaLayers(app.querySelector('#kp'), '.kc', 3);

    /* feed ao vivo: um evento novo a cada poucos segundos */
    var list = app.querySelector('#cv-list'), filt = '', i = 0, clock = 9 * 60 + 40;
    function apply() { list.querySelectorAll('.cv-ev').forEach(function (li) { li.hidden = !!filt && !li.classList.contains(filt); }); }
    timer = setInterval(function () {
      if (!document.body.contains(list)) { clearInterval(timer); return; }
      var e = POOL[i++ % POOL.length]; clock++;
      var tm = ('0' + Math.floor(clock / 60)).slice(-2) + ':' + ('0' + clock % 60).slice(-2);
      list.insertAdjacentHTML('afterbegin', feedItem([tm, e[0], e[1], e[2], e[3]], true));
      while (list.children.length > 9) list.lastElementChild.remove();
      apply();
    }, 4500);
    app.querySelector('#cv-filt').addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      filt = b.dataset.f; this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); apply();
    });
    app.querySelectorAll('[data-go]').forEach(function (r) { r.addEventListener('click', function () { location.hash = r.dataset.go; }); });
  }
  return { render: render };
})();
