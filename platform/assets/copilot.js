/* Plataforma Vela (demo): Especialista Vela.
   Fechado: um botão. Mouse em cima: vira uma barra de escrever. Clique na barra: abre o chat, com várias conversas.
   Na demonstração, as respostas vêm de regras sobre os dados fictícios, não de um modelo de linguagem. */
window.VelaCopilot = (function () {
  var api = {};
  var LEAF = '<svg viewBox="0 0 32 32"><path d="M16 5C10.5 10.5 9.5 18 16 27C22.5 18 21.5 10.5 16 5Z" fill="#fff"/></svg>';

  function answers(D) {
    var K = VelaKPI, R = K.risk, F = K.forecast, Rz = K.results, P = K.portfolio;
    return [
      { k: ['melhor dos ' + R.high], q: 'Como podemos cuidar melhor dos ' + R.high + ' idosos de risco alto?',
        a: 'Hoje a Vela liga todo dia para eles, marca teleconsulta em até 24 h e avisa a família. Com a rede da Avena dá para ir além:<ol>' +
          '<li><b>Visita de enfermagem em casa</b> para os 11 com remédio em falta, em até 48 h.</li>' +
          '<li><b>Entrega automática de remédio</b> quando a retirada atrasar 2 dias, sem esperar a ligação.</li>' +
          '<li><b>Cardiologista em 7 dias</b> para os 9 com insuficiência cardíaca e rotina mudando.</li></ol>Quer que eu monte essas regras para a aprovação do médico do plano?' },
      { k: ['melhor dos ' + R.medium], q: 'Como podemos cuidar melhor dos ' + R.medium + ' idosos de risco médio?',
        a: 'É a faixa onde mais gente sobe para o risco alto. Três ideias com a rede da Avena:<ol>' +
          '<li><b>Revisão de remédios por farmacêutico</b> para os 33 com remédio atrasado.</li>' +
          '<li><b>Medidor de pressão em casa</b> para os 41 com pressão ou glicemia fora do normal.</li>' +
          '<li><b>Consulta de rotina antecipada</b> para os 28 em pós-alta, antes do fim de ano.</li></ol>Quer que eu estime quantos deixariam de subir de faixa?' },
      { k: ['melhor dos ' + VelaUI.fmt(R.low)], q: 'Como podemos cuidar melhor dos ' + VelaUI.fmt(R.low) + ' idosos de risco baixo?',
        a: 'Aqui o objetivo é manter: 96% responderam a Vela esta semana. Dá para <b>trocar a ligação semanal por quinzenal</b> em quem está estável há 90 dias e usar o tempo da equipe no risco alto. E chamar os 26% sem relógio ou celular ligados para configurar com a família.' },
      { k: ['risco alto', 'alto risco', 'mais grave', 'maior risco', 'piores'], q: 'Quantos idosos estão em risco alto?',
        a: '<b>' + R.high + ' idosos</b> estão em risco alto hoje (40% ou mais de chance de internação em 30 dias), ' + R.wk.high + ' a mais que há uma semana. ' + K.highWeek.withCare + ' deles já têm consulta ou visita marcada.' },
      { k: ['previs', 'próximos dias', 'proximos dias', 'semana que vem', 'esperad', 'quantas internações'], q: 'Quantas internações estão previstas?',
        a: 'A Vela espera <b>' + F.week + ' internações nos próximos 7 dias</b> (entre ' + F.weekRange + ') e ' + F.month + ' em 30 dias. Numa semana normal seriam cerca de 9: o calor de quinta e sexta puxa para cima. ' + F.fromHigh + '% devem vir dos ' + R.high + ' idosos de risco alto.' },
      { k: ['maria', 'souza'], q: 'Por que a Maria Souza foi sinalizada?',
        a: 'O risco da Maria subiu de 18% para <b>72%</b> em 7 dias. Ela dorme 4,8 h (normal: 6,5 a 7,5 h), acorda 6 vezes por noite, falou com falta de ar na ligação de hoje e o diurético acabou há 9 dias. Pela regra de cuidado da Avena, a Vela marcou teleconsulta para hoje às 14h30 com a Dra. Helena Prado e avisou a filha.' },
      { k: ['equipe', 'precisa', 'encaminh', 'fila'], q: 'Quem precisa da equipe hoje?',
        a: '<b>3 casos</b>: Joaquim Teixeira (sem contato desde segunda), José Almeida (piora apesar do cuidado) e Sebastião Lima (recusou o retorno do pós-alta). Nos últimos 30 dias foram ' + K.team.month + ', e o principal motivo é idoso sem contato (31%).' },
      { k: ['econom', 'custo', 'gasto', 'dinheiro', 'retorno', 'roi', 'evitad', 'a menos'], q: 'Quanto a carteira gastou a menos?',
        a: 'Em novembro, a carteira teve <b>' + Rz.avoidedMonth + ' internações a menos</b> que o grupo de comparação, cerca de <b>' + Rz.savedMonth + '</b> a menos em internação, contra ' + Rz.feeMonth + ' pagos à Vela. Desde março: ' + Rz.avoidedYear + ' internações a menos e ' + Rz.savedYear + '.' },
      { k: ['taxa', 'comparação', 'comparacao', 'resultado'], q: 'Como está a taxa de internação?',
        a: 'A taxa de internação em 30 dias está em <b>' + Rz.rate + '</b>, contra ' + Rz.cmpRate + ' no grupo de comparação com o mesmo perfil, sem a Vela: <b>' + Rz.drop + '</b>. A diferença começou em março, quando a Vela entrou.' },
      { k: ['calor', 'clima', 'temperatura'], q: 'O que a Vela vai fazer na onda de calor?',
        a: 'Amanhã a máxima é de 34 °C. <b>418 idosos</b> com diurético ou que moram sozinhos vão receber ligação de hidratação entre 14h e 17h. Quem não atender recebe nova tentativa e a família é avisada.' },
      { k: ['pós-alta', 'pos-alta', 'pós alta', 'alta hospitalar', 'internados'], q: 'Como está o pós-alta?',
        a: '<b>' + P.postDischarge + ' idosos</b> estão no pós-alta de 30 dias. ' + P.hospitalized + ' estão internados hoje e 5 altas são previstas até segunda; eles entram no acompanhamento assim que saem.' },
      { k: ['sozinho', 'sozinha'], q: 'Quantos moram sozinhos?',
        a: '<b>' + P.alone + ' idosos</b> moram sozinhos (31% da carteira). Para eles, a Vela também usa a conta de luz, com consentimento, para perceber mudanças na rotina.' },
      { k: ['fim de ano', 'natal', 'feriado', 'agenda'], q: 'E o fim de ano?',
        a: 'Entre 24/12 e 1/1 a rede atende com agenda reduzida. A Vela vai antecipar consultas de <b>63 idosos</b> de risco alto e médio para antes do dia 22. Para isso, precisa de horários na rede.' }
    ];
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function escq(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function mount(root, D) {
    var A = answers(D);
    function find(q) { return A.filter(function (x) { return x.q === q; })[0]; }
    var GREET = 'Olá, Carla. Pergunte sobre risco, previsão, pacientes ou resultados da carteira.';
    var chats = [
      { id: 1, title: 'Carteira hoje', when: 'agora', msgs: [] },
      { id: 2, title: 'Onda de calor amanhã', when: '08:12', msgs: [['me', 'O que a Vela vai fazer na onda de calor?'], ['bot', find('O que a Vela vai fazer na onda de calor?').a]] },
      { id: 3, title: 'Resultado de novembro', when: 'ontem', msgs: [['me', 'Como está a taxa de internação?'], ['bot', find('Como está a taxa de internação?').a], ['me', 'Quanto a carteira gastou a menos?'], ['bot', find('Quanto a carteira gastou a menos?').a]] },
      { id: 4, title: 'Fim de ano na rede', when: '2 dez', msgs: [['me', 'E o fim de ano?'], ['bot', find('E o fim de ano?').a]] }
    ];
    var cur = chats[0], seq = 5;

    root.className = 'cp';
    root.innerHTML =
      '<div class="cp-panel" role="dialog" aria-label="Especialista Vela">' +
      '<aside class="cp-side"><div class="cp-side-h"><span class="mono">Conversas</span><button class="cp-new" title="Nova conversa">+ Nova</button></div><div class="cp-list"></div>' +
      '<div class="cp-side-f">Respostas a partir dos dados desta carteira</div></aside>' +
      '<section class="cp-main"><div class="cp-h"><div class="cp-av">' + LEAF + '</div><div><b>Especialista Vela</b><span class="cp-title"></span></div><button class="cp-x" aria-label="Fechar">✕</button></div>' +
      '<div class="cp-msgs"></div><div class="cp-sug"></div>' +
      '<form class="cp-in cp-form-main"><input class="cp-q" placeholder="Pergunte à Vela" autocomplete="off"><button aria-label="Enviar"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg></button></form>' +
      '<div class="cp-foot">Demonstração: respostas montadas a partir dos dados desta plataforma.</div></section></div>' +
      '<div class="cp-bar"><form class="cp-pill"><input class="cp-pq" placeholder="Pergunte à Vela sobre a carteira" autocomplete="off" tabindex="-1"></form>' +
      '<button class="cp-fab" aria-label="Especialista Vela">' + LEAF + '</button></div>';

    var bar = root.querySelector('.cp-bar'), fab = root.querySelector('.cp-fab'), pill = root.querySelector('.cp-pq');
    var list = root.querySelector('.cp-list'), msgs = root.querySelector('.cp-msgs'), sug = root.querySelector('.cp-sug');
    var input = root.querySelector('.cp-q'), title = root.querySelector('.cp-title');
    var hideT;

    /* barra: abre só com o mouse em cima do botão */
    function expand() { clearTimeout(hideT); if (!root.classList.contains('open')) { bar.classList.add('wide'); pill.tabIndex = 0; } }
    function shrink() { if (document.activeElement === pill || pill.value) return; hideT = setTimeout(function () { bar.classList.remove('wide'); pill.tabIndex = -1; }, 450); }
    fab.addEventListener('mouseenter', expand);
    bar.addEventListener('mouseenter', function () { if (bar.classList.contains('wide')) clearTimeout(hideT); });
    bar.addEventListener('mouseleave', shrink);
    pill.addEventListener('blur', shrink);

    /* chat: abre ao clicar na barra */
    function open(focus) {
      clearTimeout(hideT);
      root.classList.add('open'); bar.classList.remove('wide');
      var t = pill.value; pill.value = ''; pill.blur();
      if (t) input.value = t;
      if (focus !== false) setTimeout(function () { input.focus(); }, 60);
    }
    function close() { root.classList.remove('open'); input.blur(); }
    pill.addEventListener('mousedown', function (e) { e.preventDefault(); open(); });
    pill.addEventListener('focus', function () { open(); });
    fab.addEventListener('click', function () { if (root.classList.contains('open')) close(); else open(); });
    root.querySelector('.cp-x').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) close(); });
    document.addEventListener('mousedown', function (e) { if (root.classList.contains('open') && !root.contains(e.target)) close(); });

    function drawList() {
      list.innerHTML = chats.map(function (c) {
        return '<button class="cp-li' + (c === cur ? ' on' : '') + '" data-c="' + c.id + '"><b>' + escq(c.title) + '</b><small>' + c.when + '</small></button>';
      }).join('');
    }
    function drawChat() {
      title.textContent = cur.title;
      msgs.innerHTML = '';
      msgs.appendChild(el('div', 'cp-m bot', GREET));
      cur.msgs.forEach(function (m) { msgs.appendChild(el('div', 'cp-m ' + m[0], m[0] === 'me' ? escq(m[1]) : m[1])); });
      drawSug(); msgs.scrollTop = msgs.scrollHeight;
    }
    function drawSug(hit) {
      var asked = cur.msgs.map(function (m) { return m[1]; });
      var rest = A.slice(3).filter(function (x) { return x !== hit && asked.indexOf(x.q) < 0; }).slice(0, 3);
      sug.innerHTML = rest.map(function (x) { return '<button data-i="' + A.indexOf(x) + '">' + x.q + '</button>'; }).join('');
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      cur = chats.filter(function (c) { return c.id === +b.dataset.c; })[0]; drawList(); drawChat(); input.focus();
    });
    root.querySelector('.cp-new').addEventListener('click', function () {
      if (cur.msgs.length === 0) { input.focus(); return; }
      cur = { id: seq++, title: 'Nova conversa', when: 'agora', msgs: [] }; chats.unshift(cur); drawList(); drawChat(); input.focus();
    });

    function ask(q) {
      if (cur.msgs.length === 0 && cur.title !== 'Carteira hoje') { cur.title = q.length > 34 ? q.slice(0, 32) + '…' : q; drawList(); title.textContent = cur.title; }
      cur.msgs.push(['me', q]);
      msgs.appendChild(el('div', 'cp-m me', escq(q)));
      var t = q.toLowerCase(), hit = A.filter(function (x) { return x.k.some(function (k) { return t.indexOf(k) >= 0; }); })[0];
      var typing = el('div', 'cp-m bot typing', '<i></i><i></i><i></i>');
      msgs.appendChild(typing); msgs.scrollTop = msgs.scrollHeight;
      setTimeout(function () {
        typing.remove();
        var a = hit ? hit.a : 'Nesta demonstração eu respondo sobre risco da carteira, previsão de internações, quem precisa da equipe, a Maria Souza, resultados, onda de calor, pós-alta e fim de ano.';
        cur.msgs.push(['bot', a]);
        msgs.appendChild(el('div', 'cp-m bot', a));
        drawSug(hit); msgs.scrollTop = msgs.scrollHeight;
      }, 700);
    }
    sug.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(A[+b.dataset.i].q); });
    root.querySelector('.cp-form-main').addEventListener('submit', function (e) {
      e.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ''; ask(q);
    });

    /* usado por outras telas: abre uma conversa nova já com a pergunta */
    api.ask = function (q) {
      open(false);
      if (cur.msgs.length) { cur = { id: seq++, title: 'Nova conversa', when: 'agora', msgs: [] }; chats.unshift(cur); }
      cur.title = q.length > 34 ? q.slice(0, 32) + '…' : q;
      drawList(); drawChat(); ask(q);
    };

    drawList(); drawChat();
  }
  api.mount = mount;
  return api;
})();
