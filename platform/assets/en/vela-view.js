/* Plataforma Vela (demo): visão da Vela. A central da operação da própria empresa, olhando todos os planos clientes. Dados fictícios. */
window.VelaCentral = (function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('en-US'); }

  /* planos clientes (fictícios). Os números da Avena são os mesmos da visão do plano. */
  var PLANS = [
    { id: 'avena', name: 'Avena', city: 'São Paulo', since: 'Mar 2035', seniors: 1312, high: 32, rate: '3.0%', cmp: '3.4%', drop: '−12%', talks: 1240, changes: 38, solved: 35, team: 3, stage: 'Contract' },
    { id: 'p2', name: 'Norvale', city: 'Belo Horizonte', since: 'Jan 2035', seniors: 2140, high: 51, rate: '2.8%', cmp: '3.3%', drop: '−15%', talks: 2010, changes: 61, solved: 56, team: 5, stage: 'Contract' },
    { id: 'p3', name: 'Marévia', city: 'Recife', since: 'Oct 2035', seniors: 846, high: 19, rate: '3.6%', cmp: '3.7%', drop: 'Measuring', talks: 790, changes: 24, solved: 22, team: 2, stage: 'Pilot' }
  ];
  function sum(k) { return PLANS.reduce(function (a, p) { return a + p[k]; }, 0); }

  /* o que já aconteceu hoje (o feed começa com isto e recebe eventos novos) */
  var FEED0 = [
    ['09:38', 'ia', 'Maria Souza', 'avena', 'Answered the good-morning message with a voice note. Her voice sounds more tired than usual.'],
    ['09:36', 'rede', 'Raimundo Santos', 'p2', 'Potassium test booked at a Norvale network lab, tomorrow at 7:00.'],
    ['09:33', 'ia', 'Benedito Carvalho', 'avena', 'Routine call: took his meds, slept well, no complaints.'],
    ['09:31', 'exc', 'Aparecida Gomes', 'p3', 'Smartwatch detected a fall and she didn’t answer the call. Went to Marévia’s team.'],
    ['09:27', 'ia', 'Irene Nascimento', 'avena', 'Reminded her daughter to renew the blood-thinner prescription, which expires Friday.'],
    ['09:22', 'rede', 'Geraldo Ribeiro', 'avena', 'Racing heart for 5 days: at-home ECG booked for Friday.'],
    ['09:15', 'ia', 'Helena Costa', 'p3', '34 °C heat tomorrow: sent a reminder to drink water and keep the fan on.'],
    ['08:58', 'ia', 'Antônia Ferreira', 'avena', 'Listened to her granddaughter’s voice note in the family group: all fine, no new signals.']
  ];
  var POOL = [
    ['ia', 'Francisco Oliveira', 'avena', 'Answered the good-morning message. Yesterday’s steps were at his baseline.'],
    ['rede', 'Maria Souza', 'avena', 'Pharmacy confirmed: furosemide went out at 09:12 and arrives by noon.'],
    ['ia', 'Sebastião Lima', 'avena', 'Post-discharge day 6: no fever, eating well. Staying on the 30-day plan.'],
    ['ia', 'Raimundo Santos', 'p2', 'Overnight power usage normal: slept through the night.'],
    ['exc', 'Oswaldo Moreira', 'p2', 'Reported chest pain on the call. Emergency rule: SAMU ambulance dispatched and family notified.'],
    ['rede', 'Aparecida Gomes', 'p3', 'Marévia’s team took the case and called her neighbor, who went over to her house.'],
    ['ia', 'Lourdes Pereira', 'avena', 'Picked up her blood pressure meds at the pharmacy yesterday, on time.'],
    ['rede', 'Antônia Ferreira', 'avena', 'Weight up 1.8 kg: Avena home care visit today at 11:00.']
  ];
  var TAG = { ia: ['Vela handled it', 'ia'], rede: ['Called on the plan network', 'rede'], exc: ['Went to the plan’s team', 'exc'] };

  /* fila de exceções: o que saiu das regras e foi para gente do plano */
  var QUEUE = [
    ['Oswaldo Moreira', 'p2', 'Chest pain on the call', 'SAMU ambulance dispatched under the emergency rule', 'now', 'urg'],
    ['Aparecida Gomes', 'p3', 'Fell and didn’t answer the call', 'Marévia’s team took over', '9 min', 'on'],
    ['Maria Souza', 'avena', 'Risk rose from 18% to 72%', 'Video visit with Dr. Helena at 14:30', '2 h', 'on'],
    ['Raimundo Santos', 'p2', 'Declined the appointment twice', 'Went to Norvale’s team', '34 min', 'wait'],
    ['Joaquim Teixeira', 'avena', 'Family asked to pause the calls', 'Went to Avena’s team', '1 h', 'wait']
  ];
  var QST = { urg: 'Urgent', on: 'With the plan', wait: 'Waiting' };

  /* regras de cuidado de cada plano */
  var RULES = [
    ['Heart medication running out', 'Order from a network pharmacy and tell the family', 'Avena · Norvale · Marévia', 214, 0],
    ['Rising weight or swelling in heart failure', 'Book a video visit within 24 h', 'Avena · Norvale', 96, 4],
    ['Post-discharge (30 days)', 'Call every other day and book the follow-up visit', 'Avena · Norvale · Marévia', 141, 2],
    ['Heat above 32 °C', 'Hydration reminder for seniors who live alone', 'Avena · Norvale · Marévia', 1180, 0],
    ['Chest pain, fainting or severe shortness of breath', 'Call SAMU and the family right away, without waiting', 'Avena · Norvale · Marévia', 7, 7]
  ];

  var SOURCES = [
    ['Calls and voice notes', 'all seniors', 100], ['Family WhatsApp', '3,610 families', 84], ['Smartwatch or phone', '2,880 seniors', 67],
    ['Power usage (Open Energy)', '1,120 seniors who live alone', 26], ['Network pharmacies', '4 chains', 100], ['Health plan system', 'authorizations, discharges and tests', 100]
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
      '<header class="ph"><div><span class="eb">Vela operations center · Wed, Dec 5, 2035 · 09:40</span><h1>What Vela is <em>doing right now</em></h1>' +
      '<p>' + PLANS.length + ' health plans · ' + fmt(seniors) + ' seniors monitored · the AI handles what the care rules cover and sends the rest to the plan’s team</p></div>' +
      '<div class="ph-act"><span class="cv-live"><i></i>live</span></div></header>' +

      '<section class="kp five" id="kp"><div class="kp-glow"><i></i><i></i><i></i><b></b></div>' +
      kc(1, 'Seniors monitored', fmt(seniors), PLANS.length + ' plans', byPlan('seniors')) +
      kc(2, 'AI conversations · 24 h', fmt(talks), 'calls, good-morning messages, voice notes', [['Calls', '1,380'], ['WhatsApp good-morning messages', '2,240'], ['Family voice notes heard', '420']]) +
      kc(3, 'Changes noticed · 24 h', changes, 'sleep, breathing, meds, routine', byPlan('changes')) +
      kc(4, 'Handled by Vela', Math.round(solved / changes * 100) + '%', solved + ' of ' + changes + ', within the care rules', [['Ordered meds', '41'], ['Booked a visit or test', '38'], ['Guided the senior or family', '34']]) +
      kc(5, 'Went to the plan’s team', team, 'outside the care rules', byPlan('team')) +
      '</section>' +

      '<div class="cv-row">' +
      '<section class="box cv-feed"><div class="box-h"><div><span class="mono">Live</span><h2>What Vela just did</h2><p>Each line is one action. Hover to see the senior and the plan.</p></div>' +
      '<div class="cv-filt" id="cv-filt"><button class="on" data-f="">All</button><button data-f="ia">Vela handled it</button><button data-f="rede">Plan network</button><button data-f="exc">Exceptions</button></div></div>' +
      '<ul class="cv-list" id="cv-list">' + FEED0.map(function (e) { return feedItem(e); }).join('') + '</ul></section>' +

      '<section class="box cv-q"><div class="box-h"><div><span class="mono">Exceptions</span><h2>Cases that went to the plan’s team</h2><p>Vela flags each one and tracks it until someone at the plan takes over.</p></div></div>' +
      '<div class="cv-ql">' + QUEUE.map(function (q) {
        return '<div class="cv-qi ' + q[5] + '">' + photo(q[0]) + '<div><div class="cv-evh"><b>' + esc(q[0]) + '</b><span class="cv-pl">' + planName(q[1]) + '</span></div>' +
          '<p><strong>' + esc(q[2]) + '</strong></p><p class="mut">' + esc(q[3]) + '</p></div>' +
          '<div class="cv-qs"><span class="cv-st ' + q[5] + '">' + QST[q[5]] + '</span><time>' + q[4] + '</time></div></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Average time until someone at the plan takes over: 22 min. Urgent cases don’t wait: the rule calls SAMU right away.</div></section>' +
      '</div>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Client plans</span><h2>How each plan is doing</h2><p>30-day hospitalization rate with Vela vs. the plan’s own comparison group</p></div></div>' +
      '<table class="tbl in cv-tbl"><thead><tr><th>Plan</th><th>Since</th><th class="r">Seniors</th><th class="r">High risk</th><th class="r">Rate with Vela</th><th class="r">Comparison</th><th class="r">Difference</th><th class="r">Exceptions today</th></tr></thead><tbody>' +
      PLANS.map(function (p) {
        return '<tr' + (p.id === 'avena' ? ' class="cv-go" data-go="#/"' : '') + '><td><b>' + p.name + '</b><small>' + p.city + '</small></td><td><span class="cv-stage ' + (p.stage === 'Pilot' ? 'pil' : '') + '">' + p.stage + '</span> ' + p.since + '</td>' +
          '<td class="r">' + fmt(p.seniors) + '</td><td class="r"><span class="cv-rk">High · ' + p.high + '</span></td><td class="r"><b>' + p.rate + '</b></td><td class="r mut">' + p.cmp + '</td>' +
          '<td class="r"><b class="' + (p.drop === 'Measuring' ? 'mut' : 'good') + '">' + p.drop + '</b></td><td class="r">' + p.team + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="rk-f">Marévia is in its pilot: first results arrive 90 days after signing. Click Avena to see the platform as the plan sees it.</div></section>' +

      '<div class="cv-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Care rules</span><h2>What Vela does without asking</h2><p>All plans, last 30 days</p></div></div>' +
      '<div class="cv-rules">' + RULES.map(function (r) {
        return '<div class="cv-rule"><div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><small>' + r[2] + '</small></div><div class="cv-rn"><strong>' + fmt(r[3]) + '</strong><small>times</small>' +
          (r[4] ? '<em>' + r[4] + ' went to the plan</em>' : '') + '</div></div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">The model</span><h2>Is the forecast accurate?</h2><p>All plans, November</p></div></div>' +
      '<div class="big"><strong>72%</strong><span>of hospitalizations were flagged high or medium risk the week before</span></div>' +
      '<div class="cv-cal"><div><span>Average lead time</span><b>4.2 days</b></div><div><span>False alarms among high-risk flags</span><b>1 in 3</b></div><div><span>Calibration (predicted vs. actual)</span><b>3.1% vs. 3.0%</b></div></div>' +
      '<div class="rk-f">Falls and accidents are still hard to predict: they make up most of the 28% Vela didn’t see coming.</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Data sources</span><h2>Where the signals come from</h2><p>Share of the ' + fmt(seniors) + ' seniors covered by each source</p></div></div>' +
      '<div class="cv-src">' + SOURCES.map(function (s) {
        return '<div><div class="cv-sh"><span>' + s[0] + '</span><b>' + s[2] + '%</b></div><div class="cv-sb"><i style="width:' + s[2] + '%"></i></div><small>' + s[1] + '</small></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Nothing gets installed in seniors’ homes: Vela uses what they already have.</div></section>' +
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
