/* Plataforma Vela (demo): Vela Specialist.
   Fechado: um botão. Mouse em cima: vira uma barra de escrever. Clique na barra: abre o chat, com várias conversas.
   Na demonstração, as respostas vêm de regras sobre os dados fictícios, não de um modelo de linguagem. */
window.VelaCopilot = (function () {
  var api = {};
  var LEAF = '<svg class="vs" viewBox="0 0 432.7 432.7" aria-hidden="true"><use href="#vela-s"/></svg>';

  function answers(D) {
    var K = VelaKPI, R = K.risk, F = K.forecast, Rz = K.results, P = K.portfolio;
    return [
      { k: ['the ' + R.high + ' high-risk', 'melhor dos ' + R.high], q: 'How can we better care for the ' + R.high + ' high-risk seniors?',
        a: 'Today Vela calls them every day, books a video visit within 24 h, and notifies the family. With the Avena network, we could go further:<ol>' +
          '<li><b>At-home nurse visit</b> within 48 h for the 11 who are out of medication.</li>' +
          '<li><b>Automatic medication delivery</b> when a refill is 2 days late, without waiting for the call.</li>' +
          '<li><b>Cardiologist visit within 7 days</b> for the 9 with heart failure whose routine is changing.</li></ol>Want me to set up these care rules?' },
      { k: ['the ' + R.medium + ' medium-risk', 'melhor dos ' + R.medium], q: 'How can we better care for the ' + R.medium + ' medium-risk seniors?',
        a: 'This group has the most people moving up to high risk. Three ideas using the Avena network:<ol>' +
          '<li><b>Pharmacist medication review</b> for the 33 who are late on refills.</li>' +
          '<li><b>Home blood pressure monitor</b> for the 41 with blood pressure or glucose out of range.</li>' +
          '<li><b>Earlier routine visit</b> for the 28 in the post-discharge period, before the holidays.</li></ol>Want me to estimate how many would avoid moving up a risk level?' },
      { k: ['the ' + VelaUI.fmt(R.low) + ' low-risk', 'melhor dos ' + VelaUI.fmt(R.low)], q: 'How can we better care for the ' + VelaUI.fmt(R.low) + ' low-risk seniors?',
        a: 'Here the goal is to keep them stable: 96% replied to Vela this week. We could <b>switch the weekly call to every two weeks</b> for those who have been stable for 90 days and focus the team’s time on high-risk seniors. We could also help the 26% without a connected smartwatch or phone get set up, with their family’s help.' },
      { k: ['risco alto', 'alto risco', 'mais grave', 'maior risco', 'piores', 'high risk', 'high-risk', 'highest risk', 'most at risk', 'sickest'], q: 'How many seniors are at high risk?',
        a: '<b>' + R.high + ' seniors</b> are at high risk today (a 40% or higher chance of hospitalization within 30 days), ' + R.wk.high + ' more than a week ago. ' + K.highWeek.withCare + ' of them already have an appointment or visit booked.' },
      { k: ['previs', 'próximos dias', 'proximos dias', 'semana que vem', 'esperad', 'quantas internações', 'forecast', 'predict', 'expect', 'next few days', 'coming days', 'next week', 'how many hospitalizations'], q: 'How many hospitalizations are expected?',
        a: 'Vela expects <b>' + F.week + ' hospitalizations in the next 7 days</b> (range ' + F.weekRange + ') and ' + F.month + ' in the next 30 days. A typical week is about 9; the heat on Thursday and Friday pushes it up. ' + F.fromHigh + '% are expected to come from the ' + R.high + ' high-risk seniors.' },
      { k: ['maria', 'souza'], q: 'Why was Maria Souza flagged?',
        a: 'Maria’s risk rose from 18% to <b>72%</b> in 7 days. She’s sleeping 4.8 h (baseline: 6.5–7.5 h), wakes up 6 times a night, sounded short of breath on today’s call, and ran out of her diuretic 9 days ago. Under Avena’s care rule, Vela booked a video visit with Dr. Helena Prado for today at 14:30 and notified her daughter.' },
      { k: ['equipe', 'precisa', 'encaminh', 'fila', 'team', 'needs', 'escalat', 'queue'], q: 'Who needs the team today?',
        a: '<b>3 cases</b>: Francisco Oliveira (his caregiver reported swollen ankles), Joaquim Teixeira (his family asked to pause the calls), and Lourdes Pereira (she fell and declined the emergency button). There were ' + K.team.month + ' in the last 30 days, and the top reason was not being able to reach the senior (31%).' },
      { k: ['econom', 'custo', 'gasto', 'dinheiro', 'retorno', 'roi', 'evitad', 'a menos', 'save', 'saving', 'cost', 'spend', 'spent', 'money', 'return', 'avoided', 'fewer'], q: 'How much did we save on hospitalizations?',
        a: 'In November, your members had <b>' + Rz.avoidedMonth + ' fewer hospitalizations</b> than the comparison group, about <b>' + Rz.savedMonth + '</b> less in hospital spending, versus ' + Rz.feeMonth + ' paid to Vela. Since March: ' + Rz.avoidedYear + ' fewer hospitalizations and ' + Rz.savedYear + ' less in spending.' },
      { k: ['taxa', 'comparação', 'comparacao', 'resultado', 'rate', 'comparison', 'result'], q: 'What’s the hospitalization rate?',
        a: 'The 30-day hospitalization rate is <b>' + Rz.rate + '</b>, vs. ' + Rz.cmpRate + ' in a comparison group with the same profile but without Vela: <b>' + Rz.drop + '</b>. The gap opened in March, when Vela started.' },
      { k: ['calor', 'clima', 'temperatura', 'heat', 'weather', 'temperature'], q: 'What will Vela do during the heat wave?',
        a: 'Tomorrow’s high is 34 °C. <b>418 seniors</b> on diuretics or living alone will get a hydration call between 14:00 and 17:00. Anyone who doesn’t pick up gets a second call, and the family is notified.' },
      { k: ['pós-alta', 'pos-alta', 'pós alta', 'alta hospitalar', 'internados', 'post-discharge', 'discharge', 'hospitalized', 'in the hospital'], q: 'How is post-discharge follow-up going?',
        a: '<b>' + P.postDischarge + ' seniors</b> are in the 30-day post-discharge period. ' + P.hospitalized + ' are in the hospital today, and 5 are expected to be discharged by Monday. Their follow-up starts as soon as they leave.' },
      { k: ['sozinho', 'sozinha', 'alone', 'by themselves'], q: 'How many seniors live alone?',
        a: '<b>' + P.alone + ' seniors</b> live alone (31% of your members). For them, Vela also uses power usage data (Open Energy), with consent, to spot changes in routine.' },
      { k: ['fim de ano', 'natal', 'feriado', 'agenda', 'holiday', 'christmas', 'new year', 'year-end', 'year end', 'schedule'], q: 'What about the holidays?',
        a: 'From Dec 24 to Jan 1, the network runs on a reduced schedule. Vela will move appointments for <b>63 high- and medium-risk seniors</b> to before Dec 22. To do that, it needs open appointment slots in the network.' }
    ];
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function escq(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function mount(root, D) {
    var A = answers(D);
    function find(q) { return A.filter(function (x) { return x.q === q; })[0]; }
    var GREET = 'Hi! Ask me about risk, forecasts, patients, or results across your members.';
    var chats = [
      { id: 1, title: 'Your members today', when: 'now', msgs: [] },
      { id: 2, title: 'Heat wave tomorrow', when: '08:12', msgs: [['me', 'What will Vela do during the heat wave?'], ['bot', find('What will Vela do during the heat wave?').a]] },
      { id: 3, title: 'November results', when: 'yesterday', msgs: [['me', 'What’s the hospitalization rate?'], ['bot', find('What’s the hospitalization rate?').a], ['me', 'How much did we save on hospitalizations?'], ['bot', find('How much did we save on hospitalizations?').a]] },
      { id: 4, title: 'Network during the holidays', when: 'Dec 2', msgs: [['me', 'What about the holidays?'], ['bot', find('What about the holidays?').a]] }
    ];
    var cur = chats[0], seq = 5;

    root.className = 'cp';
    root.innerHTML =
      '<div class="cp-panel" role="dialog" aria-label="Vela Specialist">' +
      '<aside class="cp-side"><div class="cp-side-h"><span class="mono">Chats</span><button class="cp-new" title="New chat">+ New</button></div><div class="cp-list"></div>' +
      '<div class="cp-side-f">Answers based on your member data</div></aside>' +
      '<section class="cp-main"><div class="cp-h"><div class="cp-av">' + LEAF + '</div><div><b>Vela Specialist</b><span class="cp-title"></span></div><button class="cp-x" aria-label="Close">✕</button></div>' +
      '<div class="cp-msgs"></div><div class="cp-sug"></div>' +
      '<form class="cp-in cp-form-main"><input class="cp-q" placeholder="Ask Vela" autocomplete="off"><button aria-label="Send"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg></button></form>' +
      '<div class="cp-foot">Demo: answers are built from this platform’s data.</div></section></div>' +
      '<div class="cp-bar"><form class="cp-pill"><input class="cp-pq" placeholder="Ask Vela about your members" autocomplete="off" tabindex="-1"></form>' +
      '<button class="cp-fab" aria-label="Vela Specialist">' + LEAF + '</button></div>';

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
      cur = { id: seq++, title: 'New chat', when: 'now', msgs: [] }; chats.unshift(cur); drawList(); drawChat(); input.focus();
    });

    function ask(q) {
      if (cur.msgs.length === 0 && cur.title !== 'Your members today') { cur.title = q.length > 34 ? q.slice(0, 32) + '…' : q; drawList(); title.textContent = cur.title; }
      cur.msgs.push(['me', q]);
      msgs.appendChild(el('div', 'cp-m me', escq(q)));
      var t = q.toLowerCase(), hit = A.filter(function (x) { return x.k.some(function (k) { return t.indexOf(k) >= 0; }); })[0];
      var typing = el('div', 'cp-m bot typing', '<i></i><i></i><i></i>');
      msgs.appendChild(typing); msgs.scrollTop = msgs.scrollHeight;
      setTimeout(function () {
        typing.remove();
        var a = hit ? hit.a : 'In this demo, I can answer questions about member risk, the hospitalization forecast, who needs the team, Maria Souza, results, the heat wave, post-discharge, and the holidays.';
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
      if (cur.msgs.length) { cur = { id: seq++, title: 'New chat', when: 'now', msgs: [] }; chats.unshift(cur); }
      cur.title = q.length > 34 ? q.slice(0, 32) + '…' : q;
      drawList(); drawChat(); ask(q);
    };

    drawList(); drawChat();
  }
  api.mount = mount;
  return api;
})();
