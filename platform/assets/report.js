/* Plataforma Vela (demo): relatório mensal de uma página, para imprimir ou compartilhar. Dados fictícios. */
window.VelaReport = (function () {
  var el = null;

  function close() {
    if (!el) return;
    el.remove(); el = null; document.body.classList.remove('rp-open');
    if (location.hash.indexOf('#/relatorio') === 0) history.replaceState(null, '', '#/');
  }

  function open(D, toast) {
    if (el) return;
    var K = VelaKPI, Rz = K.results, R = K.risk, M = K.month, F = K.forecast, U = window.VelaUI;
    var tot = R.high + R.medium + R.low;
    function pct(n) { return (n / tot * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%'; }

    el = document.createElement('div');
    el.className = 'rp-overlay';
    el.innerHTML =
      '<div class="rp-bar"><span>Relatório mensal · uma página</span><div>' +
      '<button class="btn" id="rp-copy"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>Copiar link</button>' +
      '<button class="btn dark" id="rp-print"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>Baixar PDF</button>' +
      '<button class="btn" id="rp-close" aria-label="Fechar">✕</button></div></div>' +

      '<article class="rp-page">' +
      '<header class="rp-h"><div class="rp-brand"><div class="plan-mark"><svg viewBox="0 0 32 32"><path d="M16 5C10.5 10.5 9.5 18 16 27C22.5 18 21.5 10.5 16 5Z" fill="#fff"/></svg></div>' +
      '<div><b>Avena Saúde</b><span class="rp-pw">Cuidado em Casa · powered by <svg class="vl" viewBox="0 0 1361.9 418.8" role="img" aria-label="Vela"><use href="#vela-logo"/></svg></span></div></div>' +
      '<div class="rp-when"><b>Relatório mensal</b><span>' + M.name.charAt(0).toUpperCase() + M.name.slice(1) + '</span></div></header>' +

      '<h1>A carteira de idosos em <em>uma página</em></h1>' +
      '<p class="rp-lead">Em novembro, a taxa de internação dos ' + U.fmt(K.followed) + ' idosos acompanhados foi de <b>' + Rz.rate + '</b>, contra ' + Rz.cmpRate +
      ' no grupo de comparação (' + Rz.drop + '). Foram <b>' + Rz.avoidedMonth + ' internações a menos</b> e cerca de <b>' + Rz.savedMonth + '</b> a menos em internação no mês.</p>' +

      '<section class="rp-kpis">' +
      '<div><span>Idosos acompanhados</span><b>' + U.fmt(K.followed) + '</b><small>+' + K.newMonth + ' no mês</small></div>' +
      '<div><span>Taxa de internação</span><b>' + Rz.rate + '</b><small>comparação: ' + Rz.cmpRate + '</small></div>' +
      '<div><span>Internações a menos</span><b>' + Rz.avoidedMonth + '</b><small>' + Rz.avoidedYear + ' desde março</small></div>' +
      '<div><span>Gasto a menos</span><b>' + Rz.savedMonth + '</b><small>retorno de ' + Rz.roi + ' sobre a Vela</small></div>' +
      '</section>' +

      '<section class="rp-sec"><div class="rp-t">Taxa de internação em 30 dias · com a Vela × grupo de comparação</div><div id="rp-line"></div></section>' +

      '<section class="rp-2">' +
      '<div><div class="rp-t">Risco da carteira hoje</div>' +
      '<div class="rp-stack"><i class="s-high" style="flex:' + R.high + '"></i><i class="s-medium" style="flex:' + R.medium + '"></i><i class="s-low" style="flex:' + R.low + '"></i></div>' +
      '<div class="rp-rows">' +
      '<div><span><i class="sq i-high"></i>Alto · 40% ou mais</span><b>' + R.high + '</b><em>' + pct(R.high) + '</em></div>' +
      '<div><span><i class="sq i-medium"></i>Médio · 20 a 39%</span><b>' + R.medium + '</b><em>' + pct(R.medium) + '</em></div>' +
      '<div><span><i class="sq i-low"></i>Baixo · abaixo de 20%</span><b>' + U.fmt(R.low) + '</b><em>' + pct(R.low) + '</em></div>' +
      '</div></div>' +
      '<div><div class="rp-t">Operação no mês</div><div class="rp-rows">' +
      '<div><span>Conversas com idosos</span><b>' + M.talks + '</b></div>' +
      '<div><span>Mudanças percebidas</span><b>' + M.changes + '</b></div>' +
      '<div><span>Resolvidas pela Vela, sem a equipe</span><b>' + M.solvedPct + '</b></div>' +
      '<div><span>Encaminhadas à equipe do plano</span><b>' + M.team + '</b></div>' +
      '<div><span>Tempo médio até a primeira ação</span><b>' + M.firstAction + '</b></div>' +
      '</div></div></section>' +

      '<section class="rp-sec"><div class="rp-t">Próximos 30 dias</div>' +
      '<p class="rp-p"><b>' + F.month + ' internações previstas</b> (faixa de ' + F.monthRange + '), ' + F.fromHigh + '% delas entre os ' + R.high + ' idosos de risco alto. ' +
      'Onda de calor em 6 e 7 de dezembro: 418 ligações de hidratação programadas. Rede com agenda reduzida entre 24/12 e 1/1: a Vela vai antecipar consultas de 63 idosos.</p></section>' +

      '<section class="rp-sec"><div class="rp-t">Destaques</div><ul class="rp-ul">' +
      '<li>72% das internações de novembro estavam em risco alto ou médio na semana anterior. Em média, a Vela percebeu a piora 4,2 dias antes.</li>' +
      '<li>92% das mudanças percebidas foram resolvidas pela própria Vela, por ligação, lembrete, farmácia ou teleconsulta.</li>' +
      '<li>A principal causa de encaminhamento à equipe foi idoso sem contato (31%). A Vela propõe incluir um vizinho como contato de reserva.</li>' +
      '</ul></section>' +

      '<footer class="rp-f"><span>Gerado pela Vela em 5 dez 2035, 09:40</span><span>Comparação com idosos de mesmo perfil da carteira, sem a Vela · custo médio de internação R$ 36 mil</span></footer>' +
      '</article>';

    document.body.appendChild(el);
    document.body.classList.add('rp-open');
    VelaCharts.line(el.querySelector('#rp-line'), { width: 640, height: 190, interactive: false });

    el.querySelector('#rp-close').addEventListener('click', close);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    el.querySelector('#rp-print').addEventListener('click', function () { window.print(); });
    el.querySelector('#rp-copy').addEventListener('click', function () {
      var url = location.origin + location.pathname + '#/relatorio';
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(
        function () { toast('Link do relatório copiado.'); },
        function () { toast('Link: ' + url); });
    });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#/relatorio') !== 0) close(); });

  return { open: open, close: close };
})();
