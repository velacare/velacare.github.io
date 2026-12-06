(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu com linha ao rolar
  var nav = document.getElementById('nav');
  function onScroll(){ nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // entrada ao rolar
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // contadores
  function fmt(n){ return n < 0 ? '−' + Math.abs(n) : String(n); }
  var co = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      co.unobserve(e.target);
      var el = e.target, to = parseFloat(el.dataset.count), suf = el.dataset.suffix || '';
      if(reduce){ el.textContent = fmt(to) + suf; return; }
      var t0 = null;
      (function step(t){
        if(!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1300), k = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(to * k)) + suf;
        if(p < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  }, {threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){ co.observe(el); });

  // persiana da capa (padrão KHAL): a foto não se mexe; as lâminas fecham e abrem por cima
  var blinds = document.getElementById('blinds');
  if(blinds){
    var srcs = (blinds.dataset.images || '').split(',').filter(Boolean);
    var fallback = [
      'radial-gradient(120% 90% at 30% 25%,#fce6f9 0%,#cf7bc8 45%,#551552 100%)',
      'radial-gradient(120% 90% at 70% 30%,#f3eee7 0%,#c9bba9 50%,#3a0a38 100%)'
    ];
    var slats = [], N = 0, imgs = [], cur = 0, busy = false, hot = {}, inside = false;
    function rnd(a, b){ return a + Math.random() * (b - a); }
    function count(){ return blinds.clientWidth < 480 ? 9 : 15; }

    function build(){
      N = count(); slats = []; blinds.innerHTML = '';
      blinds.style.gridTemplateColumns = 'repeat(' + N + ',1fr)';
      for(var k = 0; k < N; k++){
        var sl = document.createElement('div');
        sl.className = 'slat';
        sl.innerHTML = '<b></b><i></i>';
        blinds.appendChild(sl); slats.push(sl);
      }
    }
    // cada lâmina mostra a sua fatia da MESMA foto, na posição fixa: a foto fica parada
    function paint(k){
      var W = blinds.clientWidth, H = blinds.clientHeight, im = imgs[k];
      var bw = W, bh = H, bg;
      if(im && im.ok){
        var sc = Math.max(W / im.w, H / im.h); bw = im.w * sc; bh = im.h * sc;
        bg = 'url("' + im.src + '")';
      } else { bg = fallback[k % fallback.length]; }
      slats.forEach(function(sl){
        var i = sl.lastElementChild;
        i.style.backgroundImage = bg;
        i.style.backgroundSize = bw + 'px ' + bh + 'px';
        i.style.backgroundPosition = (-sl.offsetLeft - (bw - W) / 2) + 'px ' + (-(bh - H) / 2) + 'px';
      });
    }
    function open(sl){ if(!hot[slats.indexOf(sl)]) sl.classList.remove('closed'); }
    function close(sl){ sl.classList.add('closed'); }
    // onda: aplica fn lâmina a lâmina, da esquerda ou da direita
    function wave(fn, fromRight, step){
      for(var n = 0; n < N; n++){
        (function(sl, d){ setTimeout(function(){ fn(sl); }, d); })(slats[fromRight ? N - 1 - n : n], n * step);
      }
      return N * step;
    }
    // ciclo contínuo: abre, fecha, desce, sobe, abre, fecha... (troca a foto quando os fios descem)
    var HOLD = 2300;
    function loop(){
      if(inside){ setTimeout(loop, 400); return; }   // com o mouse em cima, espera ele sair
      busy = true;
      var dir = Math.random() < .5;
      var t1 = wave(close, dir, 45) + 650;                                              // fecha
      setTimeout(function(){
        var t2 = wave(function(sl){ sl.classList.add('gone'); }, dir, 28) + 500;        // desce
        setTimeout(function(){
          cur = (cur + 1) % imgs.length; paint(cur);
          var t3 = wave(function(sl){ sl.classList.remove('gone'); }, !dir, 28) + 450;  // sobe
          setTimeout(function(){
            var t4 = wave(open, !dir, 55) + 800;                                        // abre
            setTimeout(function(){ busy = false; setTimeout(loop, HOLD); }, t4);
          }, t3);
        }, t2);
      }, t1);
    }
    // mouse: as lâminas perto do cursor fecham; reabrem quando ele sai de perto
    function markHot(idx){
      var next = {};
      if(idx >= 0) for(var k = idx - 1; k <= idx + 1; k++) if(k >= 0 && k < N) next[k] = true;
      Object.keys(hot).forEach(function(k){
        if(!next[k]){
          (function(sl, kk){ setTimeout(function(){ if(!hot[kk] && !busy) sl.classList.remove('closed'); }, 420); })(slats[k], k);
        }
      });
      hot = next;
      Object.keys(hot).forEach(function(k){ close(slats[k]); });
    }
    blinds.addEventListener('mousemove', function(e){
      if(busy) return;
      inside = true;
      var r = blinds.getBoundingClientRect();
      markHot(Math.min(N - 1, Math.floor((e.clientX - r.left) / (r.width / N))));
    });
    blinds.addEventListener('mouseleave', function(){ inside = false; markHot(-1); });

    var pending = srcs.length;
    function ready(){
      imgs = imgs.filter(function(m){ return m.ok; });
      if(!imgs.length) imgs = [{ok:false}, {ok:false}];
      build(); paint(0);
      window.addEventListener('resize', function(){
        if(count() !== N){ build(); paint(cur); } else paint(cur);
      });
      if(reduce) return;
      // entrada: os fios sobem e as lâminas abrem em onda
      slats.forEach(function(sl){ sl.classList.add('instant', 'closed', 'gone'); });
      void blinds.offsetWidth;
      slats.forEach(function(sl){ sl.classList.remove('instant'); });
      busy = true;
      setTimeout(function(){
        var t = wave(function(sl){ sl.classList.remove('gone'); }, false, 28) + 400;
        setTimeout(function(){
          var t2 = wave(open, false, 55) + 800;
          setTimeout(function(){ busy = false; setTimeout(loop, HOLD); }, t2);
        }, t);
      }, 400);
    }
    if(!pending){ ready(); }
    else {
      imgs = srcs.map(function(){ return {ok:false}; });
      srcs.forEach(function(src, k){
        var im = new Image();
        im.onload = function(){ imgs[k] = {ok:true, src:src, w:im.naturalWidth, h:im.naturalHeight}; if(--pending === 0) ready(); };
        im.onerror = function(){ if(--pending === 0) ready(); };
        im.src = src;
      });
    }
  }

  // colunas de vidro: a coluna sob o mouse abre; sem mouse, abrem sozinhas uma a uma
  var pillars = document.getElementById('pillars');
  if(pillars){
    var pls = [].slice.call(pillars.querySelectorAll('.pillar')), plCur = -1, plUser = false, plTimer = null, plSeen = false;
    function plSet(i){
      plCur = i;
      pls.forEach(function(p, k){ p.classList.toggle('on', k === i); });
      pillars.classList.toggle('has-on', i >= 0);
    }
    function plAuto(){
      clearInterval(plTimer);
      if(reduce) return;
      plTimer = setInterval(function(){ if(!plUser && plSeen) plSet((plCur + 1) % pls.length); }, 3600);
    }
    pls.forEach(function(p, k){
      p.addEventListener('mouseenter', function(){ plUser = true; plSet(k); });
      p.addEventListener('focus', function(){ plUser = true; plSet(k); });
      p.addEventListener('click', function(){ plUser = true; plSet(k); });
      p.addEventListener('mousemove', function(e){
        var r = p.getBoundingClientRect();
        p.style.setProperty('--px', (e.clientX - r.left) + 'px');
        p.style.setProperty('--py', (e.clientY - r.top) + 'px');
      });
    });
    pillars.addEventListener('mousemove', function(e){
      var r = pillars.getBoundingClientRect();
      pillars.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      pillars.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    pillars.addEventListener('mouseleave', function(){ plUser = false; plAuto(); });
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(e){ plSeen = e.isIntersecting; if(plSeen && plCur < 0 && !plUser) setTimeout(function(){ if(plCur < 0) plSet(0); }, 600); });
      }, {threshold:.45}).observe(pillars);
    } else { plSeen = true; plSet(0); }
    plAuto();
  }

  // camadas do problema: a do mouse sobe e abre; sem mouse, abrem sozinhas uma a uma
  var strata = document.getElementById('strata');
  if(strata){
    var sts = [].slice.call(strata.querySelectorAll('.stratum')), stCur = -1, stUser = false, stSeen = false;
    function stSet(i){
      stCur = i;
      sts.forEach(function(el, k){ el.classList.toggle('on', k === i); });
      strata.classList.toggle('has-on', i >= 0);
    }
    sts.forEach(function(el, k){
      el.addEventListener('mouseenter', function(){ stUser = true; stSet(k); });
      el.addEventListener('focus', function(){ stUser = true; stSet(k); });
      el.addEventListener('click', function(){ stUser = true; stSet(k); });
      el.addEventListener('mousemove', function(e){
        var r = el.getBoundingClientRect();
        el.style.setProperty('--px', (e.clientX - r.left) + 'px');
        el.style.setProperty('--py', (e.clientY - r.top) + 'px');
      });
    });
    strata.addEventListener('mouseleave', function(){ stUser = false; });
    // reserva a altura da maior camada aberta, para o texto ao lado não pular
    function stFit(){
      if(window.innerWidth <= 1020){ strata.style.minHeight = ''; return; }
      // abre cada camada sem animação, no mesmo quadro, mede e volta: nada aparece na tela
      var keep = stCur, max = 0;
      strata.style.minHeight = '';
      strata.classList.add('measuring');
      for(var i = 0; i < sts.length; i++){
        stSet(i);
        var h = 0;
        sts.forEach(function(el){ h += el.offsetHeight; });
        max = Math.max(max, h + 10 * (sts.length - 1));
      }
      stSet(keep);
      void strata.offsetHeight;
      strata.classList.remove('measuring');
      strata.style.minHeight = (max + 4) + 'px';
    }
    stFit();
    window.addEventListener('resize', stFit);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(stFit);
    if(!reduce) setInterval(function(){ if(!stUser && stSeen) stSet((stCur + 1) % sts.length); }, 3800);
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(e){ stSeen = e.isIntersecting; if(stSeen && stCur < 0 && !stUser) setTimeout(function(){ if(stCur < 0) stSet(0); }, 500); });
      }, {threshold:.5}).observe(strata);
    } else { stSeen = true; stSet(0); }
  }

  // camadas do topo: abrem ao passar o mouse; giram sozinhas até alguém mexer
  var lwrap = document.getElementById('layers');
  if(lwrap){
    var lys = [].slice.call(lwrap.querySelectorAll('.layer'));
    var touched = false, ltimer = null;
    function sizeBody(){
      var mobile = window.matchMedia('(max-width:640px)').matches;
      var w = mobile ? lwrap.clientWidth : lwrap.clientWidth - (lys.length - 1) * (64 + 10);
      lwrap.style.setProperty('--ow', w + 'px');
    }
    function openLayer(el){ lys.forEach(function(l){ l.classList.toggle('open', l === el); }); }
    lys.forEach(function(l){
      l.addEventListener('mouseenter', function(){ touched = true; clearInterval(ltimer); openLayer(l); });
      l.addEventListener('click', function(){ touched = true; clearInterval(ltimer); openLayer(l); });
      l.addEventListener('focus', function(){ touched = true; clearInterval(ltimer); openLayer(l); });
    });
    sizeBody(); window.addEventListener('resize', sizeBody);
    var hint = document.getElementById('layerhint');
    if(hint && window.matchMedia('(hover: none)').matches) hint.textContent = 'Toque em cada camada';
    if(!reduce){
      ltimer = setInterval(function(){
        if(touched) return;
        var i = lys.findIndex(function(l){ return l.classList.contains('open'); });
        openLayer(lys[(i + 1) % lys.length]);
      }, 4200);
    }
  }

  // abre um item por vez no mouse/foco/toque; sem mouse, gira sozinho enquanto está na tela
  function rotator(root, items, opt){
    opt = opt || {};
    var cur = -1, user = false, seen = false, ht = null;
    function set(i){
      cur = i;
      items.forEach(function(el, k){
        el.classList.toggle('on', k === i);
        el.classList.toggle('before', i >= 0 && k < i);
        el.classList.toggle('after', i >= 0 && k > i);
      });
      root.classList.toggle('has-on', i >= 0);
      if(opt.onSet) opt.onSet(i, items[i]);
    }
    items.forEach(function(el, k){
      el.addEventListener('mouseenter', function(){
        user = true; clearTimeout(ht);
        ht = setTimeout(function(){ set(k); }, opt.hoverDelay || 0);
      });
      el.addEventListener('mouseleave', function(){ clearTimeout(ht); });
      el.addEventListener('focusin', function(){ user = true; set(k); });
      el.addEventListener('click', function(){ user = true; set(k); });
      el.addEventListener('mousemove', function(e){
        var r = el.getBoundingClientRect();
        el.style.setProperty('--px', (e.clientX - r.left) + 'px');
        el.style.setProperty('--py', (e.clientY - r.top) + 'px');
      });
    });
    root.addEventListener('mouseleave', function(){ user = false; });
    if(!reduce) setInterval(function(){
      if(!user && seen && !document.hidden) set((cur + 1) % items.length);
    }, opt.period || 3800);
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(e){
          seen = e.isIntersecting;
          if(seen && cur < 0 && !user) setTimeout(function(){ if(cur < 0) set(0); }, opt.delay || 600);
        });
      }, {threshold: opt.threshold || .4}).observe(root);
    } else { seen = true; set(0); }
  }

  // as três falhas do problema
  var fails = document.getElementById('fails');
  if(fails) rotator(fails, [].slice.call(fails.querySelectorAll('.fail')), {period:3800});

  // os dois lados: alterna "Hoje" e "Com a Vela"; o mouse mostra a Vela
  var duo = document.getElementById('duo');
  if(duo){
    var dBtns = [].slice.call(duo.querySelectorAll('.duo-switch button')), dState = 0, dUser = false, dSeen = false;
    function dSet(v){
      dState = v; duo.classList.toggle('on', v === 1);
      dBtns.forEach(function(b){ b.classList.toggle('on', +b.dataset.s === v); });
    }
    dBtns.forEach(function(b){ b.addEventListener('click', function(){ dUser = true; dSet(+b.dataset.s); }); });
    duo.querySelector('.duo-grid').addEventListener('mouseenter', function(){ dUser = true; dSet(1); });
    duo.addEventListener('mouseleave', function(){ dUser = false; });
    if(!reduce) setInterval(function(){ if(!dUser && dSeen && !document.hidden) dSet(1 - dState); }, 3600);
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){ es.forEach(function(e){ dSeen = e.isIntersecting; }); }, {threshold:.4}).observe(duo);
    } else { dSeen = true; }
  }

  // o que mudou até 2035
  var changes = document.getElementById('changes');
  if(changes) rotator(changes, [].slice.call(changes.querySelectorAll('.chg')), {period:3800});

  // as três telas da plataforma: a do mouse vira de frente
  var screens = document.getElementById('screens');
  if(screens){
    rotator(screens, [].slice.call(screens.querySelectorAll('.scr-item')), {period:4600, delay:1400, hoverDelay:90, threshold:.3});
    var sh = document.getElementById('scrhint');
    if(sh && window.matchMedia('(hover: none)').matches) sh.querySelector('span').textContent = 'Toque em cada tela';
  }
  // ontologia: cada nó explica o seu papel; gira sozinho até alguém mexer
  var omap = document.getElementById('ontomap'), ocap = document.getElementById('ontocap');
  if(omap && ocap){
    rotator(omap, [].slice.call(omap.querySelectorAll('.on2')), {period:3200, delay:400, threshold:.35, onSet:function(i, el){
      if(!el) return;
      ocap.innerHTML = '<b>' + el.querySelector('b').textContent + '</b><span>' + el.dataset.d + '</span>';
    }});
  }

  // segurança: brilho do cartão segue o mouse
  [].forEach.call(document.querySelectorAll('.tcard'), function(el){
    el.addEventListener('mousemove', function(e){
      var r = el.getBoundingClientRect();
      el.style.setProperty('--px', (e.clientX - r.left) + 'px');
      el.style.setProperty('--py', (e.clientY - r.top) + 'px');
    });
  });
})();
