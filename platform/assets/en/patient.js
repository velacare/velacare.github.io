/* Plataforma Vela (demo): ficha do idoso. A Maria está aqui; as outras fichas vêm de fichas.js (VelaPatient.add). Dados fictícios. */
window.VelaPatient = (function () {
  var DETAIL = {
    'maria-souza': {
      lives: 'Lives alone · daughter Ana 20 min away',
      why: 'Why Vela flagged Maria', chip: 'Case opened at 07:05', famTo: 'to Ana',
      intake: 'Nurse intake assessment on Mar 12, 2035',
      changeText: 'Very different from her usual',
      contacts: { self: 'Call Maria', family: 'Message Ana' },

      summary: 'Over the past 3 days, Maria has been sleeping poorly, waking up several times a night, and sounding more short of breath. Her diuretic ran out 9 days ago, and she bought an over-the-counter anti-inflammatory.',
      signals: [
        { w: 30, src: 'AI call', when: 'today, 07:20', title: 'Shortness of breath and a new cough', detail: '9 breathing pauses per minute while talking (her usual: 2 to 4)' },
        { w: 24, src: 'Pharmacy', when: 'since Nov 26', title: 'Diuretic ran out 9 days ago', detail: 'Furosemide not picked up; ibuprofen bought on Nov 28' },
        { w: 18, src: 'Smartwatch', when: 'last 3 nights', title: 'Short, interrupted sleep', detail: '4.8 h a night (her usual: 6.5 to 7.5 h)' },
        { w: 14, src: 'Power usage', premise: true, when: 'last 3 nights', title: 'Awake in the middle of the night', detail: 'Lights and appliances on 6 times a night (her usual: 1 to 2)' },
        { w: 9, src: 'Family', when: 'yesterday, 19:40', title: 'Daughter noticed a change', detail: 'Ana: “she ate very little and was confused this morning”' },
        { w: 5, src: 'Phone', when: 'yesterday', title: 'Walked much less', detail: '1,400 steps (her usual: 2,800 to 3,600)' }
      ],
      conclusion: 'Pattern consistent with early heart failure decompensation.',

      normal: [
        { label: 'Sleep', unit: 'h', fmt: 1, band: [6.5, 7.5], src: 'Smartwatch',
          v: [7.1, 6.9, 7.2, 7.0, 6.8, 7.3, 7.1, 6.9, 7.0, 7.2, 6.8, 5.6, 5.1, 4.8] },
        { label: 'Nighttime awakenings', unit: 'times', fmt: 0, band: [1, 2], src: 'Power usage', premise: true,
          v: [1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 3, 5, 6, 6] },
        { label: 'Resting heart rate', unit: 'bpm', fmt: 0, band: [66, 74], src: 'Smartwatch',
          v: [70, 71, 69, 72, 70, 71, 70, 72, 71, 73, 77, 81, 84, 86] },
        { label: 'Steps per day', unit: 'k', fmt: 1, band: [2.8, 3.6], src: 'Phone',
          v: [3.2, 3.4, 3.1, 3.5, 3.3, 3.0, 3.35, 3.25, 3.4, 3.1, 2.6, 2.1, 1.7, 1.4] },
        { label: 'Showers per week', unit: '', fmt: 0, band: [6, 7], src: 'Power usage', premise: true,
          v: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6, 5, 4, 4] },
        { label: 'Breathing pauses while talking', unit: 'pauses/min', fmt: 0, band: [2, 4], src: 'AI call',
          v: [3, 3, 2, 3, 3, 2, 3, 3, 3, 2, 4, 6, 8, 9] }
      ],

      plan: [
        { t: '07:05', done: true, text: 'Vela opened an alert: risk rose from 18% to 72% in 7 days' },
        { t: '07:20', done: true, text: 'AI call confirmed shortness of breath when lying down and swollen ankles. Advised her to sleep with the head of the bed raised' },
        { t: '07:32', done: true, text: 'Confirmed the furosemide had run out. Ordered same-day delivery from a network pharmacy and advised her to stop the ibuprofen' },
        { t: '07:40', done: true, text: 'Ana, her daughter, was notified on WhatsApp and will stop by at lunch' },
        { t: '07:45', done: true, key: true, text: 'Booked a video visit today at 14:30 with Dr. Helena Prado (Avena network) and sent her the case summary' },
        { t: '14:30', text: 'Video visit with Dr. Helena Prado' },
        { t: '', text: 'Next: follow-up calls at 24, 48, and 72 hours' }
      ],
      rule: { name: 'Avena care rule · heart failure', text: 'New shortness of breath + diuretic ran out → same-day video visit.' },

      outlook: [
        { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Slowly getting worse',
          text: 'Walking speed down 12% over 3 months, fewer showers, and a weaker voice.',
          tags: ['At-home physical therapy', 'Nutrition assessment', 'Hearing test'] },
        { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow',
          text: 'High of 34 °C in Mooca. She’s on a diuretic and lives alone, so her dehydration risk goes up.',
          tags: ['Hydration call tomorrow at 15:00'] }
      ],

      sources: [
        { name: 'AI call', freq: 'Mon, Wed, and Fri · 10:00', status: 'Last call today at 07:20 (extra call, triggered by the alert)',
          kpis: [['Duration', '6 min'], ['Speech rate', '−18%'], ['Breathing pauses', '9/min']],
          quote: [['AI', 'Good morning, Mrs. Maria. How did you sleep?'], ['Maria', 'Not well, dear. When I lie down, I can’t catch my breath…', 'flag'], ['AI', 'Are your feet swollen?'], ['Maria', 'Yes, they are. I can’t even get my shoes on. *coughs*', 'flag']],
          note: 'Next call: Friday at 10:00' },
        { name: 'WhatsApp good-morning message', freq: 'Every day · 07:00', status: 'Replied today at 08:40',
          kpis: [['Replies this week', '7 of 7'], ['Replies around', '8:40'], ['Her usual', '7:10']],
          quote: [['Vela', 'Good morning, Maria! Júlia sent a photo from her graduation 🎓'], ['Maria', 'My granddaughter looks beautiful. I woke up tired today.', 'flag']],
          note: 'She’s replying later and later' },
        { name: 'Family and caregiver', freq: 'Anytime, by voice message, photo, or text', status: 'Last update yesterday at 19:40',
          kpis: [['Updates this month', '11'], ['Weekly summary', 'Sent Sunday'], ['Caregiver', '3 mornings/week']],
          quote: [['Ana', '“Mom barely ate dinner, and this morning she was a little confused.”']],
          tags: ['ate little', 'confusion'], note: 'AI turns voice messages into signals' },
        { name: 'Smartwatch and phone', freq: 'Continuous · Apple Health', status: 'Synced 12 min ago',
          kpis: [['Blood pressure', '142/88'], ['Resting HR', '86 bpm'], ['Falls', 'None']],
          note: 'Walking speed: 0.71 m/s (her usual: 0.9)' },
        { name: 'Home (power usage)', premise: true, freq: 'Continuous · only for seniors who live alone', status: 'Updated at 09:00',
          kpis: [['Got up', '06:10'], ['Her usual', '06:40'], ['Up at night', '6 times']],
          note: 'Her electric shower shows when she showers: 4 times this week (her usual: 7)' },
        { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
          kpis: [['Furosemide', '9 days overdue'], ['New purchase', 'Ibuprofen'], ['Last visit', 'Nov 14']],
          note: 'Pharmacy and Avena plan data' }
      ],

      meds: [
        { name: 'Furosemide', dose: '40 mg · every morning', why: 'Diuretic (heart)', by: 'Dr. Ricardo Lemos, cardiologist', last: 'Oct 27', adherence: 40, flag: 'Ran out 9 days ago' },
        { name: 'Losartan', dose: '50 mg · twice a day', why: 'Blood pressure', by: 'Dr. Ricardo Lemos', last: 'Nov 20', adherence: 92 },
        { name: 'Carvedilol', dose: '6.25 mg · twice a day', why: 'Heart', by: 'Dr. Ricardo Lemos', last: 'Nov 20', adherence: 90 },
        { name: 'Metformin', dose: '850 mg · twice a day', why: 'Diabetes', by: 'Dr. Helena Prado, family doctor', last: 'Nov 2', adherence: 88 },
        { name: 'Aspirin', dose: '100 mg · once a day', why: 'Prevention', by: 'Dr. Ricardo Lemos', last: 'Nov 2', adherence: 95 },
        { name: 'Ibuprofen', dose: '400 mg · over the counter', why: 'Knee pain', by: 'No prescription', last: 'Nov 28', adherence: null, flag: 'Not advised for her', novo: true }
      ],
      medAlerts: [
        { tone: 'high', title: 'Furosemide ran out 9 days ago', text: 'Without the diuretic, the body holds on to fluid. Delivery ordered for today.' },
        { tone: 'high', title: 'Ibuprofen + heart failure', text: 'Anti-inflammatories cause fluid retention and weaken the effect of losartan and the diuretic. She was advised to stop.' },
        { tone: 'medium', title: 'New medication in the last 30 days', text: 'Ibuprofen, bought over the counter on Nov 28.' }
      ],

      people: [
        { name: 'Ana Souza', role: 'Daughter · authorized contact', info: 'Lives 20 min away · gets the weekly summary', init: 'AS' },
        { name: 'Rosa Lima', role: 'Caregiver', info: 'Mon, Wed, and Fri mornings', init: 'RL' },
        { name: 'Dr. Helena Prado', role: 'Family doctor · Avena network', info: 'Gets the clinical summary', init: 'HP' },
        { name: 'Dr. Ricardo Lemos', role: 'Cardiologist · Avena network', info: 'Last visit on Nov 14', init: 'RL' }
      ],
      familyNote: 'Hi Ana! This week your mom hasn’t been sleeping well and has been more tired. Her heart medication (furosemide) ran out, and we’ve already ordered a delivery for today. She has a video visit at 14:30. If you can, stop by at lunch. Need anything? Just reply here.',
      doctorNote: ['Maria Souza, 79 · HF, T2D, HTN', 'Last 3 days: sleep 4.8 h, nocturnal awakenings 6/night, resting HR 86 bpm (baseline 70), reported orthopnea and LE edema.', 'Furosemide not refilled in 9 days. Ibuprofen 400 mg since Nov 28 (stopped today).', '30-day hospitalization risk: 72% (was 18%). Consider diuretic adjustment.'],
      consents: [['AI calls', 'Mar 12, 2035'], ['WhatsApp', 'Mar 12, 2035'], ['Smartwatch and phone', 'Mar 12, 2035'], ['Power usage', 'Mar 15, 2035'], ['Sharing with family', 'Mar 12, 2035']],

      timeline: [
        { d: 'Dec 5', t: '07:05', type: 'vela', title: 'Alert opened', text: 'Risk rose from 18% to 72% in 7 days' },
        { d: 'Dec 5', t: '07:20', type: 'call', title: 'AI call', text: 'Shortness of breath when lying down and swollen ankles' },
        { d: 'Dec 4', t: '19:40', type: 'family', title: 'Ana sent a voice message', text: '“She ate very little and was confused”' },
        { d: 'Dec 3', t: '10:12', type: 'call', title: 'Routine call', text: 'New cough and shorter sentences' },
        { d: 'Dec 2', t: '', type: 'watch', title: 'First night of poor sleep', text: '5.6 h, woke up 5 times' },
        { d: 'Nov 28', t: '', type: 'pharmacy', title: 'Bought ibuprofen', text: 'Over the counter, for knee pain' },
        { d: 'Nov 26', t: '', type: 'pharmacy', title: 'Furosemide not picked up', text: 'Scheduled refill was missed' },
        { d: 'Nov 21', t: '', type: 'vela', title: 'Vela intervention', text: 'High blood pressure 3 days in a row: routine video visit, dose unchanged' },
        { d: 'Nov 14', t: '', type: 'plan', title: 'Cardiology visit', text: 'Routine, no medication changes' },
        { d: 'Nov 9', t: '', type: 'vela', title: 'Vela intervention', text: 'Missed her evening meds 2 days in a row: AI adjusted the reminder' },
        { d: 'Oct 22', t: '', type: 'vela', title: 'Vela intervention', text: 'No reply to the good-morning message for 2 days: AI called; it was a mild virus' },
        { d: 'Jul 22', t: '', type: 'vela', title: 'Post-discharge period ended', text: '30 days with no readmission' },
        { d: 'Jun 22', t: '', type: 'plan', title: 'Hospital discharge', text: 'Start of 30-day post-discharge follow-up' },
        { d: 'Jun 18', t: '', type: 'plan', title: 'Hospitalization', text: 'Decompensated heart failure · 4 days' }
      ]
    }
  };

  var TL = { vela: 'Vela', call: 'Call', family: 'Family', watch: 'Smartwatch', pharmacy: 'Pharmacy', plan: 'Plan' };
  var TABS = [['geral', 'Overview'], ['sinais', 'Signals'], ['remedios', 'Medications'], ['rede', 'Care network'], ['tempo', 'Timeline']];
  var state = { tab: 'geral', tl: '', back: ['#/pacientes', 'Patients'] };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function band(r) { return r >= 40 ? 'high' : r >= 20 ? 'medium' : 'low'; }
  function num(v, f) { return v.toLocaleString('en-US', { minimumFractionDigits: f, maximumFractionDigits: f }); }
  var premise = '<span class="pv-premise" title="Assumes energy data sharing (Open Energy) is live in Brazil">2035 premise</span>';

  /* how to refer to the person: name, her/his, she/he, her/him */
  function who(p) {
    var f = p.sex === 'f', n = p.name.split(' ')[0];
    return { f: f, name: n, poss: n + '’s', her: f ? 'her' : 'his', Her: f ? 'Her' : 'His', she: f ? 'she' : 'he', obj: f ? 'her' : 'him' };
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
      [[0, 'Nov 22'], [6, 'Nov 28'], [13, 'Today']].forEach(function (a) {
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
          '<div class="sg-w" title="This signal’s weight in the risk score"><span style="width:' + (s.w / maxW * 100) + '%"></span><b>' + s.w + '%</b></div></li>';
      }).join('') + '</ol>' +
      '<div class="pv-conclusion"><div><b>AI conclusion:</b> ' + esc(M.conclusion) + '</div><span class="pv-limit">Needs clinical confirmation</span></div>' +
      '</section>';

    // evolução do risco
    html += '<section class="pv-card pv-riskchart">' +
      '<div class="pv-ch"><div class="pv-eyebrow">Hospitalization risk · last 14 days</div></div>' +
      '<div class="rc-head"><span class="rc-now">' + p.risk + '%</span><span class="rc-was">was ' + p.prev + '% 7 days ago</span></div>' +
      chart(p.series, null, { w: 320, h: 150, min: 0, max: 80, axis: true, yAxis: true, grid: [0, 20, 40, 60, 80], cls: 'risk', zones: [[40, 80, 'z-high'], [20, 40, 'z-medium']] }) +
      '<div class="rc-legend"><span><i class="lg-h"></i>High: 40% or more</span><span><i class="lg-m"></i>Medium: 20–39%</span></div>' +
      '</section>';

    // plano em andamento
    html += '<section class="pv-card pv-plan span-2">' +
      '<div class="pv-ch"><div class="pv-eyebrow">What Vela did and what’s next</div><span class="pv-chip-live"><i></i>' + esc(M.chip) + '</span></div>' +
      '<ol class="pv-steps">' + M.plan.map(function (s) {
        return '<li class="' + (s.done ? 'done' : 'todo') + (s.key ? ' ok' : '') + '"><span class="dot"></span><span class="tm">' + s.t + '</span><span class="tx">' + (s.key ? '<b>' + esc(s.text) + '</b>' : esc(s.text)) + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="pv-rule"><div><span>' + esc(M.rule.name) + '</span><b>' + esc(M.rule.text) + '</b></div>' +
      '<button class="pv-btn" id="takeover">Take over the case</button></div>' +
      '</section>';

    // perspectiva
    html += '<section class="pv-card pv-outlook">' +
      '<div class="pv-ch"><div class="pv-eyebrow">Looking ahead</div></div>' +
      M.outlook.map(function (o) {
        return '<div class="ol-item"><div class="ol-t">' + esc(o.title) + '</div><div class="ol-v t-' + o.tone + '">' + esc(o.value) + '</div>' +
          '<p>' + esc(o.text) + '</p><div class="ol-tags">' + o.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>';
      }).join('') + '</section>';

    // o normal dela x agora
    html += '<section class="pv-card span-3">' +
      '<div class="pv-ch"><div><div class="pv-eyebrow">' + W.Her + ' baseline vs. now</div><p class="pv-sub">The gray band is ' + esc(W.poss) + ' baseline, learned over the past few months. Everything is compared with ' + W.her + ' own history, not with a population average.</p></div></div>' +
      '<div class="pv-normal">' + M.normal.map(function (m) {
        var now = m.v[m.v.length - 1], out = now < m.band[0] || now > m.band[1];
        return '<div class="nm"><div class="nm-top"><span class="nm-l">' + esc(m.label) + '</span>' + (out ? '<span class="nm-flag">off baseline</span>' : '<span class="nm-ok">normal</span>') + '</div>' +
          '<div class="nm-v">' + num(now, m.fmt) + '<small>' + m.unit + '</small></div>' +
          '<div class="nm-n">' + W.her + ' baseline: ' + num(m.band[0], m.fmt) + ' to ' + num(m.band[1], m.fmt) + ' ' + m.unit + '</div>' +
          chart(m.v, m.band, { w: 240, h: 64, cls: out ? 'bad' : '' }) +
          '<div class="nm-src">' + esc(m.src) + (m.premise ? ' ' + premise : '') + ' · 14 days</div></div>';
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
          return '<div class="q' + (q[2] ? ' flag' : '') + (q[0] === 'AI' || q[0] === 'IA' || q[0] === 'Vela' ? ' bot' : '') + '"><span class="who">' + esc(q[0]) + '</span><span class="say">' + esc(q[1]) + '</span></div>';
        }).join('') + '</div>' : '') +
        (s.tags ? '<div class="ol-tags">' + s.tags.map(function (t) { return '<span class="warn">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
        '<div class="src-note">' + esc(s.note) + '</div></section>';
    }).join('') + '</div>';
  }

  function tabRemedios(M) {
    return '<div class="pv-grid cols-3-1">' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Current medications</div><p class="pv-sub">Pharmacy refills and adherence over the last 90 days</p></div></div>' +
      '<div class="med-list">' + M.meds.map(function (m) {
        return '<div class="med' + (m.flag ? ' flagged' : '') + '"><div class="med-main"><div class="med-n">' + esc(m.name) + (m.novo ? '<span class="new">new</span>' : '') + '</div>' +
          '<div class="med-d">' + esc(m.dose) + ' · ' + esc(m.why) + '</div><div class="med-by">' + esc(m.by) + '</div></div>' +
          '<div class="med-last"><span>Last refill</span><b>' + esc(m.last) + '</b></div>' +
          '<div class="med-adh">' + (m.adherence == null ? '<span>Adherence</span><b>—</b>' :
            '<span>Adherence</span><div class="adh"><i style="width:' + m.adherence + '%" class="' + (m.adherence < 70 ? 'bad' : '') + '"></i></div><b>' + m.adherence + '%</b>') + '</div>' +
          (m.flag ? '<div class="med-flag">' + esc(m.flag) + '</div>' : '<div class="med-flag ok">On track</div>') + '</div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">Alerts</div></div>' +
      M.medAlerts.map(function (a) { return '<div class="alert a-' + a.tone + '"><b>' + esc(a.title) + '</b><p>' + esc(a.text) + '</p></div>'; }).join('') +
      '</section></div>';
  }

  function tabRede(p, M) {
    var W = who(p), maria = p.id === 'maria-souza';
    return '<div class="pv-grid cols-2">' +
      '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">People around ' + esc(W.name) + '</div></div>' +
      '<div class="people">' + M.people.map(function (x) {
        return '<div class="person"><span class="av">' + x.init + '</span><div><b>' + esc(x.name) + '</b><span>' + esc(x.role) + '</span><small>' + esc(x.info) + '</small></div></div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Consent by source</div><p class="pv-sub">The care team sees the signals. Plan management sees only aggregate numbers.</p></div></div>' +
      '<div class="consents">' + M.consents.map(function (c) {
        return '<div><span class="ck-ok">✓</span><b>' + esc(c[0]) + '</b><small>authorized on ' + esc(c[1]) + '</small></div>';
      }).join('') + '</div></section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Weekly summary for the family</div><p class="pv-sub">Sent ' + esc(M.famTo) + ' on WhatsApp, in plain language</p></div></div>' +
      '<div class="bubble">' + esc(M.familyNote) + '</div>' + (maria ? '<a class="lnk solo" href="#/familia/maria-souza">See what Ana gets <span class="arr">↗</span></a>' : '') + '</section>' +
      '<section class="pv-card"><div class="pv-ch"><div><div class="pv-eyebrow">Summary for the doctor</div><p class="pv-sub">One page, sent to the family doctor</p></div></div>' +
      '<div class="doc">' + M.doctorNote.map(function (l, i) { return i ? '<p>' + esc(l) + '</p>' : '<b>' + esc(l) + '</b>'; }).join('') + '</div>' + (maria ? '<a class="lnk solo" href="#/medico/maria-souza">Open the doctor’s view <span class="arr">↗</span></a>' : '') + '</section>' +
      '</div>';
  }

  function tabTempo(M) {
    var items = M.timeline.filter(function (e) { return !state.tl || e.type === state.tl; });
    return '<section class="pv-card"><div class="pv-ch"><div class="pv-eyebrow">Last 6 months</div>' +
      '<div class="tl-filter">' + [['', 'All']].concat(Object.keys(TL).map(function (k) { return [k, TL[k]]; })).map(function (f) {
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
      '<div class="pv-status"><span class="chip-st s-' + p.status + '"><i></i>' + D.statuses[p.status] + '</span><span class="pv-carteira">Member ID •••• ' + p.card + '</span></div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pv-meta">Age ' + p.age + ' · ' + esc(p.hood) + ', ' + D.regions[p.region] + ' · ' + esc(M.lives) + '</div>' +
      '<div class="tags">' + p.conds.map(function (c) { return '<span>' + D.conditions[c] + '</span>'; }).join('') + '</div>' +
      '<div class="pv-intake">' + esc(M.intake) + '</div>' +
      '<div class="pv-actions"><button class="pv-btn" data-demo>' + esc(M.contacts.self) + '</button><button class="pv-btn" data-demo>' + esc(M.contacts.family) + '</button></div>' +
      '</div>' +
      '<div class="pv-risk r-' + b + '">' +
      '<div class="pv-ringwrap">' + ring(p) + '<div class="pv-ringtxt"><b>' + p.risk + '%</b><span><strong class="rw">' + ({ high: 'High', medium: 'Medium', low: 'Low' })[b] + '</strong>30-day risk</span></div></div>' +
      '<div class="pv-riskinfo"><div class="ri"><span>7 days ago</span><b>' + p.prev + '%</b></div>' +
      '<div class="ri"><span>Routine today</span><b class="' + (p.change === 'nenhuma' ? '' : 'bad') + '">' + esc(M.changeText) + '</b></div>' +
      '<div class="ri"><span>Vela interventions</span><b>' + p.actions.total + ' in 90 days</b></div></div>' +
      '</div></section>' +
      '<nav class="pv-tabs" role="tablist">' + TABS.map(function (t) {
        return '<button role="tab" data-tab="' + t[0] + '" class="' + (state.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
      }).join('') + '</nav>' +
      '<div class="pv-body">' + body + '</div>';

    app.querySelectorAll('.pv-tabs button').forEach(function (bt) {
      bt.addEventListener('click', function () { state.tab = bt.dataset.tab; render(app, p, D, toast, 'tab'); });
    });
    var tk = app.querySelector('#takeover');
    if (tk) tk.addEventListener('click', function () { toast('Demo: the case would move to you, and Vela would stop acting on its own for ' + who(p).name + '.'); });
    app.querySelectorAll('[data-tl]').forEach(function (bt) {
      bt.addEventListener('click', function () { state.tl = bt.dataset.tl; render(app, p, D, toast, 'still'); });
    });
    app.querySelectorAll('[data-demo]').forEach(function (bt) {
      bt.addEventListener('click', function () { toast('Demo: this is where the care coordinator would call or send a message.'); });
    });
  }

  return {
    has: function (id) { return !!DETAIL[id]; },
    add: function (id, d) { DETAIL[id] = d; },
    detail: function (id) { return DETAIL[id]; },
    render: function (app, p, D, toast, back) { state.tab = 'geral'; state.tl = ''; if (back) state.back = back; render(app, p, D, toast); window.scrollTo(0, 0); }
  };
})();
