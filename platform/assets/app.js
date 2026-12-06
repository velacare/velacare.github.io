/* Plataforma Vela (demo): estrutura, navegação e tela de Pacientes. */
(function () {
  var D = window.VELA;
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');

  document.getElementById('nav-count').textContent = D.totals.followed.toLocaleString('pt-BR');

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return n.toLocaleString('pt-BR'); }
  function pctTxt(n, total) { return (n / total * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%'; }
  function band(r) { return r >= 40 ? 'high' : r >= 20 ? 'medium' : 'low'; }
  var BAND = { high: 'Alto', medium: 'Médio', low: 'Baixo' };
  var ROUTINE = { alta: ['Muito diferente', 'high'], leve: ['Diferente', 'medium'], nenhuma: ['Normal', 'none'] };
  function initials(name) { var p = name.split(' '); return p[0][0] + p[p.length - 1][0]; }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }
  function avatar(p, cls) {
    return '<span class="av' + (cls ? ' ' + cls : '') + '" style="--tone:' + p.tone + '">' + initials(p.name) +
      '<img src="assets/fotos/' + p.id + '.jpg" alt="" loading="lazy" onerror="this.remove()"></span>';
  }
  function canOpen(id) { return !!(window.VelaPatient && VelaPatient.has(id)); }
  window.VelaUI = { esc: esc, fmt: fmt, band: band, avatar: avatar, toast: toast, canOpen: canOpen };

  /* ---------- visões: plano, médico, família ---------- */
  var NAV0 = document.getElementById('nav').innerHTML;
  var ICON = {
    plano: '<svg viewBox="0 0 24 24"><path d="M4 19.5h16"/><path d="M6.5 16V11M11 16V6.5M15.5 16v-4M20 16V8.5"/></svg>',
    medico: '<svg viewBox="0 0 24 24"><path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M10 12.5v2.5a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/></svg>',
    vela: '<svg viewBox="0 0 432.7 432.7" class="vm-vs"><use href="#vela-s"/></svg>',
    familia: '<svg viewBox="0 0 24 24"><circle cx="8" cy="7.5" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.8 19.5c.6-3.4 2.6-5.3 5.2-5.3s4.6 1.9 5.2 5.3M13.6 19.5c.5-2.6 1.8-4 3.4-4s2.9 1.4 3.4 4"/></svg>'
  };
  var USER_IC = '<svg viewBox="0 0 24 24" class="ui-ic"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1-3.6 3.7-5.5 7-5.5s6 1.9 7 5.5"/></svg>';
  var VIEWS = {
    vela: { name: 'Vela', who: 'Central da operação · todos os planos', brand: ['Vela', 'Central da operação'], user: ['RV', 'Rafaela Vidal', 'Operação Vela'], href: '#/vela',
      nav: [['#/vela', 'Central da operação', 'vela', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'], ['#/vela/acoes', 'Ações', 'acoes', '<svg viewBox="0 0 24 24"><path d="M4 7h11"/><path d="m12 4 3 3-3 3"/><path d="M20 17H9"/><path d="m12 14-3 3 3 3"/></svg>']] },
    plano: { name: 'Plano de saúde', who: 'Gestão da carteira · equipe do plano', brand: ['Seu plano de saúde', 'Cuidado em Casa'], user: [USER_IC, D.user.name, D.user.role], href: '#/' },
    medico: { name: 'Médico da família', who: 'Médico da família · rede do plano', brand: ['Médico da família', 'Rede do plano'], mark: ICON.medico, user: [USER_IC, 'Médico da família', 'Rede do plano'], href: '#/medico/maria-souza',
      nav: [['#/medico/maria-souza', 'Consulta de hoje · Maria', 'medico', '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>']] },
    familia: { name: 'Família', who: 'Ana, filha da Maria · sem login', brand: ['Família Souza', 'Acompanhando a Maria'], mark: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg>', user: ['AS', 'Ana Souza', 'Filha da Maria'], href: '#/familia/maria-souza',
      nav: [['#/familia/maria-souza', 'Como está a mãe', 'familia', '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg>']] }
  };
  var curView = '';
  function applyView(v) {
    document.body.dataset.view = v;
    if (v === curView) return; curView = v;
    var V = VIEWS[v];
    var pm = document.querySelector('.plan-mark');
    pm.innerHTML = v === 'vela' ? '<svg viewBox="0 0 432.7 432.7" class="vs"><use href="#vela-s"/></svg>' : (V.mark || '');
    pm.classList.toggle('pm-empty', v === 'plano');
    if (v === 'vela') document.querySelector('.plan-name').innerHTML = '<svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg>';
    else document.querySelector('.plan-name').textContent = V.brand[0];
    document.querySelector('.plan-sub').textContent = V.brand[1];
    document.getElementById('view-name').textContent = V.name;
    document.getElementById('user-ini').innerHTML = V.user[0];
    document.getElementById('user-name').textContent = V.user[1];
    document.getElementById('user-role').textContent = V.user[2];
    document.getElementById('nav').innerHTML = V.nav ? V.nav.map(function (n) {
      return '<a href="' + n[0] + '" data-nav="' + n[2] + '" class="on">' + n[3] + '<span class="lbl">' + n[1] + '</span></a>';
    }).join('') : NAV0;
    if (!V.nav) document.getElementById('nav-count').textContent = D.totals.followed.toLocaleString('pt-BR');
  }
  var viewMenu = null;
  function closeViewMenu() { if (viewMenu) { viewMenu.remove(); viewMenu = null; document.body.classList.remove('vm-open'); } }
  document.getElementById('view-btn').addEventListener('click', function (e) {
    e.stopPropagation();
    if (viewMenu) { closeViewMenu(); return; }
    viewMenu = document.createElement('div');
    viewMenu.className = 'vmenu';
    viewMenu.innerHTML = '<div class="vmenu-t">Ver a plataforma como</div>' + Object.keys(VIEWS).map(function (k) {
      return '<a href="' + VIEWS[k].href + '" class="' + (k === curView ? 'on' : '') + '"><span class="vm-i">' + ICON[k] + '</span><span><b>' + VIEWS[k].name + '</b><small>' + VIEWS[k].who + '</small></span></a>';
    }).join('') + '<div class="vmenu-f">Demonstração: plano, médico e família mostram a mesma idosa, a Maria Souza. A Vela vê todos os planos.</div>';
    document.body.appendChild(viewMenu); document.body.classList.add('vm-open');
    viewMenu.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeViewMenu(); });
  });
  document.addEventListener('mousedown', function (e) { if (viewMenu && !viewMenu.contains(e.target) && !e.target.closest('#view-btn')) closeViewMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeViewMenu(); });

  /* modo noturno: fica salvo no navegador */
  function setThemeLabel() {
    var dark = document.documentElement.dataset.theme === 'dark';
    var lbl = document.getElementById('theme-lbl'); if (lbl) lbl.textContent = dark ? 'Modo claro' : 'Modo noturno';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { b.setAttribute('aria-label', dark ? 'Modo claro' : 'Modo noturno'); });
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var dark = document.documentElement.dataset.theme !== 'dark';
      if (dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
      try { localStorage.setItem('vela-theme', dark ? 'dark' : 'light'); } catch (er) {}
      setThemeLabel();
    });
  });
  setThemeLabel();

  document.querySelectorAll('[data-soon]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); toast(a.dataset.soon + ': fora desta demonstração.'); });
  });

  /* ---------- estado e filtros ---------- */
  var EMPTY = { q: '', region: '', risk: '', status: '', cond: '', age: '', alone: false, moved: false, segment: 'all', sort: 'recent' };
  var S = Object.assign({}, EMPTY);
  var VIEW = 'cards';

  var FILTERS = [
    { k: 'region', label: 'Região', opts: Object.keys(D.regions).map(function (r) { return [r, D.regions[r]]; }) },
    { k: 'risk', label: 'Risco', opts: [['high', 'Alto · 40% ou mais'], ['medium', 'Médio · 20 a 39%'], ['low', 'Baixo · abaixo de 20%']] },
    { k: 'status', label: 'Situação', opts: Object.keys(D.statuses).map(function (s) { return [s, D.statuses[s]]; }) },
    { k: 'cond', label: 'Condição', opts: Object.keys(D.conditions).map(function (c) { return [c, D.conditions[c]]; }) },
    { k: 'age', label: 'Idade', opts: [['75', '75 a 79 anos'], ['80', '80 a 84 anos'], ['85', '85 a 89 anos'], ['90', '90 anos ou mais']] }
  ];
  var SORTS = [['recent', 'Atualizados agora'], ['risk', 'Maior risco'], ['change', 'Maior alta na semana']];
  var SEGMENTS = [
    ['all', 'Todos', D.totals.followed],
    ['post', 'Pós-alta (30 dias)', D.totals.segments.post],
    ['alone', 'Moram sozinhos', D.totals.segments.alone],
    ['moved', 'Risco subiu na semana', D.totals.segments.moved]
  ];

  function ageBand(a) { return a >= 90 ? '90' : a >= 85 ? '85' : a >= 80 ? '80' : '75'; }
  function list() {
    var q = S.q.trim().toLowerCase();
    var out = D.patients.filter(function (p) {
      if (q && (p.name + ' ' + p.hood).toLowerCase().indexOf(q) < 0) return false;
      if (S.region && p.region !== S.region) return false;
      if (S.risk && band(p.risk) !== S.risk) return false;
      if (S.status && p.status !== S.status) return false;
      if (S.cond && p.conds.indexOf(S.cond) < 0) return false;
      if (S.age && ageBand(p.age) !== S.age) return false;
      if (S.alone && !p.alone) return false;
      if (S.moved && p.delta < 5) return false;
      return true;
    });
    out.sort(S.sort === 'change' ? function (a, b) { return b.delta - a.delta || b.risk - a.risk; }
      : S.sort === 'risk' ? function (a, b) { return b.risk - a.risk; }
      : function (a, b) { return a.order - b.order; });
    return out;
  }
  function adhoc() { return !!(S.q || S.region || S.risk || S.cond || S.age || (S.status && S.segment !== 'post')); }

  /* ---------- card e linha ---------- */
  function trend(p) {
    if (p.delta >= 3) return '<span class="tr up">↑ era ' + p.prev + '%</span>';
    if (p.delta <= -3) return '<span class="tr down">↓ era ' + p.prev + '%</span>';
    return '<span class="tr flat">estável</span>';
  }
  function status(p) { return '<span class="st st-' + p.status + '"><i></i>' + D.statuses[p.status] + '</span>'; }
  function meta(p) { return p.age + ' anos · ' + esc(p.hood) + (p.alone ? ' · ' + (p.sex === 'f' ? 'mora sozinha' : 'mora sozinho') : ''); }

  function card(p, i) {
    var b = band(p.risk), r = ROUTINE[p.change];
    return '<article class="pcx r-' + b + (canOpen(p.id) ? ' open' : '') + '" data-id="' + p.id + '" tabindex="0" style="animation-delay:' + (i * 30) + 'ms;--tone:' + p.tone + '">' +
      '<div class="pcx-in"><img src="assets/fotos/' + p.id + '.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="pcx-ini">' + initials(p.name) + '</span>' +
      '<span class="pcx-shade"></span>' +
      '<div class="pcx-top"><span class="pcx-st st-' + p.status + '"><i></i>' + D.statuses[p.status] + '</span>' +
      '<span class="pcx-risk"><b><em>' + BAND[band(p.risk)] + ' ·</em> ' + p.risk + '%</b><small>' + (p.delta >= 3 ? '↑ era ' + p.prev + '%' : p.delta <= -3 ? '↓ era ' + p.prev + '%' : 'estável') + '</small></span></div>' +
      '<div class="pcx-info"><div class="pcx-name">' + esc(p.name) + '</div><div class="pcx-meta">' + meta(p) + '</div>' +
      '<div class="pcx-bar"><span style="width:' + p.risk + '%"></span></div>' +
      '<div class="pcx-more"><div><div class="pcx-facts"><span><i class="rdot rd-' + r[1] + '"></i>Rotina ' + r[0].toLowerCase() + '</span><span>Contato ' + p.checkins + ' de 7 dias</span></div>' +
      '<div class="pcx-conds">' + p.conds.map(function (c) { return D.condShort[c]; }).join(' · ') + '</div>' +
      (p.note ? '<div class="pcx-note">' + esc(p.note) + '</div>' : '') + '</div></div></div>' +
      '</div></article>';
  }

  var BCOL = { high: 'var(--high)', medium: 'var(--medium)', low: 'var(--low)' };
  function row(p) {
    var b = band(p.risk), r = ROUTINE[p.change];
    return '<tr class="' + (canOpen(p.id) ? 'open' : '') + '" data-id="' + p.id + '" tabindex="0">' +
      '<td><div class="who">' + avatar(p, 'sm') + '<div><b>' + esc(p.name) + '</b><small>Carteirinha •••• ' + p.card + '</small></div></div></td>' +
      '<td class="r">' + p.age + '</td>' +
      '<td>' + esc(p.hood) + '<span class="mut"> · ' + D.regions[p.region].replace('Zona ', '') + '</span></td>' +
      '<td class="mut">' + p.conds.map(function (c) { return D.condShort[c]; }).join(', ') + '</td>' +
      '<td><span class="mini"><b>' + BAND[b] + ' · ' + p.risk + '%</b><span class="bar"><i style="width:' + p.risk + '%;background:' + BCOL[b] + '"></i></span></span></td>' +
      '<td>' + trend(p).replace('class="tr', 'style="margin:0" class="tr') + '</td>' +
      '<td>' + status(p) + '</td>' +
      '<td><span class="st"><i class="rdot rd-' + r[1] + '"></i>' + r[0] + '</span></td>' +
      '<td class="r">' + p.checkins + '/7</td>' +
      '<td class="r">' + p.adm12 + '</td>' +
      '<td class="r">' + p.actions.total + '</td></tr>';
  }
  function table(items) {
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
      '<th>Paciente</th><th class="r">Idade</th><th>Bairro</th><th>Condições</th><th>Risco 30 dias</th><th>Na semana</th><th>Situação</th><th>Rotina hoje</th>' +
      '<th class="r">Contato</th><th class="r">Internações 12m</th><th class="r">Ações da Vela 90d</th>' +
      '</tr></thead><tbody>' + items.map(row).join('') + '</tbody></table></div>';
  }

  /* ---------- tela de Pacientes ---------- */
  function render() {
    var T = D.totals;
    app.innerHTML =
      '<header class="ph"><div><span class="eb">Carteira · Cuidado em Casa</span><h1>Os <em>idosos</em> acompanhados</h1><p>' + fmt(T.followed) + ' idosos de alto risco acompanhados em ' + D.city + ' · atualizado às 09:40</p></div>' +
      '<div class="ph-act"><div class="toggle" id="view"><button data-v="cards">Cards</button><button data-v="table">Tabela</button></div>' +
      '<button class="btn" id="export"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>Exportar</button></div></header>' +

      '<section class="strip">' +
      '<div><div class="sl">Em acompanhamento</div><div class="sval">' + fmt(T.followed) + '</div></div>' +
      '<div><div class="sl"><i class="i-high"></i>Risco alto · 40% ou mais</div><div class="sval">' + fmt(T.red) + '<small>' + pctTxt(T.red, T.followed) + '</small></div></div>' +
      '<div><div class="sl"><i class="i-medium"></i>Risco médio · 20 a 39%</div><div class="sval">' + fmt(T.amber) + '<small>' + pctTxt(T.amber, T.followed) + '</small></div></div>' +
      '<div><div class="sl"><i class="i-low"></i>Risco baixo · abaixo de 20%</div><div class="sval">' + fmt(T.green) + '<small>' + pctTxt(T.green, T.followed) + '</small></div></div>' +
      '</section>' +

      '<div class="tools"><div class="segs" role="tablist"><span class="seg-ind"></span>' + SEGMENTS.map(function (s) {
        return '<button class="seg" role="tab" data-seg="' + s[0] + '">' + s[1] + '<span class="n">' + fmt(s[2]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="filters" id="filters"></div></div>' +
      '<div class="resline" id="resline"></div>' +
      '<div id="results"></div>' +
      '<div class="more"><span id="pagetxt"></span><button class="btn" id="more">Carregar mais</button></div>';

    app.querySelector('.segs').addEventListener('click', function (e) {
      var b = e.target.closest('.seg'); if (!b) return;
      S = Object.assign({}, EMPTY, { segment: b.dataset.seg });
      if (S.segment === 'post') S.status = 'post';
      if (S.segment === 'alone') S.alone = true;
      if (S.segment === 'moved') { S.moved = true; S.sort = 'change'; }
      drawFilters(); drawResults();
    });
    app.querySelector('#view').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; VIEW = b.dataset.v; drawResults();
    });
    app.querySelector('#export').addEventListener('click', function () { toast('Demonstração: exportaria a lista filtrada em planilha.'); });
    app.querySelector('#more').addEventListener('click', function () { toast('Demonstração: só a primeira página de pacientes está carregada.'); });
    drawFilters(); drawResults();
  }

  function drawFilters() {
    var box = document.getElementById('filters');
    box.innerHTML =
      '<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>' +
      '<input id="q" type="search" placeholder="Buscar por nome ou bairro" value="' + esc(S.q) + '"></label>' +
      FILTERS.map(function (f) {
        var cur = f.opts.filter(function (o) { return o[0] === S[f.k]; })[0];
        if (cur && !(f.k === 'status' && S.segment === 'post')) {
          return '<button class="chip set" data-k="' + f.k + '"><span class="lbl">' + f.label + '</span>' + esc(cur[1].split(' · ')[0]) + '<span class="x" data-clear="' + f.k + '" aria-label="Limpar">×</span></button>';
        }
        return '<button class="chip" data-k="' + f.k + '">' + f.label + '<i class="cv"></i></button>';
      }).join('') +
      '<span class="grow"></span>' +
      '<button class="sort" id="sort">Ordenar por <b>' + SORTS.filter(function (s) { return s[0] === S.sort; })[0][1] + '</b><i class="cv"></i></button>';

    box.querySelector('#q').addEventListener('input', function (e) { S.q = e.target.value; drawResults(); });
    box.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function (e) {
        var k = chip.dataset.k;
        if (e.target.dataset.clear) { S[k] = ''; closeMenu(); drawFilters(); drawResults(); return; }
        var f = FILTERS.filter(function (x) { return x.k === k; })[0];
        openMenu(chip, f.label, f.opts, S[k], function (v) { S[k] = v; drawFilters(); drawResults(); });
      });
    });
    box.querySelector('#sort').addEventListener('click', function (e) {
      openMenu(e.currentTarget, 'Ordenar por', SORTS, S.sort, function (v) { S.sort = v; drawFilters(); drawResults(); }, true);
    });
  }

  /* menu suspenso dos filtros */
  var menuEl = null;
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  function openMenu(anchor, title, opts, cur, onPick, alignRight) {
    var same = menuEl && menuEl.dataset.for === title; closeMenu(); if (same) return;
    menuEl = document.createElement('div');
    menuEl.className = 'menu'; menuEl.dataset.for = title;
    menuEl.innerHTML = '<div class="mt">' + title + '</div>' + opts.map(function (o) {
      return '<button data-v="' + o[0] + '" class="' + (o[0] === cur ? 'on' : '') + '"><span class="ck"></span>' + esc(o[1]) + '</button>';
    }).join('');
    document.body.appendChild(menuEl);
    var r = anchor.getBoundingClientRect();
    menuEl.style.top = (r.bottom + window.scrollY + 6) + 'px';
    menuEl.style.left = (alignRight ? r.right - menuEl.offsetWidth : r.left) + window.scrollX + 'px';
    menuEl.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.dataset.v; closeMenu(); onPick(v === cur && !alignRight ? '' : v);
    });
  }
  document.addEventListener('mousedown', function (e) {
    if (menuEl && !menuEl.contains(e.target) && !e.target.closest('.chip,.sort')) closeMenu();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  function drawResults() {
    var items = list(), T = D.totals;
    document.querySelectorAll('.seg').forEach(function (b) { b.classList.toggle('on', b.dataset.seg === S.segment); });
    var on = document.querySelector('.seg.on'), ind = document.querySelector('.seg-ind');
    if (on && ind) { ind.style.width = on.offsetWidth + 'px'; ind.style.transform = 'translateX(' + on.offsetLeft + 'px)'; }
    document.querySelectorAll('#view button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === VIEW); });

    var rl = document.getElementById('resline');
    if (adhoc()) {
      rl.innerHTML = items.length + (items.length === 1 ? ' paciente' : ' pacientes') + ' nesta página <button class="clear" id="clear">Limpar filtros</button>';
      rl.querySelector('#clear').addEventListener('click', function () { S = Object.assign({}, EMPTY); drawFilters(); drawResults(); });
    } else {
      rl.textContent = '';
    }
    document.getElementById('pagetxt').textContent = 'Mostrando ' + items.length + ' de ' + fmt(S.segment === 'all' ? T.followed : T.segments[S.segment]);

    var box = document.getElementById('results');
    box.innerHTML = !items.length ? '<div class="empty">Nenhum paciente desta página com esses filtros.</div>'
      : VIEW === 'table' ? table(items)
      : '<div class="grid">' + items.map(card).join('') + '</div>';
  }

  /* ---------- navegação ---------- */
  function openPatient(id) {
    if (canOpen(id)) location.hash = '#/paciente/' + id;
    else toast('Primeira versão: por enquanto só a ficha da Maria Souza está pronta.');
  }
  window.VelaUI.openPatient = openPatient;
  app.addEventListener('click', function (e) {
    var c = e.target.closest('[data-id]'); if (c && app.contains(c)) openPatient(c.dataset.id);
  });
  app.addEventListener('keydown', function (e) {
    var c = e.target.closest && e.target.closest('[data-id]');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPatient(c.dataset.id); }
  });

  var listScroll = 0, lastPage = 'inicio';
  function setNav(k) {
    document.querySelectorAll('#nav a').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === k); });
  }
  function route() {
    closeMenu();
    var h = location.hash;
    var m = h.match(/^#\/paciente\/([\w-]+)/);
    var p = m && D.patients.filter(function (x) { return x.id === m[1]; })[0];
    var was = document.body.dataset.page;
    var mv = h.match(/^#\/(familia|medico)\/([\w-]+)/);
    var pv = mv && D.patients.filter(function (x) { return x.id === mv[2]; })[0];
    if (h.indexOf('#/vela') !== 0) applyView(pv && canOpen(pv.id) ? mv[1] : 'plano');
    if (h.indexOf('#/vela') === 0) {
      applyView('vela');
      if (h.indexOf('#/vela/acoes') === 0) { document.body.dataset.page = 'acoes'; setNav('acoes'); VelaAcoes.render(app, toast, 'vela'); }
      else { document.body.dataset.page = 'vela'; setNav('vela'); VelaCentral.render(app, toast); }
      window.scrollTo(0, 0);
    } else if (pv && canOpen(pv.id)) {
      document.body.dataset.page = mv[1];
      VelaViews[mv[1] === 'familia' ? 'family' : 'doctor'](app, pv, VelaPatient.detail(pv.id), toast);
      window.scrollTo(0, 0);
    } else if (p && canOpen(p.id)) {
      document.body.dataset.page = 'paciente';
      setNav(lastPage === 'inicio' ? 'inicio' : lastPage === 'acoes' ? 'acoes' : 'pacientes');
      VelaPatient.render(app, p, D, toast, lastPage === 'inicio' ? ['#/', 'Home'] : lastPage === 'acoes' ? ['#/acoes', 'Ações'] : ['#/pacientes', 'Pacientes']);
    } else if (h.indexOf('#/acoes') === 0) {
      document.body.dataset.page = lastPage = 'acoes';
      setNav('acoes');
      VelaAcoes.render(app, toast, 'plano');
      window.scrollTo(0, 0);
    } else if (h.indexOf('#/resultados') === 0) {
      document.body.dataset.page = lastPage = 'resultados';
      setNav('resultados');
      VelaResults.render(app, D, toast);
      window.scrollTo(0, 0);
    } else if (h.indexOf('#/pacientes') === 0) {
      document.body.dataset.page = lastPage = 'pacientes';
      setNav('pacientes');
      render();
      window.scrollTo(0, was === 'paciente' ? listScroll : 0);
    } else {
      document.body.dataset.page = lastPage = 'inicio';
      setNav('inicio');
      VelaHome.render(app, D, toast);
      window.scrollTo(0, 0);
      if (h.indexOf('#/relatorio') === 0) VelaReport.open(D, toast);
    }
  }
  window.addEventListener('scroll', function () { if (document.body.dataset.page === 'pacientes') listScroll = window.scrollY; });
  window.addEventListener('hashchange', route);
  VelaCopilot.mount(document.getElementById('copilot'), D);
  route();
})();
