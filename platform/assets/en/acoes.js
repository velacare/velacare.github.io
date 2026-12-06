/* Plataforma Vela (demo): aba Ações. O que foi feito com cada mudança percebida: a Vela resolve sozinha, aciona a rede do plano
   ou passa para a equipe do plano. A mesma tela serve às duas visões:
   - plano: só a Avena;
   - Vela: todos os planos, com filtro. Dados fictícios. */
window.VelaAcoes = (function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('en-US'); }

  /* n = [mudanças percebidas, a Vela resolveu sozinha, acionou a rede do plano, foi para a equipe do plano] nas últimas 24 h */
  var PLANS = [
    { id: 'avena', name: 'Avena', short: 'Avena', n: [38, 25, 10, 3], first: 14, post: 64, ret: 58, net: [41, 19, 12, 3, 1], meds: 58 },
    { id: 'p2', name: 'Norvale', short: 'Norvale', n: [61, 40, 16, 5], first: 11, post: 104, ret: 97, net: [66, 31, 20, 5, 2], meds: 92 },
    { id: 'p3', name: 'Marévia', short: 'Marévia', n: [24, 15, 7, 2], first: 19, post: 41, ret: 36, net: [24, 11, 7, 1, 1], meds: 35 }
  ];
  /* camada 2: o que a rede do plano faz quando a Vela aciona */
  var NET = [
    ['Video visit', 'booked within 2 h on average'],
    ['Medication change', 'a network doctor reviews it the same day'],
    ['At-home test', 'sample collected the next day'],
    ['Home care', 'starts within 2 days'],
    ['SAMU ambulance', 'called right away under the emergency rule']
  ];
  var COLS = [
    ['now', 'Just noticed', 'Vela is already on it'],
    ['ia', 'Vela handled it', 'called, advised, ordered meds, told the family'],
    ['rede', 'Called on the plan network', 'video visit, at-home test, med change, home care, SAMU'],
    ['exc', 'Went to the plan’s team', 'outside the care rules']
  ];

  /* cartões do quadro: [coluna, plano, nome, o que foi feito, hora] */
  var CARDS = [
    ['ia', 'avena', 'Benedito Carvalho', 'Answered the good-morning message: went to the market. Meds on track.', '09:33'],
    ['ia', 'avena', 'Irene Nascimento', 'Reminded her daughter to renew the blood-thinner prescription before Friday.', '09:27'],
    ['ia', 'avena', 'Conceição Rodrigues', 'Post-discharge day 19: weight stable, no shortness of breath.', '08:30'],
    ['rede', 'avena', 'Geraldo Ribeiro', 'Racing heart for 5 days: at-home ECG on Friday.', '09:22'],
    ['rede', 'avena', 'José Almeida', 'Rescue inhaler 6 times a day: video visit with the pulmonologist today at 16:00.', '09:20'],
    ['rede', 'avena', 'Antônia Ferreira', 'Weight up 1.8 kg: home care visit at 11:00, with a blood draw.', '09:10'],
    ['rede', 'avena', 'Lourdes Pereira', 'Fell yesterday and got up on her own: at-home gait test on Thursday.', '09:00'],
    ['rede', 'avena', 'Sebastião Lima', 'Post-discharge day 6: follow-up X-ray booked at a network clinic for Dec 10.', '08:51'],
    ['exc', 'avena', 'Francisco Oliveira', 'His caregiver says his ankles are swollen. Went to Avena’s team.', '08:25'],
    ['exc', 'avena', 'Joaquim Teixeira', 'Family asked to pause the calls. Avena’s team will talk to them today.', '07:50'],
    ['ia', 'p2', 'Oswaldo Moreira', 'Picked up his blood pressure meds yesterday, on time.', '08:30'],
    ['rede', 'p2', 'Raimundo Santos', 'At-home potassium test with a Norvale lab tomorrow at 7:00.', '09:36'],
    ['exc', 'p2', 'Oswaldo Moreira', 'Chest pain on the call: SAMU and family called right away. Norvale’s team is following up.', '09:39'],
    ['exc', 'p2', 'Raimundo Santos', 'Declined the appointment twice. Went to Norvale’s team.', '09:06'],
    ['ia', 'p3', 'Helena Costa', '34 °C heat tomorrow: reminder to drink water and use the fan.', '09:15'],
    ['rede', 'p3', 'Helena Costa', 'Video visit with Marévia’s clinic today at 16:00.', '08:47'],
    ['exc', 'p3', 'Aparecida Gomes', 'Smartwatch detected a fall and she didn’t answer. Marévia’s team took over.', '09:31']
  ];
  /* o que chega em "Percebeu agora" e depois anda para a coluna certa: [plano, nome, sinal, destino, o que foi feito] */
  var INCOMING = [
    ['avena', 'Maria Souza', 'Risk rose from 18% to 72%: poor sleep, tired voice, weight up 1.4 kg.', 'rede', 'Video visit with Dr. Helena at 14:30. Furosemide on the way.'],
    ['p2', 'Raimundo Santos', 'Didn’t pick up his blood pressure meds on time.', 'ia', 'Ordered from the pharmacy and told his daughter. Delivery at 15:00.'],
    ['avena', 'Benedito Carvalho', 'Steps dropped by half yesterday.', 'ia', 'Called: it rained and he stayed home. Will check again tomorrow.'],
    ['p3', 'Helena Costa', 'New cough in her good-morning voice note.', 'rede', 'Video visit with Marévia’s clinic today at 17:00.'],
    ['avena', 'Irene Nascimento', 'Didn’t answer the good-morning message.', 'ia', 'Called at 10:00: she was at physical therapy. All good.'],
    ['p3', 'Aparecida Gomes', 'Her neighbor says she has hip pain.', 'rede', 'Nurse visit from Marévia today at 15:00.']
  ];
  /* pós-alta com nome e foto na régua (só da Avena) */
  var POSTNAMED = [['Sebastião Lima', 6, 'pneumonia'], ['Conceição Rodrigues', 19, 'heart failure'], ['Irene Nascimento', 27, 'fracture']];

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
      ? '<header class="ph"><div><span class="eb">Vela operations center · Actions · last 24 h</span><h1>What was done about <em>each change</em></h1>' +
        '<p>Vela handles what each plan’s care rules cover, calls on the plan network when needed and sends the rest to the plan’s team</p></div>' +
        '<div class="ph-act"><div class="cv-filt ac-pf" id="ac-pf"><button data-p=""' + (!state.plan ? ' class="on"' : '') + '>All</button>' +
        PLANS.map(function (p) { return '<button data-p="' + p.id + '"' + (state.plan === p.id ? ' class="on"' : '') + '>' + p.short + '</button>'; }).join('') + '</div></div></header>'
      : '<header class="ph"><div><span class="eb">Actions · last 24 h</span><h1>What was done about <em>each change</em></h1>' +
        '<p>Vela handles what Avena’s care rules cover, calls on the Avena network when needed and sends the rest to your team</p></div>' +
        '<div class="ph-act"><span class="cv-live"><i></i>live</span></div></header>';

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
      kc(1, 'Changes noticed', n[0], 'sleep, breathing, meds, routine', showPlan ? byPlan(0) : [['From calls or voice notes', Math.round(n[0] * .45)], ['From smartwatch or phone', Math.round(n[0] * .3)], ['From family or pharmacy', n[0] - Math.round(n[0] * .45) - Math.round(n[0] * .3)]]) +
      kc(2, 'Handled by Vela', n[1], Math.round(n[1] / n[0] * 100) + '% of changes', showPlan ? byPlan(1) : [['Called and advised', Math.round(n[1] * .48)], ['Ordered meds from the pharmacy', Math.round(n[1] * .24)], ['Told the family', n[1] - Math.round(n[1] * .48) - Math.round(n[1] * .24)]]) +
      kc(3, 'Called on the plan network', n[2], 'video visit, test, meds', showPlan ? byPlan(2) : [['Video visit', Math.round(n[2] * .4)], ['At-home test', Math.round(n[2] * .3)], ['Medication change', n[2] - Math.round(n[2] * .4) - Math.round(n[2] * .3)]]) +
      kc(4, 'Went to the plan’s team', n[3], 'outside the care rules', showPlan ? byPlan(3) : [['Declined guidance', Math.ceil(n[3] / 3)], ['Couldn’t be reached', Math.floor(n[3] / 3)], ['Family request', n[3] - Math.ceil(n[3] / 3) - Math.floor(n[3] / 3)]]) +
      kc(5, 'Time to first action', first + ' min', 'from signal to Vela’s first action', showPlan ? pick.map(function (p) { return [p.name, p.first + ' min']; }) : [['Urgent', 'Immediate'], ['Medication running out', '9 min'], ['Change in sleep or breathing', '22 min']]) +
      '</section>' +

      '<section class="box ac-board-box"><div class="box-h"><div><span class="mono">Today’s board</span><h2>Every change, from signal to action</h2>' +
      '<p>One card per change. When Vela notices something, the card lands in “Just noticed,” then moves to the column for what was done.' + (all ? '' : ' Click a card to open the record.') + '</p></div></div>' +
      '<div class="ac-board" id="ac-board">' + COLS.map(function (c) {
        var list = c[0] === 'now' ? '' : cards.filter(function (x) { return x[0] === c[0]; }).map(function (x) { return card(x); }).join('');
        return '<div class="ac-col ' + c[0] + '" data-col="' + c[0] + '"><div class="ac-colh"><div><b>' + c[1] + '</b><small>' + c[2] + '</small></div><span class="ac-n">' + fmt(counts[c[0]]) + '</span></div>' +
          '<div class="ac-list">' + list + (c[0] === 'now' ? '<div class="ac-empty">No new changes right now</div>' : '') + '</div></div>';
      }).join('') + '</div></section>' +

      '<div class="ac-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Plan network · 30 days</span><h2>What Vela requested from ' + (all && !state.plan ? 'the plans’ networks' : state.plan && all ? 'the ' + planOf(state.plan).short + ' network' : 'the Avena network') + '</h2>' +
      '<p>Every request comes from one of the plan’s care rules. Hover to see how long the network takes.</p></div></div>' +
      '<div class="ac-net">' + NET.map(function (x, i) {
        return '<div class="ac-nr"><div class="ac-nh"><span>' + x[0] + '</span><b>' + fmt(netCounts[i]) + '</b></div><div class="ac-nb"><i style="width:' + Math.max(2, netCounts[i] / netMax * 100) + '%"></i></div><small>' + x[1] + '</small></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Vela also ordered ' + fmt(sumK('meds')) + ' medications directly from the pharmacy, without involving the network.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Post-discharge · 30 days</span><h2>' + fmt(post) + ' seniors back home from the hospital</h2>' +
      '<p>Vela calls every other day, checks medications and books the follow-up visit. Each bar shows how many seniors are on that day.</p></div></div>' +
      '<div class="ac-ruler">' +
      (all && state.plan !== 'avena' ? '' : '<div class="ac-named">' + POSTNAMED.map(function (x) {
        var id = patientId(x[0]);
        return '<div class="ac-pin" style="left:' + ((x[1] - .5) / 30 * 100) + '%"' + (id ? ' data-id="' + id + '" tabindex="0" role="button"' : '') + '>' + av(x[0]) + '<span class="ac-pl"><b>' + x[0].split(' ')[0] + '</b> day ' + x[1] + ' · ' + x[2] + '</span></div>';
      }).join('') + '</div>') +
      '<div class="ac-days">' + days.map(function (v, i) {
        return '<div class="ac-day' + (i < 7 ? ' w1' : '') + '" title="Day ' + (i + 1) + ': ' + v + (v === 1 ? ' senior' : ' seniors') + '"><span style="height:' + (v / dMax * 100) + '%"></span></div>';
      }).join('') + '</div>' +
      '<div class="ac-axis"><span>Day 1</span><span>Week 1: highest risk</span><span>Day 30</span></div></div>' +
      '<div class="cv-cal"><div><span>Calls every other day</span><b>' + fmt(post) + ' of ' + fmt(post) + '</b></div><div><span>Follow-up visit booked</span><b>' + fmt(ret) + ' of ' + fmt(post) + '</b></div><div><span>Medications checked in week 1</span><b>' + fmt(days.slice(0, 7).reduce(function (a, b) { return a + b; }, 0)) + ' of ' + fmt(days.slice(0, 7).reduce(function (a, b) { return a + b; }, 0)) + '</b></div></div></section>' +
      '</div>' +

      (showPlan ? '<section class="box"><div class="box-h"><div><span class="mono">By plan</span><h2>How each plan’s changes were handled</h2><p>Last 24 h. Click a plan to filter.</p></div></div>' +
        '<table class="tbl in cv-tbl"><thead><tr><th>Plan</th><th class="r">Changes</th><th class="r">Vela handled it</th><th class="r">Plan network</th><th class="r">Plan’s team</th><th class="r">First action</th></tr></thead><tbody>' +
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
      kcs[1].querySelector('.kc-s span').textContent = Math.round(n[1] / n[0] * 100) + '% of changes';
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
