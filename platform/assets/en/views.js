/* Plataforma Vela (demo): outras visões da mesma paciente. Família (página simples, aberta pelo WhatsApp) e médico da rede (resumo antes da consulta). Dados fictícios. */
window.VelaViews = (function () {
  var DAYS14 = ['22', '23', '24', '25', '26', '27', '28', '29', '30', '1', '2', '3', '4', '5'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(v, f) { return v.toLocaleString('en-US', { minimumFractionDigits: f, maximumFractionDigits: f }); }
  function photo(id, cls) { return '<span class="vw-ph ' + (cls || '') + '"><img src="assets/fotos/' + id + '.jpg" alt=""></span>'; }

  /* seletor de visão (demonstração) */
  function switcher(cur, id) {
    var v = [['plano', 'Health plan', '#/paciente/' + id], ['medico', 'Family doctor', '#/medico/' + id], ['familia', 'Family', '#/familia/' + id]];
    return '<div class="vsw" role="tablist" aria-label="Switch view"><span class="vsw-l">View</span>' + v.map(function (x) {
      return '<a href="' + x[2] + '" class="' + (x[0] === cur ? 'on' : '') + '">' + x[1] + '</a>';
    }).join('') + '</div>';
  }

  /* ================= FAMÍLIA ================= */
  var SB = '<div class="sbar"><b>9:41</b><span><i class="sig"></i><i class="wifi"></i><i class="bat"></i></span></div>';
  var IC = {
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M4 12 20 4l-5 16-3-7z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="17" height="12.5" rx="2.5"/><circle cx="12" cy="12.7" r="3.2"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6h-5.6v6H5A1.5 1.5 0 0 1 3.5 19z"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5.5h16v10H9l-5 4z"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    pill: '<svg viewBox="0 0 24 24"><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.7 8.8l4.6 6.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>',
    walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v3M8 11.5l3-3.5 3 1 2 3M12 8l-1 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>'
  };
  function wave(n, seed) {
    var out = '', s = seed || 7;
    for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; out += '<i style="height:' + (5 + Math.round(s / 233280 * 15)) + 'px"></i>'; }
    return out;
  }

  function family(app, p, d, toast) {
    var sleep = d.normal[0].v.slice(7);
    var wkd = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Today'];
    var maxS = 8;

    /* ---------- WhatsApp ---------- */
    var wa =
      '<div class="phone wa"><div class="ph-notch"></div><div class="ph-screen">' + SB +
      '<div class="wa-top"><span class="wa-back">‹</span><span class="wa-av"><svg class="vs" viewBox="0 0 432.7 432.7" aria-hidden="true"><use href="#vela-s"/></svg></span><div class="wa-who"><b>Vela · Maria’s care</b><small id="wa-st">online</small></div>' +
      '<span class="wa-ic">' + IC.video + '</span></div>' +
      '<div class="wa-body" id="wa-body">' +
      '<div class="wa-day">Sunday</div>' +
      '<div class="wa-m in"><b class="wa-t">Your week in review</b>Your mom had a calm week: she slept well, answered every good-morning message, and talked with us on Monday, Wednesday, and Friday.<span class="wa-h">10:00</span></div>' +
      '<div class="wa-day">Today</div>' +
      '<div class="wa-m in">' + esc(d.familyNote) + '<span class="wa-h">07:40</span></div>' +
      '<div class="wa-m out">Thanks! I’ll stop by at lunch and check whether her medication arrived.<span class="wa-h">07:52 <em>✓✓</em></span></div>' +
      '<div class="wa-m in">Sounds good, Ana. After the 14:30 visit, I’ll let you know what the doctor said.<span class="wa-h">07:53</span></div>' +
      '</div>' +
      '<div class="wa-quick" id="wa-quick"><button>How is she doing right now?</button><button>Did her meds arrive?</button><button>Can I join the visit?</button></div>' +
      '<div class="wa-in" id="wa-in">' +
      '<span class="wa-plus">' + IC.plus + '</span>' +
      '<form class="wa-field" id="wa-form"><input id="wa-text" placeholder="Message" autocomplete="off"><span class="wa-cam">' + IC.cam + '</span></form>' +
      '<button class="wa-act" id="wa-act" aria-label="Record voice message">' + IC.mic + '</button>' +
      '<div class="wa-rec" id="wa-rec" hidden><button class="wa-del" id="wa-del" aria-label="Delete">' + IC.trash + '</button><i class="rec-dot"></i><b id="wa-tm">0:00</b><span class="rec-w">' + wave(22, 3) + '</span><button class="wa-act send" id="wa-snd" aria-label="Send voice message">' + IC.send + '</button></div>' +
      '</div></div></div>';

    /* ---------- app da família ---------- */
    var app2 =
      '<div class="phone fa"><div class="ph-notch"></div><div class="ph-screen" id="fa-screen">' + SB +
      '<div class="fa-top"><span class="fa-logo"><svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg><small>Family</small></span><span class="fa-bell">' + IC.bell + '<i></i></span></div>' +

      '<div class="fa-hero"><img src="assets/fotos/' + p.id + '.jpg" alt=""><span class="fa-shade"></span>' +
      '<span class="fa-pill"><i></i>Needs attention</span>' +
      '<div class="fa-hero-t"><small>Your mom</small><b>Maria Souza, 79</b><span>Updated today at 09:40</span></div></div>' +

      '<div class="fa-now"><b>She’s been sleeping worse and is more tired.</b> We’re on it: her heart medication arrives today, and she has a video visit at 14:30.</div>' +

      '<div class="fa-next"><span class="fa-next-i">' + IC.video + '</span><div><small>Next</small><b>Video visit · 14:30</b><span>Dr. Helena Prado</span></div><button class="fa-join" data-fa="consulta">Join</button></div>' +

      '<div class="fa-h">Her numbers</div>' +
      '<div class="fa-grid">' +
      '<div class="fa-k warn"><span class="fa-ki">' + IC.moon + '</span><small>Sleep last night</small><b>4h 48m</b><em>her usual: 7h</em></div>' +
      '<div class="fa-k warn"><span class="fa-ki">' + IC.walk + '</span><small>Steps yesterday</small><b>1,400</b><em>her usual: 3,200</em></div>' +
      '<div class="fa-k ok"><span class="fa-ki">' + IC.pill + '</span><small>Medications</small><b>5 of 6</b><em>1 arrives today at 12:00</em></div>' +
      '<div class="fa-k ok"><span class="fa-ki">' + IC.heart + '</span><small>Talked with Vela</small><b>7 of 7</b><em>days this week</em></div>' +
      '</div>' +

      '<div class="fa-card"><div class="fa-ch"><b>Sleep this week</b><span>hours per night</span></div><div class="fa-bars">' +
      sleep.map(function (v, i) {
        return '<div class="fa-bar' + (v < 6.5 ? ' low' : '') + '"><em>' + num(v, 1) + '</em><i style="height:' + Math.round(v / maxS * 84) + 'px"></i><span>' + wkd[i] + '</span></div>';
      }).join('') + '<span class="fa-norm" style="bottom:' + Math.round(18 + 6.5 / maxS * 84) + 'px"></span></div>' +
      '<div class="fa-cf">The line shows her usual: 6h 30m or more.</div></div>' +

      '<div class="fa-h">Today</div><div class="fa-card fa-tl">' +
      '<div class="ok"><time>07:20</time><span>Vela called her</span></div>' +
      '<div class="ok"><time>07:32</time><span>Heart medication ordered</span></div>' +
      '<div class="ok"><time>07:52</time><span>You confirmed your lunch visit</span></div>' +
      '<div><time>12:00</time><span>Medication delivery</span></div>' +
      '<div class="nx"><time>14:30</time><span>Video visit with Dr. Helena</span></div></div>' +

      '<div class="fa-h">How you can help</div><div class="fa-card fa-help">' +
      '<label class="done"><input type="checkbox" checked><span>Stop by at lunch</span></label>' +
      '<label><input type="checkbox"><span>Check that the medication arrived</span></label>' +
      '<label><input type="checkbox"><span>Put away the knee pain pills</span></label>' +
      '<label><input type="checkbox"><span>Leave water within reach tomorrow (34 °C)</span></label></div>' +

      '<div class="fa-share">' + '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>' +
      '<span>Maria chose what you see: how she’s doing, medications, and appointments. Her full conversations stay private.</span></div>' +
      '<div class="fa-pad"></div>' +
      '<nav class="fa-tab"><a class="on">' + IC.home + '<span>Home</span></a><a data-fa="agenda">' + IC.cal + '<span>Schedule</span></a><a data-fa="conversar">' + IC.chat + '<span>Chat</span></a><a data-fa="ajustes">' + IC.gear + '<span>Settings</span></a></nav>' +
      '</div></div>';

    app.innerHTML =
      '<header class="ph fam-ph"><div><span class="eb">Family view · Ana Souza, Maria’s daughter</span><h1>What the <em>family</em> sees</h1></div>' +
      '<div class="fam-kpi"><div><b>1 tap</b><span>to send a voice message</span></div><div><b>4 numbers</b><span>a daughter can understand</span></div><div><b>0</b><span>percentages or jargon</span></div></div></header>' +
      '<div class="fam-stage"><div class="ph-cap">' + wa + '<span class="mono">WhatsApp · chat with Vela</span></div>' +
      '<div class="ph-cap">' + app2 + '<span class="mono">Vela Family app</span></div></div>';

    /* ---------- interação do WhatsApp ---------- */
    var body = app.querySelector('#wa-body'), txt = app.querySelector('#wa-text'), act = app.querySelector('#wa-act');
    var rec = app.querySelector('#wa-rec'), tm = app.querySelector('#wa-tm'), st = app.querySelector('#wa-st');
    var quick = app.querySelector('#wa-quick'), timer = null, secs = 0;
    body.scrollTop = body.scrollHeight;
    var clock = 9 * 60 + 41; /* relógio da demonstração: 9:41, como no celular */
    function now() { clock++; return ('0' + Math.floor(clock / 60)).slice(-2) + ':' + ('0' + clock % 60).slice(-2); }
    function add(html, cls) {
      var m = document.createElement('div'); m.className = 'wa-m ' + cls; m.innerHTML = html;
      body.appendChild(m); body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' }); return m;
    }
    function reply(q) {
      var t = q.toLowerCase(), a;
      if (q === '__audio') a = 'Got your voice message, Ana. I noted that she <b>felt dizzy when she stood up</b> and passed it on to the nurse, along with Dr. Helena’s summary. If it gets worse, let me know here.';
      else if (/medic|meds|pill|furosemide|pharmacy|prescription/.test(t)) a = 'The furosemide left the pharmacy at 09:12 and <b>should arrive by 12:00</b>. When you’re there, can you make sure the blue and white box arrived?';
      else if (/visit|appointment|doctor|join|video/.test(t)) a = 'Yes, you can! The visit is <b>today at 14:30</b> with Dr. Helena. I’ll send you the link 10 minutes before it starts, here and in the app.';
      else if (/how (is|’s|'s) (she|mom)|how (she|mom) is|right now|doing/.test(t)) a = 'This morning she said she was tired but had no chest pain. She’s still more short of breath than usual when she talks. <b>Nothing urgent</b> right now; the 14:30 visit is still the plan.';
      else if (/thank|thx|ok|great|cool/.test(t)) a = 'You’re welcome, Ana. I’m keeping an eye on her.';
      else a = 'Got it, Ana. I’ll add this to what we already know about your mom, and if it’s important, I’ll let the nurse know.';
      st.textContent = 'typing…'; st.classList.add('typing');
      setTimeout(function () { st.textContent = 'online'; st.classList.remove('typing'); add(a + '<span class="wa-h">' + now() + '</span>', 'in'); }, 1100);
    }
    function sendText(q) {
      q = q.trim(); if (!q) return;
      add(esc(q) + '<span class="wa-h">' + now() + ' <em>✓✓</em></span>', 'out');
      txt.value = ''; setAct(); reply(q);
    }
    function setAct() { var has = !!txt.value.trim(); act.innerHTML = has ? IC.send : IC.mic; act.classList.toggle('send', has); act.setAttribute('aria-label', has ? 'Send' : 'Record voice message'); }
    txt.addEventListener('input', setAct);
    app.querySelector('#wa-form').addEventListener('submit', function (e) { e.preventDefault(); sendText(txt.value); });
    quick.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { sendText(b.textContent); b.remove(); } });
    function stopRec() { clearInterval(timer); rec.hidden = true; app.querySelector('#wa-in').classList.remove('recording'); }
    act.addEventListener('click', function () {
      if (txt.value.trim()) { sendText(txt.value); return; }
      secs = 0; tm.textContent = '0:00'; rec.hidden = false; app.querySelector('#wa-in').classList.add('recording');
      timer = setInterval(function () { secs++; tm.textContent = '0:' + ('0' + secs).slice(-2); }, 1000);
    });
    app.querySelector('#wa-del').addEventListener('click', stopRec);
    app.querySelector('#wa-snd').addEventListener('click', function () {
      var dur = Math.max(secs, 4); stopRec();
      add('<div class="wa-audio"><span class="wa-play">' + IC.play + '</span><span class="wa-wave">' + wave(26, dur) + '</span><span class="wa-av2">A</span></div><span class="wa-h">0:' + ('0' + dur).slice(-2) + ' · ' + now() + ' <em>✓✓</em></span>', 'out audio');
      reply('__audio');
    });

    /* ---------- app ---------- */
    app.querySelectorAll('.fa-help input').forEach(function (c) { c.addEventListener('change', function () { c.parentNode.classList.toggle('done', c.checked); }); });
    app.querySelectorAll('[data-fa]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.fa;
        toast(k === 'consulta' ? 'Demo: Ana would join her mom’s video visit at 14:30.' : 'Demo: this tab isn’t available in this version of the app.');
      });
    });
  }

  /* ================= MÉDICO ================= */
  function trend(s) {
    var v = s.v, W = 260, H = 70, pad = 6;
    var lo = Math.min.apply(null, v.concat(s.band)), hi = Math.max.apply(null, v.concat(s.band));
    var r = (hi - lo) || 1; lo -= r * 0.12; hi += r * 0.12; r = hi - lo;
    function x(i) { return pad + i * (W - pad * 2) / (v.length - 1); }
    function y(a) { return pad + (H - pad * 2) * (1 - (a - lo) / r); }
    var d = v.map(function (a, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(a).toFixed(1); }).join('');
    var L = v.length - 1;
    var pts = v.map(function (a, i) { return '<circle class="tp" cx="' + x(i).toFixed(1) + '" cy="' + y(a).toFixed(1) + '" r="2.4"><title>' + (i < 9 ? 'Nov ' : 'Dec ') + DAYS14[i] + ': ' + num(a, s.fmt) + ' ' + s.unit + '</title></circle>'; }).join('');
    return '<svg class="tr-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
      '<rect class="tb" x="0" width="' + W + '" y="' + y(s.band[1]).toFixed(1) + '" height="' + (y(s.band[0]) - y(s.band[1])).toFixed(1) + '"/>' +
      '<path class="tl" d="' + d + '" vector-effect="non-scaling-stroke"/>' + pts +
      '<circle class="te" cx="' + x(L).toFixed(1) + '" cy="' + y(v[L]).toFixed(1) + '" r="4"/></svg>';
  }

  function doctor(app, p, d, toast) {
    var labs = [
      ['Echocardiogram', 'LVEF 38%', 'Jun 2035, inpatient'],
      ['NT-proBNP', '1,450 pg/mL', 'Jun 21, 2035, at discharge'],
      ['Creatinine', '1.3 mg/dL', 'Aug 12, 2035'],
      ['Potassium', '4.6 mEq/L', 'Aug 12, 2035'],
      ['HbA1c', '7.4%', 'Oct 10, 2035']
    ];
    var hist = [
      ['Jun 2035', 'Admitted for decompensated HF (4 days). Discharged on furosemide 40 mg.'],
      ['Jul 2035', 'Completed 30-day post-discharge period without readmission.'],
      ['Nov 14', 'Cardiologist (Dr. Ricardo Lemos): routine visit, no medication changes.'],
      ['Nov 21', 'Elevated BP 3 consecutive days: routine video visit, no dose change.']
    ];
    var consider = [
      ['Off diuretic for 9 days, with signs of congestion', 'Furosemide 40 mg not refilled since Nov 26. Pharmacy delivery expected today at 12:00.'],
      ['NSAID use in HF patient on losartan', 'Ibuprofen 400 mg since Nov 28 for knee pain. Vela advised stopping it today.'],
      ['No renal function or potassium labs in 4 months', 'Last drawn Aug 12. Worth checking when restarting or adjusting the diuretic.'],
      ['Lives alone; heat wave tomorrow (34 °C)', 'Dehydration risk on a diuretic. Vela has already scheduled a hydration call.']
    ];
    var chips = ['Restart or adjust diuretic', 'Order labs', 'Refer to cardiologist', 'Nurse visit', 'Reassess in 48 h'];

    app.innerHTML =
      '<div class="dr">' +
      '<div class="dr-bar"><span class="fm-logo"><svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg></span><span class="dr-bar-t">Pre-visit clinical brief</span>' +
      '<span class="dr-who"><span class="initials"><svg viewBox="0 0 24 24" class="ui-ic"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1-3.6 3.7-5.5 7-5.5s6 1.9 7 5.5"/></svg></span><span><b>Family doctor</b><small>Plan network</small></span></span></div>' +

      '<header class="dr-head">' + photo(p.id, 'dr-av') +
      '<div class="dr-id"><span class="eb">Video visit today at 14:30 · requested by Vela at 07:45</span><h1>Maria <em>Souza</em></h1>' +
      '<p>79 · female · Mooca, São Paulo · lives alone · daughter Ana is the authorized contact</p>' +
      '<div class="tags"><span>Heart failure (LVEF 38%)</span><span>Type 2 diabetes</span><span>Hypertension</span><span>No known allergies</span></div></div>' +
      '<div class="dr-risk"><span class="mono">30-day hospitalization risk</span><strong><em>High ·</em> 72%</strong><small>was 18% 7 days ago</small>' +
      '<button class="btn dark" id="join"><svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Join video visit</button></div>' +
      '</header>' +

      '<div class="dr-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Reason</span><h2>Why Vela requested this visit</h2></div></div>' +
      '<p class="dr-sum">Presentation consistent with <b>early heart failure decompensation</b>. Over the past 3 days: reported orthopnea and LE edema, resting HR 86 bpm (baseline 70), sleep 4.8 h with 6 awakenings per night. Furosemide not refilled in 9 days; ibuprofen since Nov 28.</p>' +
      '<div class="sta" id="sig">' + d.signals.map(function (s) {
        return '<div class="stl"><span class="kc-sheen"></span><div class="sg-m"><strong>' + s.w + '%</strong><div><b>' + esc(s.title) + '</b><span>' + esc(s.src) + ' · ' + esc(s.when) + '</span></div></div>' +
          '<div class="kc-more"><div><div class="kc-row"><span>' + esc(s.detail) + '</span></div></div></div></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Each signal’s share of the risk increase. Hover to see the data.</div></section>' +

      '<section class="box dr-cons"><div class="box-h"><div><span class="mono">For the visit</span><h2>Points to consider</h2><p>Vela organizes the data. The clinical decision is yours.</p></div></div>' +
      '<ol>' + consider.map(function (c, i) { return '<li><b>0' + (i + 1) + '</b><div><strong>' + c[0] + '</strong><span>' + c[1] + '</span></div></li>'; }).join('') + '</ol>' +
      '<div class="dr-done"><span class="mono">Already done by Vela today</span><p>Advised raising the head of the bed, ordered furosemide from the network pharmacy, advised stopping ibuprofen, and notified her daughter.</p></div></section>' +
      '</div>' +

      '<section class="box dr-trends"><div class="box-h"><div><span class="mono">Trends · 14 days</span><h2>How she compares with her baseline</h2><p>The shaded band is Maria’s baseline, measured over prior months</p></div>' +
      '<div class="lg"><span><i class="k-band"></i>her baseline</span><span><i class="sw vela"></i>last 14 days</span></div></div>' +
      '<div class="tr-grid">' + d.normal.map(function (s) {
        var last = s.v[s.v.length - 1], out = last < s.band[0] || last > s.band[1];
        return '<div class="tr-c' + (out ? ' out' : '') + '"><div class="tr-h"><span>' + esc(s.label) + '</span><small>' + esc(s.src) + '</small></div>' +
          '<div class="tr-v"><strong>' + num(last, s.fmt) + '</strong><small>' + esc(s.unit) + '</small><em>baseline ' + num(s.band[0], s.fmt) + '–' + num(s.band[1], s.fmt) + '</em></div>' +
          trend(s) + '<div class="tr-x"><span>Nov 22</span><span>today</span></div></div>';
      }).join('') + '</div></section>' +

      '<div class="dr-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Medications</span><h2>Current meds and adherence</h2><p>From pharmacy refills and calls</p></div></div>' +
      '<div class="md-l">' + d.meds.map(function (m) {
        var a = m.adherence;
        return '<div class="md' + (m.flag ? ' fl' : '') + '"><div><b>' + esc(m.name) + '</b><span>' + esc(m.dose) + '</span>' + (m.flag ? '<em>' + esc(m.flag) + '</em>' : '') + '</div>' +
          (a == null ? '<span class="md-n">new</span>' : '<div class="md-a"><div class="sv-bar"><i style="width:' + a + '%;background:' + (a < 70 ? 'var(--high)' : 'var(--ink-2)') + '"></i></div><b>' + a + '%</b></div>') + '</div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">History</span><h2>Labs and events</h2><p>From the Avena plan and Vela</p></div></div>' +
      '<div class="lb-l">' + labs.map(function (l) { return '<div><span>' + l[0] + '<small>' + l[2] + '</small></span><b>' + l[1] + '</b></div>'; }).join('') + '</div>' +
      '<div class="sv-t">Events</div><div class="hs-l">' + hist.map(function (h) { return '<div><time>' + h[0] + '</time><span>' + h[1] + '</span></div>'; }).join('') + '</div></section>' +

      '<section class="box dr-after"><div class="box-h"><div><span class="mono">After the visit</span><h2>Record your plan</h2><p>Vela adjusts follow-up and updates the family</p></div></div>' +
      '<div class="ch-l">' + chips.map(function (c) { return '<button class="chip-t">' + c + '</button>'; }).join('') + '</div>' +
      '<textarea placeholder="E.g., restart furosemide 40 mg today; creatinine and potassium in 5 days"></textarea>' +
      '<button class="btn dark" id="send">Send to Vela <span class="arr">↗</span></button>' +
      '<div class="sv-t">Vela follows up</div><ul class="fl-l">' +
      '<li>Calls at 24, 48, and 72 h: breathing, swelling, and sleep</li><li>Confirms the pharmacy refill</li><li>Tracks resting HR and sleep from her smartwatch</li>' +
      '<li class="b">Alerts you if breathing doesn’t improve in 48 h or resting HR rises above 95 bpm</li></ul></section>' +
      '</div>' +
      '<div class="dr-foot">Maria authorized sharing this brief with the plan network on Mar 12, 2035. Fictional data.</div>' +
      '</div>';

    VelaLayers(app.querySelector('#sig'), '.stl', 0);
    app.querySelector('#join').addEventListener('click', function () { toast('Demo: this would open the video visit with Maria at 14:30.'); });
    app.querySelectorAll('.chip-t').forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); }); });
    app.querySelector('#send').addEventListener('click', function () {
      toast('Demo: your plan would go to Vela, which would adjust the calls and send Ana a simple summary.');
    });
  }

  return { family: family, doctor: doctor, switcher: switcher };
})();
