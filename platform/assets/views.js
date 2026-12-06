/* Plataforma Vela (demo): outras visões da mesma paciente. Família (página simples, aberta pelo WhatsApp) e médico da rede (resumo antes da consulta). Dados fictícios. */
window.VelaViews = (function () {
  var DAYS14 = ['22', '23', '24', '25', '26', '27', '28', '29', '30', '1', '2', '3', '4', '5'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(v, f) { return v.toLocaleString('pt-BR', { minimumFractionDigits: f, maximumFractionDigits: f }); }
  function photo(id, cls) { return '<span class="vw-ph ' + (cls || '') + '"><img src="assets/fotos/' + id + '.jpg" alt=""></span>'; }

  /* seletor de visão (demonstração) */
  function switcher(cur, id) {
    var v = [['plano', 'Plano de saúde', '#/paciente/' + id], ['medico', 'Médico', '#/medico/' + id], ['familia', 'Família', '#/familia/' + id]];
    return '<div class="vsw" role="tablist" aria-label="Trocar de visão"><span class="vsw-l">Visão</span>' + v.map(function (x) {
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
    var wkd = ['qui', 'sex', 'sáb', 'dom', 'seg', 'ter', 'hoje'];
    var maxS = 8;

    /* ---------- WhatsApp ---------- */
    var wa =
      '<div class="phone wa"><div class="ph-notch"></div><div class="ph-screen">' + SB +
      '<div class="wa-top"><span class="wa-back">‹</span><span class="wa-av"><svg class="vs" viewBox="0 0 432.7 432.7" aria-hidden="true"><use href="#vela-s"/></svg></span><div class="wa-who"><b>Vela · cuidado da Maria</b><small id="wa-st">online</small></div>' +
      '<span class="wa-ic">' + IC.video + '</span></div>' +
      '<div class="wa-body" id="wa-body">' +
      '<div class="wa-day">Domingo</div>' +
      '<div class="wa-m in"><b class="wa-t">Resumo da semana</b>A semana da sua mãe foi tranquila: dormiu bem, respondeu todos os bom-dias e conversou com a gente na segunda, quarta e sexta.<span class="wa-h">10:00</span></div>' +
      '<div class="wa-day">Hoje</div>' +
      '<div class="wa-m in">' + esc(d.familyNote) + '<span class="wa-h">07:40</span></div>' +
      '<div class="wa-m out">Obrigada! Passo lá no almoço e vejo se o remédio chegou.<span class="wa-h">07:52 <em>✓✓</em></span></div>' +
      '<div class="wa-m in">Combinado, Ana. Depois da consulta das 14h30 eu te conto o que a médica disse.<span class="wa-h">07:53</span></div>' +
      '</div>' +
      '<div class="wa-quick" id="wa-quick"><button>Como ela está agora?</button><button>O remédio chegou?</button><button>Posso entrar na consulta?</button></div>' +
      '<div class="wa-in" id="wa-in">' +
      '<span class="wa-plus">' + IC.plus + '</span>' +
      '<form class="wa-field" id="wa-form"><input id="wa-text" placeholder="Mensagem" autocomplete="off"><span class="wa-cam">' + IC.cam + '</span></form>' +
      '<button class="wa-act" id="wa-act" aria-label="Gravar áudio">' + IC.mic + '</button>' +
      '<div class="wa-rec" id="wa-rec" hidden><button class="wa-del" id="wa-del" aria-label="Apagar">' + IC.trash + '</button><i class="rec-dot"></i><b id="wa-tm">0:00</b><span class="rec-w">' + wave(22, 3) + '</span><button class="wa-act send" id="wa-snd" aria-label="Enviar áudio">' + IC.send + '</button></div>' +
      '</div></div></div>';

    /* ---------- app da família ---------- */
    var app2 =
      '<div class="phone fa"><div class="ph-notch"></div><div class="ph-screen" id="fa-screen">' + SB +
      '<div class="fa-top"><span class="fa-logo"><svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg><small>Família</small></span><span class="fa-bell">' + IC.bell + '<i></i></span></div>' +

      '<div class="fa-hero"><img src="assets/fotos/' + p.id + '.jpg" alt=""><span class="fa-shade"></span>' +
      '<span class="fa-pill"><i></i>Precisa de atenção</span>' +
      '<div class="fa-hero-t"><small>Sua mãe</small><b>Maria Souza, 79</b><span>Atualizado hoje às 09:40</span></div></div>' +

      '<div class="fa-now"><b>Ela dormiu pior e está mais cansada.</b> Já estamos cuidando: o remédio do coração chega hoje e ela tem consulta às 14h30.</div>' +

      '<div class="fa-next"><span class="fa-next-i">' + IC.video + '</span><div><small>Próximo</small><b>Consulta por vídeo · 14h30</b><span>Dra. Helena Prado</span></div><button class="fa-join" data-fa="consulta">Entrar junto</button></div>' +

      '<div class="fa-h">Os números dela</div>' +
      '<div class="fa-grid">' +
      '<div class="fa-k warn"><span class="fa-ki">' + IC.moon + '</span><small>Sono esta noite</small><b>4h48</b><em>normal dela: 7h</em></div>' +
      '<div class="fa-k warn"><span class="fa-ki">' + IC.walk + '</span><small>Passos ontem</small><b>1.400</b><em>normal: 3.200</em></div>' +
      '<div class="fa-k ok"><span class="fa-ki">' + IC.pill + '</span><small>Remédios</small><b>5 de 6</b><em>1 chega hoje, 12h</em></div>' +
      '<div class="fa-k ok"><span class="fa-ki">' + IC.heart + '</span><small>Conversou com a Vela</small><b>7 de 7</b><em>dias na semana</em></div>' +
      '</div>' +

      '<div class="fa-card"><div class="fa-ch"><b>Sono na semana</b><span>horas por noite</span></div><div class="fa-bars">' +
      sleep.map(function (v, i) {
        return '<div class="fa-bar' + (v < 6.5 ? ' low' : '') + '"><em>' + num(v, 1) + '</em><i style="height:' + Math.round(v / maxS * 84) + 'px"></i><span>' + wkd[i] + '</span></div>';
      }).join('') + '<span class="fa-norm" style="bottom:' + Math.round(18 + 6.5 / maxS * 84) + 'px"></span></div>' +
      '<div class="fa-cf">A linha marca o normal dela, a partir de 6h30.</div></div>' +

      '<div class="fa-h">Hoje</div><div class="fa-card fa-tl">' +
      '<div class="ok"><time>07:20</time><span>A Vela ligou para ela</span></div>' +
      '<div class="ok"><time>07:32</time><span>Remédio do coração pedido</span></div>' +
      '<div class="ok"><time>07:52</time><span>Você confirmou a visita no almoço</span></div>' +
      '<div><time>12:00</time><span>Entrega do remédio</span></div>' +
      '<div class="nx"><time>14:30</time><span>Consulta com a Dra. Helena</span></div></div>' +

      '<div class="fa-h">Como ajudar</div><div class="fa-card fa-help">' +
      '<label class="done"><input type="checkbox" checked><span>Passar lá no almoço</span></label>' +
      '<label><input type="checkbox"><span>Ver se o remédio chegou</span></label>' +
      '<label><input type="checkbox"><span>Guardar o remédio do joelho</span></label>' +
      '<label><input type="checkbox"><span>Deixar água por perto amanhã (34 °C)</span></label></div>' +

      '<div class="fa-share">' + '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>' +
      '<span>A Maria escolheu o que você vê: como ela está, remédios e consultas. As conversas completas ficam só com ela.</span></div>' +
      '<div class="fa-pad"></div>' +
      '<nav class="fa-tab"><a class="on">' + IC.home + '<span>Início</span></a><a data-fa="agenda">' + IC.cal + '<span>Agenda</span></a><a data-fa="conversar">' + IC.chat + '<span>Conversar</span></a><a data-fa="ajustes">' + IC.gear + '<span>Ajustes</span></a></nav>' +
      '</div></div>';

    app.innerHTML =
      '<header class="ph fam-ph"><div><span class="eb">Visão da família · Ana Souza, filha da Maria</span><h1>O que a <em>família</em> acompanha</h1></div>' +
      '<div class="fam-kpi"><div><b>1 toque</b><span>para mandar um áudio</span></div><div><b>4 números</b><span>que a filha entende</span></div><div><b>0</b><span>porcentagem ou jargão</span></div></div></header>' +
      '<div class="fam-stage"><div class="ph-cap">' + wa + '<span class="mono">WhatsApp · conversa com a Vela</span></div>' +
      '<div class="ph-cap">' + app2 + '<span class="mono">App Vela Família</span></div></div>';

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
      if (q === '__audio') a = 'Ouvi seu áudio, Ana. Anotei que ela <b>reclamou de tontura ao levantar</b> e passei para a enfermeira, junto com o resumo da Dra. Helena. Se piorar, me avise aqui.';
      else if (/remédio|remedio|furosemida|farmácia/.test(t)) a = 'A furosemida saiu da farmácia às 09:12 e <b>chega até as 12h</b>. Quando você estiver lá, confere se veio a caixa branca e azul?';
      else if (/consulta|médica|medica|entrar|vídeo|video/.test(t)) a = 'Pode sim! A consulta é <b>hoje às 14h30</b> com a Dra. Helena. Te mando o link 10 minutos antes, aqui e no app.';
      else if (/como (ela|a mãe|mae|mãe)|está agora|esta agora|como está|como esta/.test(t)) a = 'Agora de manhã ela disse que está cansada, mas sem dor no peito. O fôlego ao falar ainda está pior que o normal. <b>Nada de urgência</b>: o plano é a consulta das 14h30.';
      else if (/obrigad|valeu|ok|beleza/.test(t)) a = 'Por nada, Ana. Estou de olho nela por aqui.';
      else a = 'Anotado, Ana. Vou juntar isso ao que a gente já sabe da sua mãe e, se for importante, aviso a enfermeira.';
      st.textContent = 'digitando…'; st.classList.add('typing');
      setTimeout(function () { st.textContent = 'online'; st.classList.remove('typing'); add(a + '<span class="wa-h">' + now() + '</span>', 'in'); }, 1100);
    }
    function sendText(q) {
      q = q.trim(); if (!q) return;
      add(esc(q) + '<span class="wa-h">' + now() + ' <em>✓✓</em></span>', 'out');
      txt.value = ''; setAct(); reply(q);
    }
    function setAct() { var has = !!txt.value.trim(); act.innerHTML = has ? IC.send : IC.mic; act.classList.toggle('send', has); act.setAttribute('aria-label', has ? 'Enviar' : 'Gravar áudio'); }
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
        toast(k === 'consulta' ? 'Demonstração: a Ana entraria na teleconsulta junto com a mãe, às 14h30.' : 'Demonstração: esta aba do app não está nesta versão.');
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
    var pts = v.map(function (a, i) { return '<circle class="tp" cx="' + x(i).toFixed(1) + '" cy="' + y(a).toFixed(1) + '" r="2.4"><title>' + DAYS14[i] + (i < 9 ? ' nov' : ' dez') + ': ' + num(a, s.fmt) + ' ' + s.unit + '</title></circle>'; }).join('');
    return '<svg class="tr-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
      '<rect class="tb" x="0" width="' + W + '" y="' + y(s.band[1]).toFixed(1) + '" height="' + (y(s.band[0]) - y(s.band[1])).toFixed(1) + '"/>' +
      '<path class="tl" d="' + d + '" vector-effect="non-scaling-stroke"/>' + pts +
      '<circle class="te" cx="' + x(L).toFixed(1) + '" cy="' + y(v[L]).toFixed(1) + '" r="4"/></svg>';
  }

  function doctor(app, p, d, toast) {
    var labs = [
      ['Ecocardiograma', 'FEVE 38%', 'jun 2035, na internação'],
      ['NT-proBNP', '1.450 pg/mL', '21 jun 2035, na alta'],
      ['Creatinina', '1,3 mg/dL', '12 ago 2035'],
      ['Potássio', '4,6 mEq/L', '12 ago 2035'],
      ['Hemoglobina glicada', '7,4%', '10 out 2035']
    ];
    var hist = [
      ['jun 2035', 'Internação por IC descompensada, 4 dias. Alta com furosemida 40 mg.'],
      ['jul 2035', 'Pós-alta de 30 dias sem volta ao hospital.'],
      ['14 nov', 'Cardiologista (Dr. Ricardo Lemos): rotina, sem mudança de remédio.'],
      ['21 nov', 'PA alta 3 dias seguidos: teleconsulta de rotina, dose mantida.']
    ];
    var consider = [
      ['Diurético sem uso há 9 dias, com sinais de congestão', 'Furosemida 40 mg não retirada desde 26 nov. Entrega da farmácia prevista para hoje às 12h.'],
      ['AINE em paciente com IC e em uso de losartana', 'Ibuprofeno 400 mg desde 28 nov, para dor no joelho. Suspenso hoje por orientação da Vela.'],
      ['Função renal e potássio sem exame há 4 meses', 'Último em 12 ago. Pode ser útil ao retomar ou ajustar o diurético.'],
      ['Mora sozinha e onda de calor amanhã (34 °C)', 'Com diurético, há risco de desidratação. A Vela já agendou ligação de hidratação.']
    ];
    var chips = ['Retomar ou ajustar diurético', 'Pedir exames', 'Encaminhar ao cardiologista', 'Visita de enfermagem', 'Reavaliar em 48 h'];

    app.innerHTML =
      '<div class="dr">' +
      '<div class="dr-bar"><span class="fm-logo"><svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg></span><span class="dr-bar-t">Resumo clínico para a consulta</span>' +
      '<span class="dr-who"><span class="initials"><svg viewBox="0 0 24 24" class="ui-ic"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1-3.6 3.7-5.5 7-5.5s6 1.9 7 5.5"/></svg></span><span><b>Médico da família</b><small>Rede do plano</small></span></span></div>' +

      '<header class="dr-head">' + photo(p.id, 'dr-av') +
      '<div class="dr-id"><span class="eb">Teleconsulta hoje às 14h30 · pedida pela Vela às 07:45</span><h1>Maria <em>Souza</em></h1>' +
      '<p>79 anos · feminino · Mooca, São Paulo · mora sozinha · filha Ana é o contato autorizado</p>' +
      '<div class="tags"><span>Insuficiência cardíaca (FEVE 38%)</span><span>Diabetes tipo 2</span><span>Hipertensão</span><span>Sem alergias conhecidas</span></div></div>' +
      '<div class="dr-risk"><span class="mono">Risco de internação · 30 dias</span><strong><em>Alto ·</em> 72%</strong><small>era 18% há 7 dias</small>' +
      '<button class="btn dark" id="join"><svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Entrar na teleconsulta</button></div>' +
      '</header>' +

      '<div class="dr-row">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Motivo</span><h2>Por que a Vela pediu esta consulta</h2></div></div>' +
      '<p class="dr-sum">Quadro compatível com <b>início de descompensação da insuficiência cardíaca</b>. Nos últimos 3 dias: dispneia ao decúbito e edema de membros inferiores relatados, FC de repouso 86 bpm (basal 70), sono de 4,8 h com 6 despertares por noite. Furosemida sem retirada há 9 dias e ibuprofeno desde 28 nov.</p>' +
      '<div class="sta" id="sig">' + d.signals.map(function (s) {
        return '<div class="stl"><span class="kc-sheen"></span><div class="sg-m"><strong>' + s.w + '%</strong><div><b>' + esc(s.title) + '</b><span>' + esc(s.src) + ' · ' + esc(s.when) + '</span></div></div>' +
          '<div class="kc-more"><div><div class="kc-row"><span>' + esc(s.detail) + '</span></div></div></div></div>';
      }).join('') + '</div>' +
      '<div class="rk-f">Peso de cada sinal no aumento do risco. Passe o mouse para ver o dado.</div></section>' +

      '<section class="box dr-cons"><div class="box-h"><div><span class="mono">Para a consulta</span><h2>Pontos a considerar</h2><p>A Vela organiza os dados. A decisão clínica é sua.</p></div></div>' +
      '<ol>' + consider.map(function (c, i) { return '<li><b>0' + (i + 1) + '</b><div><strong>' + c[0] + '</strong><span>' + c[1] + '</span></div></li>'; }).join('') + '</ol>' +
      '<div class="dr-done"><span class="mono">Já feito pela Vela hoje</span><p>Orientou cabeceira elevada, pediu a furosemida na farmácia da rede, orientou parar o ibuprofeno e avisou a filha.</p></div></section>' +
      '</div>' +

      '<section class="box dr-trends"><div class="box-h"><div><span class="mono">Tendências · 14 dias</span><h2>Como ela está contra o normal dela</h2><p>A faixa clara é o basal da Maria, medido nos meses anteriores</p></div>' +
      '<div class="lg"><span><i class="k-band"></i>basal dela</span><span><i class="sw vela"></i>últimos 14 dias</span></div></div>' +
      '<div class="tr-grid">' + d.normal.map(function (s) {
        var last = s.v[s.v.length - 1], out = last < s.band[0] || last > s.band[1];
        return '<div class="tr-c' + (out ? ' out' : '') + '"><div class="tr-h"><span>' + esc(s.label) + '</span><small>' + esc(s.src) + '</small></div>' +
          '<div class="tr-v"><strong>' + num(last, s.fmt) + '</strong><small>' + esc(s.unit) + '</small><em>basal ' + num(s.band[0], s.fmt) + ' a ' + num(s.band[1], s.fmt) + '</em></div>' +
          trend(s) + '<div class="tr-x"><span>22 nov</span><span>hoje</span></div></div>';
      }).join('') + '</div></section>' +

      '<div class="dr-3">' +
      '<section class="box"><div class="box-h"><div><span class="mono">Remédios</span><h2>Em uso e adesão</h2><p>Pela retirada na farmácia e pelas ligações</p></div></div>' +
      '<div class="md-l">' + d.meds.map(function (m) {
        var a = m.adherence;
        return '<div class="md' + (m.flag ? ' fl' : '') + '"><div><b>' + esc(m.name) + '</b><span>' + esc(m.dose) + '</span>' + (m.flag ? '<em>' + esc(m.flag) + '</em>' : '') + '</div>' +
          (a == null ? '<span class="md-n">novo</span>' : '<div class="md-a"><div class="sv-bar"><i style="width:' + a + '%;background:' + (a < 70 ? 'var(--high)' : 'var(--ink-2)') + '"></i></div><b>' + a + '%</b></div>') + '</div>';
      }).join('') + '</div></section>' +

      '<section class="box"><div class="box-h"><div><span class="mono">Histórico</span><h2>Exames e eventos</h2><p>Do plano Avena e da Vela</p></div></div>' +
      '<div class="lb-l">' + labs.map(function (l) { return '<div><span>' + l[0] + '<small>' + l[2] + '</small></span><b>' + l[1] + '</b></div>'; }).join('') + '</div>' +
      '<div class="sv-t">Eventos</div><div class="hs-l">' + hist.map(function (h) { return '<div><time>' + h[0] + '</time><span>' + h[1] + '</span></div>'; }).join('') + '</div></section>' +

      '<section class="box dr-after"><div class="box-h"><div><span class="mono">Depois da consulta</span><h2>Registre a conduta</h2><p>A Vela ajusta o acompanhamento e avisa a família</p></div></div>' +
      '<div class="ch-l">' + chips.map(function (c) { return '<button class="chip-t">' + c + '</button>'; }).join('') + '</div>' +
      '<textarea placeholder="Ex.: retomar furosemida 40 mg hoje; creatinina e potássio em 5 dias"></textarea>' +
      '<button class="btn dark" id="send">Enviar para a Vela <span class="arr">↗</span></button>' +
      '<div class="sv-t">A Vela acompanha depois</div><ul class="fl-l">' +
      '<li>Ligações em 24, 48 e 72 h: fôlego, inchaço e sono</li><li>Confirma a retirada do remédio na farmácia</li><li>FC de repouso e sono pelo relógio</li>' +
      '<li class="b">Avisa a senhora se o fôlego não melhorar em 48 h ou a FC passar de 95 em repouso</li></ul></section>' +
      '</div>' +
      '<div class="dr-foot">A Maria autorizou o compartilhamento deste resumo com a rede do plano em 12 mar 2035. Dados fictícios.</div>' +
      '</div>';

    VelaLayers(app.querySelector('#sig'), '.stl', 0);
    app.querySelector('#join').addEventListener('click', function () { toast('Demonstração: abriria a teleconsulta com a Maria às 14h30.'); });
    app.querySelectorAll('.chip-t').forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); }); });
    app.querySelector('#send').addEventListener('click', function () {
      toast('Demonstração: a conduta iria para a Vela, que ajustaria as ligações e mandaria um resumo simples para a Ana.');
    });
  }

  return { family: family, doctor: doctor, switcher: switcher };
})();
