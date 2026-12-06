/* Plataforma Vela (demo): ficha do idoso. A Maria está aqui; as outras fichas vêm de fichas.js (VelaPatient.add). Dados fictícios. */
window.VelaPatient = (function () {
  var DETAIL = {
    'maria-souza': {
      lives: 'Mora sozinha · filha Ana a 20 min',
      why: 'Por que a Vela sinalizou a Maria', chip: 'Caso aberto às 07:05', famTo: 'à Ana',
      intake: 'Avaliação de entrada por enfermeira em 12 mar 2035',
      changeText: 'Muito diferente do normal dela',
      contacts: { self: 'Ligar para Maria', family: 'Mensagem para Ana' },

      summary: 'Nos últimos 3 dias a Maria passou a dormir mal, acordar várias vezes à noite e falar com mais falta de ar. O diurético dela acabou há 9 dias e ela comprou um anti-inflamatório.',
      signals: [
        { w: 30, src: 'Ligação da IA', when: 'hoje, 07:20', title: 'Falta de ar e tosse nova', detail: '9 pausas para respirar por minuto ao falar (normal dela: 2 a 4)' },
        { w: 24, src: 'Farmácia', when: 'desde 26 nov', title: 'Diurético acabou há 9 dias', detail: 'Furosemida não foi retirada; ibuprofeno comprado em 28 nov' },
        { w: 18, src: 'Relógio', when: '3 últimas noites', title: 'Sono curto e picado', detail: '4,8 h por noite (normal dela: 6,5 a 7,5 h)' },
        { w: 14, src: 'Conta de luz', premise: true, when: '3 últimas noites', title: 'Acordada de madrugada', detail: 'Luz e aparelhos ligados 6 vezes por noite (normal: 1 a 2)' },
        { w: 9, src: 'Família', when: 'ontem, 19:40', title: 'Filha percebeu mudança', detail: 'Ana: “comeu pouco e estava confusa hoje cedo”' },
        { w: 5, src: 'Celular', when: 'ontem', title: 'Andou bem menos', detail: '1.400 passos (normal dela: 2.800 a 3.600)' }
      ],
      conclusion: 'Padrão compatível com início de descompensação da insuficiência cardíaca.',

      normal: [
        { label: 'Sono', unit: 'h', fmt: 1, band: [6.5, 7.5], src: 'Relógio',
          v: [7.1, 6.9, 7.2, 7.0, 6.8, 7.3, 7.1, 6.9, 7.0, 7.2, 6.8, 5.6, 5.1, 4.8] },
        { label: 'Acordou de madrugada', unit: 'vezes', fmt: 0, band: [1, 2], src: 'Conta de luz', premise: true,
          v: [1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 3, 5, 6, 6] },
        { label: 'Frequência cardíaca em repouso', unit: 'bpm', fmt: 0, band: [66, 74], src: 'Relógio',
          v: [70, 71, 69, 72, 70, 71, 70, 72, 71, 73, 77, 81, 84, 86] },
        { label: 'Passos por dia', unit: 'mil', fmt: 1, band: [2.8, 3.6], src: 'Celular',
          v: [3.2, 3.4, 3.1, 3.5, 3.3, 3.0, 3.35, 3.25, 3.4, 3.1, 2.6, 2.1, 1.7, 1.4] },
        { label: 'Banhos na semana', unit: '', fmt: 0, band: [6, 7], src: 'Conta de luz', premise: true,
          v: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6, 5, 4, 4] },
        { label: 'Fôlego ao falar', unit: 'pausas/min', fmt: 0, band: [2, 4], src: 'Ligação da IA',
          v: [3, 3, 2, 3, 3, 2, 3, 3, 3, 2, 4, 6, 8, 9] }
      ],

      plan: [
        { t: '07:05', done: true, text: 'A Vela abriu um alerta: risco subiu de 18% para 72% em 7 dias' },
        { t: '07:20', done: true, text: 'Ligação da IA confirmou falta de ar ao deitar e tornozelos inchados. Orientou dormir com a cabeceira elevada' },
        { t: '07:32', done: true, text: 'Confirmou que a furosemida acabou. Pediu entrega hoje pela farmácia da rede e orientou parar o ibuprofeno' },
        { t: '07:40', done: true, text: 'Ana, a filha, foi avisada pelo WhatsApp e vai passar lá no almoço' },
        { t: '07:45', done: true, key: true, text: 'Agendou uma teleconsulta para hoje às 14h30 com a Dra. Helena Prado (rede Avena) e mandou para ela o resumo do caso' },
        { t: '14:30', text: 'Teleconsulta com a Dra. Helena Prado' },
        { t: '', text: 'Depois: ligações de acompanhamento em 24, 48 e 72 horas' }
      ],
      rule: { name: 'Regra de cuidado da Avena · insuficiência cardíaca', text: 'Falta de ar nova + diurético em falta → teleconsulta no mesmo dia.' },

      outlook: [
        { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Piorando devagar',
          text: 'Caminhada 12% mais lenta em 3 meses, banhos menos frequentes e voz mais fraca.',
          tags: ['Fisioterapia em casa', 'Avaliação nutricional', 'Teste de audição'] },
        { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã',
          text: 'Máxima de 34 °C na Mooca. Com diurético e morando sozinha, o risco de desidratação sobe.',
          tags: ['Ligação de hidratação amanhã às 15h'] }
      ],

      sources: [
        { name: 'Ligação da IA', freq: 'Segunda, quarta e sexta · 10h', status: 'Última hoje às 07:20 (extra, pelo alerta)',
          kpis: [['Duração', '6 min'], ['Ritmo da fala', '−18%'], ['Pausas para respirar', '9/min']],
          quote: [['IA', 'Bom dia, dona Maria. Como a senhora dormiu?'], ['Maria', 'Mal, minha filha. Quando eu deito me falta o ar…', 'flag'], ['IA', 'A senhora está sentindo os pés inchados?'], ['Maria', 'Estão, sim. O sapato nem entra. *tosse*', 'flag']],
          note: 'Próxima ligação: sexta, 10h' },
        { name: 'Bom-dia no WhatsApp', freq: 'Todo dia · 7h', status: 'Respondeu hoje às 08:40',
          kpis: [['Respostas na semana', '7 de 7'], ['Horário médio', '8:40'], ['Normal dela', '7:10']],
          quote: [['Vela', 'Bom dia, Maria! A Júlia mandou uma foto da formatura 🎓'], ['Maria', 'Que linda minha neta. Hoje acordei cansada.', 'flag']],
          note: 'Está respondendo cada vez mais tarde' },
        { name: 'Família e cuidadora', freq: 'Quando quiserem, por áudio, foto ou texto', status: 'Último relato ontem às 19:40',
          kpis: [['Relatos no mês', '11'], ['Resumo semanal', 'Enviado domingo'], ['Cuidadora', '3 manhãs/semana']],
          quote: [['Ana', '“Mãe comeu pouco no jantar e hoje cedo estava meio confusa.”']],
          tags: ['comeu pouco', 'confusão'], note: 'A IA transforma o áudio em sinais' },
        { name: 'Relógio e celular', freq: 'Contínuo · Apple Saúde', status: 'Sincronizado há 12 min',
          kpis: [['Pressão', '142/88'], ['Freq. em repouso', '86 bpm'], ['Quedas', 'nenhuma']],
          note: 'Velocidade de caminhada: 0,71 m/s (normal dela: 0,9)' },
        { name: 'Casa (conta de luz)', premise: true, freq: 'Contínuo · só para quem mora sozinho', status: 'Atualizado às 09:00',
          kpis: [['Acordou', '06:10'], ['Normal dela', '06:40'], ['Madrugada', '6 vezes']],
          note: 'O chuveiro elétrico mostra o banho: 4 na semana (normal: 7)' },
        { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
          kpis: [['Furosemida', '9 dias atrasada'], ['Compra nova', 'Ibuprofeno'], ['Última consulta', '14 nov']],
          note: 'Dados de farmácia e do plano Avena' }
      ],

      meds: [
        { name: 'Furosemida', dose: '40 mg · 1x de manhã', why: 'Diurético (coração)', by: 'Dr. Ricardo Lemos, cardiologista', last: '27 out', adherence: 40, flag: 'Acabou há 9 dias' },
        { name: 'Losartana', dose: '50 mg · 2x ao dia', why: 'Pressão', by: 'Dr. Ricardo Lemos', last: '20 nov', adherence: 92 },
        { name: 'Carvedilol', dose: '6,25 mg · 2x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos', last: '20 nov', adherence: 90 },
        { name: 'Metformina', dose: '850 mg · 2x ao dia', why: 'Diabetes', by: 'Dra. Helena Prado, médica de família', last: '02 nov', adherence: 88 },
        { name: 'AAS', dose: '100 mg · 1x ao dia', why: 'Prevenção', by: 'Dr. Ricardo Lemos', last: '02 nov', adherence: 95 },
        { name: 'Ibuprofeno', dose: '400 mg · comprado sem receita', why: 'Dor no joelho', by: 'Sem receita', last: '28 nov', adherence: null, flag: 'Não recomendado para ela', novo: true }
      ],
      medAlerts: [
        { tone: 'high', title: 'Furosemida acabou há 9 dias', text: 'Sem o diurético, o corpo retém líquido. Entrega pedida para hoje.' },
        { tone: 'high', title: 'Ibuprofeno + insuficiência cardíaca', text: 'Anti-inflamatório retém líquido e atrapalha a losartana e o diurético. Orientada a parar.' },
        { tone: 'medium', title: 'Remédio novo nos últimos 30 dias', text: 'Ibuprofeno, comprado em 28 nov sem receita.' }
      ],

      people: [
        { name: 'Ana Souza', role: 'Filha · contato autorizado', info: 'Mora a 20 min · recebe o resumo semanal', init: 'AS' },
        { name: 'Rosa Lima', role: 'Cuidadora', info: 'Segunda, quarta e sexta de manhã', init: 'RL' },
        { name: 'Dra. Helena Prado', role: 'Médica de família · rede Avena', info: 'Recebe o resumo clínico', init: 'HP' },
        { name: 'Dr. Ricardo Lemos', role: 'Cardiologista · rede Avena', info: 'Última consulta em 14 nov', init: 'RL' }
      ],
      familyNote: 'Oi, Ana! Essa semana a sua mãe dormiu pior e ficou mais cansada. O remédio do coração (furosemida) tinha acabado, e já pedimos a entrega para hoje. Ela tem uma teleconsulta às 14h30. Se puder, passe lá no almoço. Qualquer coisa, é só responder aqui.',
      doctorNote: ['Maria Souza, 79 anos · IC, DM2, HAS', 'Últimos 3 dias: sono 4,8 h, despertares noturnos 6/noite, FC repouso 86 bpm (basal 70), dispneia ao decúbito e edema de MMII relatados.', 'Furosemida sem retirada há 9 dias. Ibuprofeno 400 mg desde 28/11 (suspenso hoje).', 'Risco de internação em 30 dias: 72% (era 18%). Sugestão: avaliar ajuste de diurético.'],
      consents: [['Ligações da IA', '12 mar 2035'], ['WhatsApp', '12 mar 2035'], ['Relógio e celular', '12 mar 2035'], ['Conta de luz', '15 mar 2035'], ['Compartilhar com a família', '12 mar 2035']],

      timeline: [
        { d: '05 dez', t: '07:05', type: 'vela', title: 'Alerta aberto', text: 'Risco subiu de 18% para 72% em 7 dias' },
        { d: '05 dez', t: '07:20', type: 'call', title: 'Ligação da IA', text: 'Falta de ar ao deitar e tornozelos inchados' },
        { d: '04 dez', t: '19:40', type: 'family', title: 'Ana mandou um áudio', text: '“Comeu pouco e estava confusa”' },
        { d: '03 dez', t: '10:12', type: 'call', title: 'Ligação de rotina', text: 'Tosse nova e fala mais curta' },
        { d: '02 dez', t: '', type: 'watch', title: 'Primeira noite de sono ruim', text: '5,6 h, acordou 5 vezes' },
        { d: '28 nov', t: '', type: 'pharmacy', title: 'Ibuprofeno comprado', text: 'Sem receita, para dor no joelho' },
        { d: '26 nov', t: '', type: 'pharmacy', title: 'Furosemida não retirada', text: 'Retirada prevista não aconteceu' },
        { d: '21 nov', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Pressão alta 3 dias seguidos: teleconsulta de rotina, dose mantida' },
        { d: '14 nov', t: '', type: 'plan', title: 'Consulta com cardiologista', text: 'Rotina, sem mudança de remédio' },
        { d: '09 nov', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Esqueceu o remédio da noite 2 dias: IA ajustou o lembrete' },
        { d: '22 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Sem responder o bom-dia por 2 dias: IA ligou, era uma virose leve' },
        { d: '22 jul', t: '', type: 'vela', title: 'Fim do pós-alta', text: '30 dias sem voltar ao hospital' },
        { d: '22 jun', t: '', type: 'plan', title: 'Alta hospitalar', text: 'Início do acompanhamento de 30 dias' },
        { d: '18 jun', t: '', type: 'plan', title: 'Internação', text: 'Insuficiência cardíaca descompensada · 4 dias' }
      ]
    }
  };

  var TL = { vela: 'Vela', call: 'Ligação', family: 'Família', watch: 'Relógio', pharmacy: 'Farmácia', plan: 'Plano' };
  var TABS = [['geral', 'Visão geral'], ['sinais', 'Sinais'], ['remedios', 'Remédios'], ['rede', 'Rede de cuidado'], ['tempo', 'Linha do tempo']];
  var state = { tab: 'geral', tl: '', back: ['#/pacientes', 'Pacientes'] };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function band(r) { return r >= 40 ? 'high' : r >= 20 ? 'medium' : 'low'; }
  function num(v, f) { return v.toLocaleString('pt-BR', { minimumFractionDigits: f, maximumFractionDigits: f }); }
  var premise = '<span class="pv-premise" title="Supõe o compartilhamento de dados de energia (Open Energy) funcionando no Brasil">premissa 2035</span>';

  /* como falar da pessoa: a Maria / o José, dela / dele */
  function who(p) {
    var f = p.sex === 'f', n = p.name.split(' ')[0];
    return { f: f, a: (f ? 'a ' : 'o ') + n, da: (f ? 'da ' : 'do ') + n, dela: f ? 'dela' : 'dele', ela: f ? 'ela' : 'ele' };
  }

  /* anel de risco */
  function ring(p) {
    var r = 52, c = 2 * Math.PI * r, b = band(p.risk);
    return '<svg class="pv-ring r-' + b + '" viewBox="0 0 128 128" aria-hidden="true">' +
      '<circle cx="64" cy="64" r="' + r + '" class="trk"/>' +
      '<circle cx="64" cy="64" r="' + r + '" class="val" stroke-dasharray="' + (c * p.risk / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 64 64)"/></svg>';
  }

  /* gráfico de linha com a faixa normal da pessoa */
  function chart(v, bandRange, opt) {
    opt = opt || {};
    var w = opt.w || 260, h = opt.h || 70, pt = 6, pb = opt.axis ? 18 : 6, pl = opt.yAxis ? 26 : 4, pr = 6;
    var lo = Math.min.apply(null, v.concat(bandRange || [])), hi = Math.max.apply(null, v.concat(bandRange || []));
    if (opt.min != null) lo = opt.min; if (opt.max != null) hi = opt.max;
    var pad = (hi - lo) * 0.15 || 1; if (opt.min == null) lo -= pad; if (opt.max == null) hi += pad;
    var n = v.length;
    function x(i) { return pl + i * (w - pl - pr) / (n - 1); }
    function y(val) { return pt + (h - pt - pb) * (1 - (val - lo) / (hi - lo)); }
    var out = '<svg class="pv-chart" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" width="100%" height="' + h + '">';
    (opt.grid || []).forEach(function (g) {
      out += '<line x1="' + pl + '" x2="' + (w - pr) + '" y1="' + y(g).toFixed(1) + '" y2="' + y(g).toFixed(1) + '" class="grid"/>' +
        '<text x="' + (pl - 6) + '" y="' + (y(g) + 3.5).toFixed(1) + '" class="ax" text-anchor="end">' + g + '%</text>';
    });
    if (bandRange) out += '<rect x="' + pl + '" y="' + y(bandRange[1]).toFixed(1) + '" width="' + (w - pl - pr) + '" height="' + (y(bandRange[0]) - y(bandRange[1])).toFixed(1) + '" class="band" rx="3"/>';
    if (opt.zones) opt.zones.forEach(function (z) {
      out += '<rect x="' + pl + '" y="' + y(z[1]).toFixed(1) + '" width="' + (w - pl - pr) + '" height="' + (y(z[0]) - y(z[1])).toFixed(1) + '" class="zone ' + z[2] + '"/>';
    });
    function path(a, b) { var d = ''; for (var i = a; i <= b; i++) d += (i > a ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v[i]).toFixed(1); return d; }
    var cut = opt.cls === 'bad' ? n - 4 : n - 1;
    out += '<path d="' + path(0, cut) + '" class="line' + (opt.cls === 'risk' ? ' risk' : '') + '" vector-effect="non-scaling-stroke"/>';
    if (cut < n - 1) out += '<path d="' + path(cut, n - 1) + '" class="line bad" vector-effect="non-scaling-stroke"/>';
    out += '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(v[n - 1]).toFixed(1) + '" r="3.5" class="end ' + (opt.cls || '') + '"/>';
    if (opt.axis) {
      [[0, '22 nov'], [6, '28 nov'], [13, 'hoje']].forEach(function (a) {
        out += '<text x="' + x(a[0]).toFixed(1) + '" y="' + (h - 4) + '" class="ax" text-anchor="' + (a[0] === 0 ? 'start' : a[0] === 13 ? 'end' : 'middle') + '">' + a[1] + '</text>';
      });
    }
    return out + '</svg>';
  }

  /* ---------- abas ---------- */
  function tabGeral(p, M) {
    var maxW = M.signals[0].w;
    var html = '<div class="pv-grid">';

    // por que a Vela sinalizou
    var W = who(p);
    html += '<section class="pv-card pv-why span-2">' +
      '<div class="pv-ch"><div><div class="pv-eyebrow"><i class="spark-ico"></i>' + esc(M.why) + '</div>' +
      '<p class="pv-summary">' + esc(M.summary) + '</p></div></div>' +
      '<ol class="pv-signals">' + M.signals.map(function (s, i) {
        return '<li><span class="n">' + (i + 1) + '</span><div class="sg-main"><div class="sg-t">' + esc(s.title) + '</div><div class="sg-d">' + esc(s.detail) + '</div></div>' +
          '<div class="sg-src"><span class="src-tag">' + esc(s.src) + '</span>' + (s.premise ? premise : '') + '<span class="when">' + esc(s.when) + '</span></div>' +
          '<div class="sg-w" title="Peso deste sinal no risco"><span style="width:' + (s.w / maxW * 100) + '%"></span><b>' + s.w + '%</b></div></li>';
      }).join('') + '</ol>' +
      '<div class="pv-conclusion"><div><b>Conclusão da IA:</b> ' + esc(M.conclusion) + '</div><span class="pv-limit">Requer confirmação clínica</span></div>' +
      '</section>';

    // evolução do risco
    html += '<section class="pv-card pv-riskchart">' +
      '<div class="pv-ch"><div class="pv-eyebrow">Risco de internação · últimos 14 dias</div></div>' +
      '<div class="rc-head"><span class="rc-now">' + p.risk + '%</span><span class="rc-was">era ' + p.prev + '% há 7 dias</span></div>' +
      chart(p.series, null, { w: 320, h: 150, min: 0, max: 80, axis: true, yAxis: true, grid: [0, 20, 40, 60, 80], cls: 'risk', zones: [[40, 80, 'z-high'], [20, 40, 'z-medium']] }) +
      '<div class="rc-legend"><span><i class="lg-h"></i>Alto: 40% ou mais</span><span><i class="lg-m"></i>Médio: 20 a 39%</span></div>' +
      '</section>';

    // plano em andamento
    html += '<section class="pv-card pv-plan span-2">' +
      '<div class="pv-ch"><div class="pv-eyebrow">O que a Vela fez e o que vem</div><span class="pv-chip-live"><i></i>' + esc(M.chip) + '</span></div>' +
      '<ol class="pv-steps">' + M.plan.map(function (s) {
        return '<li class="' + (s.done ? 'done' : 'todo') + (s.key ? ' ok' : '') + '"><span class="dot"></span><span class="tm">' + s.t + '</span><span class="tx">' + (s.key ? '<b>' + esc(s.text) + '</b>' : esc(s.text)) + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="pv-rule"><div><span>' + esc(M.rule.name) + '</span><b>' + esc(M.rule.text) + '</b></div>' +
      '<button class="pv-btn" id="takeover">Assumir o caso</button></div>' +
      '</section>';

    // perspectiva
    html += '<section class="pv-card pv-outlook">' +
      '<div class="pv-ch"><div class="pv-eyebrow">Daqui para frente</div></div>' +
      M.outlook.map(function (o) {
        return '<div class="ol-item"><div class="ol-t">' + esc(o.title) + '</div><div class="ol-v t-' + o.tone + '">' + esc(o.value) + '</div>' +
          '<p>' + esc(o.text) + '</p><div class="ol-tags">' + o.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>';
      }).join('') + '</section>';

    // o normal dela x agora
    html += '<section class="pv-card span-3">' +
      '<div class="pv-ch"><div><div class="pv-eyebrow">O normal ' + W.dela + ' × agora</div><p class="pv-sub">A faixa cinza é o normal ' + W.da + ', aprendido nos últimos meses. Tudo é comparado com ' + W.ela + ' mesm' + (W.f ? 'a' : 'o') + ', não com uma média.</p></div></div>' +
      '<div class="pv-normal">' + M.normal.map(function (m) {
        var now = m.v[m.v.length - 1], out = now < m.band[0] || now > m.band[1];
        return '<div class="nm"><div class="nm-top"><span class="nm-l">' + esc(m.label) + '</span>' + (out ? '<span class="nm-flag">fora do normal</span>' : '<span class="nm-ok">normal</span>') + '</div>' +
          '<div class="nm-v">' + num(now, m.fmt) + '<small>' + m.unit + '</small></div>' +
          '<div class="nm-n">normal ' + W.dela + ': ' + num(m.band[0], m.fmt) + ' a ' + num(m.band[1], m.fmt) + ' ' + m.unit + '</div>' +
          chart(m.v, m.band, { w: 240, h: 64, cls: out ? 'bad' : '' }) +
          '<div class="nm-src">' + esc(m.src) + (m.premise ? ' ' + premise : '') + ' · 14 dias</div></div>';
      }).join('') + '</div></section>';

    return html + '</div>';
  }

  function tabSinais(M) {
    return '<div class="pv-grid cols-2">' + M.sources.map(function (s) {
      return '<section class="pv-card pv-src">' +
        '<div class="pv-ch"><div><div class="src-name">' + esc(s.name) + (s.premise ? ' ' + premise : '') + '</div><div class="pv-sub">' + esc(s.freq) + '</div></div>' +
        '<span class="pv-chip-live"><i></i>' + esc(s.status) + '</span></div>' +
        '<div class="src-kpis">' + s.kpis.map(function (k) { return '<div><span>' + esc(k[0]) + '</span><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div>' +
        (s.quote ? '<div class="src-quote">' + s.quote.map(function (q) {
          return '<div class="q' + (q[2] ? ' flag' : '') + (q[0] === 'IA' || q[0] === 'Vela' ? ' bot' : '') + '"><span class="who">' + esc(q[0]) + '</span><span class="say">' + esc(q[1]) + '</span></div>';
        }).join('') + '</div>' : '') +
        (s.tags ? '<div class="ol-tags">' + s.tags.map(function (t) { return '<span class="warn">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
        '<div class="src-note">' + esc(s.note) + '</div></section>';
    }).join('') + '</div>';
  }

  function tabRemedios(M) {
    return '<div class="pv-grid cols-3-1">' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Remédios em uso</div><p class="pv-sub">Retiradas da farmácia e adesão nos últimos 90 dias</p></div></div>' +
      '<div class="med-list">' + M.meds.map(function (m) {
        return '<div class="med' + (m.flag ? ' flagged' : '') + '"><div class="med-main"><div class="med-n">' + esc(m.name) + (m.novo ? '<span class="new">novo</span>' : '') + '</div>' +
          '<div class="med-d">' + esc(m.dose) + ' · ' + esc(m.why) + '</div><div class="med-by">' + esc(m.by) + '</div></div>' +
          '<div class="med-last"><span>Última retirada</span><b>' + esc(m.last) + '</b></div>' +
          '<div class="med-adh">' + (m.adherence == null ? '<span>Adesão</span><b>—</b>' :
            '<span>Adesão</span><div class="adh"><i style="width:' + m.adherence + '%" class="' + (m.adherence < 70 ? 'bad' : '') + '"></i></div><b>' + m.adherence + '%</b>') + '</div>' +
          (m.flag ? '<div class="med-flag">' + esc(m.flag) + '</div>' : '<div class="med-flag ok">Em dia</div>') + '</div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">Alertas</div></div>' +
      M.medAlerts.map(function (a) { return '<div class="alert a-' + a.tone + '"><b>' + esc(a.title) + '</b><p>' + esc(a.text) + '</p></div>'; }).join('') +
      '</section></div>';
  }

  function tabRede(p, M) {
    var W = who(p), maria = p.id === 'maria-souza';
    return '<div class="pv-grid cols-2">' +
      '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">Pessoas em volta ' + W.da + '</div></div>' +
      '<div class="people">' + M.people.map(function (x) {
        return '<div class="person"><span class="av">' + x.init + '</span><div><b>' + esc(x.name) + '</b><span>' + esc(x.role) + '</span><small>' + esc(x.info) + '</small></div></div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Consentimentos por fonte</div><p class="pv-sub">A equipe clínica vê os sinais; a gestão do plano vê só números agregados.</p></div></div>' +
      '<div class="consents">' + M.consents.map(function (c) {
        return '<div><span class="ck-ok">✓</span><b>' + esc(c[0]) + '</b><small>autorizado em ' + esc(c[1]) + '</small></div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Resumo semanal para a família</div><p class="pv-sub">Enviado ' + esc(M.famTo) + ' no WhatsApp, em linguagem simples</p></div></div>' +
      '<div class="bubble">' + esc(M.familyNote) + '</div>' + (maria ? '<a class="lnk solo" href="#/familia/maria-souza">Ver o que a Ana recebe <span class="arr">↗</span></a>' : '') + '</section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Resumo para o médico</div><p class="pv-sub">Uma página, enviada ao médico da família</p></div></div>' +
      '<div class="doc">' + M.doctorNote.map(function (l, i) { return i ? '<p>' + esc(l) + '</p>' : '<b>' + esc(l) + '</b>'; }).join('') + '</div>' + (maria ? '<a class="lnk solo" href="#/medico/maria-souza">Abrir o que o médico vê <span class="arr">↗</span></a>' : '') + '</section>' +
      '</div>';
  }

  function tabTempo(M) {
    var items = M.timeline.filter(function (e) { return !state.tl || e.type === state.tl; });
    return '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">Últimos 6 meses</div>' +
      '<div class="tl-filter">' + [['', 'Tudo']].concat(Object.keys(TL).map(function (k) { return [k, TL[k]]; })).map(function (f) {
        return '<button data-tl="' + f[0] + '" class="' + (state.tl === f[0] ? 'on' : '') + '">' + f[1] + '</button>';
      }).join('') + '</div></div>' +
      '<ol class="timeline">' + items.map(function (e) {
        return '<li class="t-' + e.type + '"><div class="tl-date"><b>' + e.d + '</b><span>' + e.t + '</span></div><span class="tl-dot"></span>' +
          '<div class="tl-body"><div class="tl-t">' + esc(e.title) + '<span class="tl-type">' + TL[e.type] + '</span></div><div class="tl-x">' + esc(e.text) + '</div></div></li>';
      }).join('') + '</ol></section>';
  }

  /* ---------- tela ---------- */
  function render(app, p, D, toast, mode) {
    var M = DETAIL[p.id], b = band(p.risk);
    app.classList.toggle('pv-again', !!mode);
    app.classList.toggle('pv-still', mode === 'still');
    var body = state.tab === 'sinais' ? tabSinais(M) : state.tab === 'remedios' ? tabRemedios(M) : state.tab === 'rede' ? tabRede(p, M) : state.tab === 'tempo' ? tabTempo(M) : tabGeral(p, M);
    app.innerHTML =
      '<a class="pv-back" href="' + state.back[0] + '">← ' + state.back[1] + '</a>' +
      '<section class="pv-hero">' +
      '<div class="pv-photo"><img src="assets/fotos/' + p.id + '.jpg" alt=""></div>' +
      '<div class="pv-id">' +
      '<div class="pv-status"><span class="chip-st s-' + p.status + '"><i></i>' + D.statuses[p.status] + '</span><span class="pv-carteira">Carteirinha •••• ' + p.card + '</span></div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pv-meta">' + p.age + ' anos · ' + esc(p.hood) + ', ' + D.regions[p.region] + ' · ' + esc(M.lives) + '</div>' +
      '<div class="tags">' + p.conds.map(function (c) { return '<span>' + D.conditions[c] + '</span>'; }).join('') + '</div>' +
      '<div class="pv-intake">' + esc(M.intake) + '</div>' +
      '<div class="pv-actions"><button class="pv-btn" data-demo>' + esc(M.contacts.self) + '</button><button class="pv-btn" data-demo>' + esc(M.contacts.family) + '</button></div>' +
      '</div>' +
      '<div class="pv-risk r-' + b + '">' +
      '<div class="pv-ringwrap">' + ring(p) + '<div class="pv-ringtxt"><b>' + p.risk + '%</b><span><strong class="rw">' + ({ high: 'Alto', medium: 'Médio', low: 'Baixo' })[b] + '</strong>risco em 30 dias</span></div></div>' +
      '<div class="pv-riskinfo"><div class="ri"><span>Há 7 dias</span><b>' + p.prev + '%</b></div>' +
      '<div class="ri"><span>Rotina hoje</span><b class="' + (p.change === 'nenhuma' ? '' : 'bad') + '">' + esc(M.changeText) + '</b></div>' +
      '<div class="ri"><span>Intervenções da Vela</span><b>' + p.actions.total + ' em 90 dias</b></div></div>' +
      '</div></section>' +
      '<nav class="pv-tabs" role="tablist">' + TABS.map(function (t) {
        return '<button role="tab" data-tab="' + t[0] + '" class="' + (state.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
      }).join('') + '</nav>' +
      '<div class="pv-body">' + body + '</div>';

    app.querySelectorAll('.pv-tabs button').forEach(function (bt) {
      bt.addEventListener('click', function () { state.tab = bt.dataset.tab; render(app, p, D, toast, 'tab'); });
    });
    var tk = app.querySelector('#takeover');
    if (tk) tk.addEventListener('click', function () { toast('Demonstração: o caso passaria para você e a Vela deixaria de agir sozinha com ' + who(p).a + '.'); });
    app.querySelectorAll('[data-tl]').forEach(function (bt) {
      bt.addEventListener('click', function () { state.tl = bt.dataset.tl; render(app, p, D, toast, 'still'); });
    });
    app.querySelectorAll('[data-demo]').forEach(function (bt) {
      bt.addEventListener('click', function () { toast('Demonstração: aqui a coordenadora ligaria ou mandaria mensagem.'); });
    });
  }

  return {
    has: function (id) { return !!DETAIL[id]; },
    add: function (id, d) { DETAIL[id] = d; },
    detail: function (id) { return DETAIL[id]; },
    render: function (app, p, D, toast, back) { state.tab = 'geral'; state.tl = ''; if (back) state.back = back; render(app, p, D, toast); window.scrollTo(0, 0); }
  };
})();
