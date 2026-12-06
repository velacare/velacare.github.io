/* Plataforma Vela (demo): dados fictícios. Pessoas, plano e números são inventados. */
(function () {
  // Variação determinística, para os minigráficos saírem iguais a cada carregamento.
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 14 valores diários: dia -13 = início, dia -7 = risco de uma semana atrás, dia 0 = hoje.
  function series(seed, start, mid, end, ease) {
    var r = rng(seed), out = [];
    for (var i = 0; i < 14; i++) {
      var v = i <= 6 ? start + (mid - start) * (i / 6) : mid + (end - mid) * Math.pow((i - 6) / 7, ease || 1);
      if (i !== 0 && i !== 6 && i !== 13) v += (r() - 0.5) * 2.4;
      out.push(Math.max(1, Math.round(v)));
    }
    return out;
  }

  // tone: cor de fundo usada enquanto a foto não existe.
  var P = [
    { id: 'maria-souza', card: '7813', change: 'alta', checkins: 7, actions: { total: 4, ai: 3, net: 1 }, adm12: 1, ps12: 1,
      name: 'Maria Souza', age: 79, sex: 'f', hood: 'Mooca', region: 'Leste',
      conds: ['IC', 'DM2', 'HAS'], alone: true, risk: 72, prev: 18, s: [16, 18, 72, 1.7],
      status: 'watch', note: 'Video visit today at 14:30', urgent: true,
      last: { src: 'call', when: '07:20', text: 'Short of breath lying down, swollen ankles' }, tone: '#f3d9c9' },

    { id: 'jose-almeida', card: '2290', change: 'alta', checkins: 7, actions: { total: 6, ai: 5, net: 1 }, adm12: 1, ps12: 3,
      name: 'José Almeida', age: 84, sex: 'm', hood: 'Santana', region: 'Norte',
      conds: ['DPOC', 'HAS'], alone: false, risk: 58, prev: 41, s: [40, 41, 58, 1],
      status: 'watch', note: 'AI calls twice a day',
      last: { src: 'family', when: '08:55', text: 'Wife: “he’s coughing more at night”' }, tone: '#d9e2ea' },

    { id: 'antonia-ferreira', card: '5148', change: 'leve', checkins: 6, actions: { total: 9, ai: 5, net: 4 }, adm12: 2, ps12: 2,
      name: 'Antônia Ferreira', age: 88, sex: 'f', hood: 'Tatuapé', region: 'Leste',
      conds: ['IC', 'DRC'], alone: false, risk: 46, prev: 44, s: [43, 44, 46, 1],
      status: 'watch', note: 'Nurse visit at 11:00',
      last: { src: 'vela', when: '09:10', text: 'Home care nurse booked for 11:00' }, tone: '#eadfca' },

    { id: 'sebastiao-lima', card: '0675', change: 'leve', checkins: 7, actions: { total: 8, ai: 6, net: 2 }, adm12: 1, ps12: 1,
      name: 'Sebastião Lima', age: 81, sex: 'm', hood: 'Penha', region: 'Leste',
      conds: ['DM2', 'HAS'], alone: false, risk: 34, prev: 38, s: [52, 38, 34, 1],
      status: 'post', note: 'Post-discharge, pneumonia · day 6 of 30',
      last: { src: 'call', when: '08:30', text: 'No fever, eating well, used the inhaler once' }, tone: '#dde8de' },

    { id: 'francisco-oliveira', card: '3321', change: 'nenhuma', checkins: 7, actions: { total: 2, ai: 2, net: 0 }, adm12: 0, ps12: 1,
      name: 'Francisco Oliveira', age: 83, sex: 'm', hood: 'Ipiranga', region: 'Sul',
      conds: ['IC', 'DPOC'], alone: false, risk: 11, prev: 12, s: [12, 12, 11, 1],
      status: 'stable', note: 'Plan’s team calls the caregiver today',
      last: { src: 'family', when: '08:12', text: 'Caregiver: “swollen ankles, skipped breakfast”' }, tone: '#e3e1f0' },

    { id: 'lourdes-pereira', card: '9054', change: 'nenhuma', checkins: 6, actions: { total: 3, ai: 3, net: 0 }, adm12: 0, ps12: 1,
      name: 'Lourdes Pereira', age: 90, sex: 'f', hood: 'Vila Mariana', region: 'Sul',
      conds: ['OP', 'HAS'], alone: true, risk: 18, prev: 17, s: [17, 17, 18, 1],
      status: 'stable', note: 'Gait test booked',
      last: { src: 'watch', when: 'Yesterday', text: 'Fall detected; the AI called and she was fine' }, tone: '#f0dfe2' },

    { id: 'conceicao-rodrigues', card: '4417', change: 'nenhuma', checkins: 7, actions: { total: 7, ai: 5, net: 2 }, adm12: 1, ps12: 1,
      name: 'Conceição Rodrigues', age: 85, sex: 'f', hood: 'Santo Amaro', region: 'Sul',
      conds: ['IC', 'HAS'], alone: false, risk: 18, prev: 24, s: [30, 24, 18, 1],
      status: 'post', note: 'Post-discharge, heart failure · day 19 of 30',
      last: { src: 'call', when: 'Yesterday', text: 'Walked to the bakery again, no shortness of breath' }, tone: '#e6ded2' },

    { id: 'geraldo-ribeiro', card: '6602', change: 'nenhuma', checkins: 6, actions: { total: 1, ai: 1, net: 0 }, adm12: 0, ps12: 1,
      name: 'Geraldo Ribeiro', age: 86, sex: 'm', hood: 'Tucuruvi', region: 'Norte',
      conds: ['IC', 'FA', 'DRC'], alone: false, risk: 14, prev: 13, s: [13, 13, 14, 1],
      status: 'stable', note: 'Extra AI call tomorrow',
      last: { src: 'watch', when: '06:15', text: 'Resting heart rate 8 bpm above his baseline for 5 days' }, tone: '#e2e9ec' },

    { id: 'irene-nascimento', card: '1189', change: 'nenhuma', checkins: 7, actions: { total: 6, ai: 4, net: 2 }, adm12: 1, ps12: 1,
      name: 'Irene Nascimento', age: 79, sex: 'f', hood: 'Saúde', region: 'Sul',
      conds: ['HAS', 'OP'], alone: false, risk: 12, prev: 14, s: [16, 14, 12, 1],
      status: 'stable', note: 'Post-discharge, hip fracture · day 27 of 30',
      last: { src: 'family', when: '09:05', text: 'Daughter: “PT done, walking with the walker”' }, tone: '#e0e8da' },

    { id: 'benedito-carvalho', card: '8736', change: 'nenhuma', checkins: 6, actions: { total: 1, ai: 1, net: 0 }, adm12: 0, ps12: 0,
      name: 'Benedito Carvalho', age: 80, sex: 'm', hood: 'Lapa', region: 'Oeste',
      conds: ['DPOC'], alone: true, risk: 16, prev: 15, s: [15, 15, 16, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'whatsapp', when: '08:02', text: '“Good morning! Off to the market.”' }, tone: '#e9e1d4' },

    { id: 'joaquim-teixeira', card: '2954', change: 'nenhuma', checkins: 4, actions: { total: 1, ai: 1, net: 0 }, adm12: 0, ps12: 1,
      name: 'Joaquim Teixeira', age: 87, sex: 'm', hood: 'Vila Matilde', region: 'Leste',
      conds: ['DPOC', 'HAS'], alone: false, risk: 14, prev: 14, s: [14, 14, 14, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'call', when: 'Mon', text: 'Routine check-in: no changes' }, tone: '#e6e4df' },

    { id: 'helena-costa', card: '7460', change: 'nenhuma', checkins: 7, actions: { total: 0, ai: 0, net: 0 }, adm12: 0, ps12: 0,
      name: 'Helena Costa', age: 76, sex: 'f', hood: 'Pinheiros', region: 'Oeste',
      conds: ['HAS', 'FA'], alone: true, risk: 12, prev: 11, s: [11, 11, 12, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'whatsapp', when: '07:48', text: '“Good morning! I slept well.”' }, tone: '#dbe6e9' },

    { id: 'terezinha-martins', card: '3087', change: 'nenhuma', checkins: 7, actions: { total: 1, ai: 1, net: 0 }, adm12: 0, ps12: 0,
      name: 'Terezinha Martins', age: 82, sex: 'f', hood: 'Casa Verde', region: 'Norte',
      conds: ['DM2'], alone: true, risk: 11, prev: 12, s: [12, 12, 11, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'energy', when: '07:10', text: 'Morning routine on time (shower at 07:10)' }, tone: '#efe3d2' },

    { id: 'raimundo-santos', card: '5512', change: 'nenhuma', checkins: 7, actions: { total: 2, ai: 2, net: 0 }, adm12: 0, ps12: 0,
      name: 'Raimundo Santos', age: 78, sex: 'm', hood: 'Butantã', region: 'Oeste',
      conds: ['DM2', 'DRC'], alone: false, risk: 9, prev: 10, s: [10, 10, 9, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'whatsapp', when: '07:30', text: '“Good morning. Blood sugar was 112 today.”' }, tone: '#e0e5ee' },

    { id: 'aparecida-gomes', card: '6928', change: 'nenhuma', checkins: 6, actions: { total: 0, ai: 0, net: 0 }, adm12: 0, ps12: 0,
      name: 'Aparecida Gomes', age: 77, sex: 'f', hood: 'Vila Prudente', region: 'Leste',
      conds: ['DM2', 'HAS'], alone: false, risk: 8, prev: 9, s: [9, 9, 8, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'whatsapp', when: '06:58', text: 'Voice note: “all good, my granddaughter is here”' }, tone: '#f1e0d5' },

    { id: 'oswaldo-moreira', card: '1375', change: 'nenhuma', checkins: 7, actions: { total: 0, ai: 0, net: 0 }, adm12: 0, ps12: 0,
      name: 'Oswaldo Moreira', age: 75, sex: 'm', hood: 'Perdizes', region: 'Oeste',
      conds: ['DM2', 'IC'], alone: false, risk: 6, prev: 6, s: [6, 6, 6, 1],
      status: 'stable', note: 'Acompanhamento de rotina',
      last: { src: 'whatsapp', when: '07:05', text: '“Good morning, all good here.”' }, tone: '#e3e9de' }
  ];

  // Sem foto ainda (cota diária do gerador acabou): ficam fora até a foto existir.
  var SEM_FOTO = ['helena-costa', 'terezinha-martins', 'raimundo-santos', 'aparecida-gomes', 'oswaldo-moreira'];

  // Ordem padrão da tela ("Atualizados agora"): mistura de situações, como numa carteira real.
  var ORDER = ['maria-souza', 'benedito-carvalho', 'jose-almeida', 'irene-nascimento', 'sebastiao-lima', 'joaquim-teixeira', 'antonia-ferreira', 'francisco-oliveira', 'conceicao-rodrigues', 'geraldo-ribeiro', 'lourdes-pereira'];

  P.forEach(function (p, i) {
    p.series = series(101 + i * 17, p.s[0], p.s[1], p.s[2], p.s[3]);
    p.delta = p.risk - p.prev;
    p.order = ORDER.indexOf(p.id) < 0 ? 99 : ORDER.indexOf(p.id);
  });

  window.VELA = {
    plan: { name: 'Avena', product: 'Care at Home' },
    today: { label: 'Wed, Dec 5, 2035', day: 5, month: 11, year: 2035 },
    user: { name: 'Health plan staff', role: 'Member base management' },
    // Carteira inteira. Os cards mostram a primeira página (16 pacientes); todas as telas batem com estes totais.
    totals: { followed: 1312, green: 1141, amber: 139, red: 32, perPage: 16, segments: { post: 64, alone: 402, moved: 46 } },
    city: 'São Paulo',
    regions: { Leste: 'East Zone', Norte: 'North Zone', Sul: 'South Zone', Oeste: 'West Zone' },
    condShort: { IC: 'Heart failure', DM2: 'Diabetes', HAS: 'Hypertension', DPOC: 'COPD', DRC: 'Kidney disease', FA: 'Arrhythmia', OP: 'Osteoporosis' },
    conditions: {
      IC: 'Heart failure', DM2: 'Type 2 diabetes', HAS: 'Hypertension', DPOC: 'COPD',
      DRC: 'Chronic kidney disease', FA: 'Atrial fibrillation', OP: 'Osteoporosis'
    },
    sources: { call: 'AI call', whatsapp: 'WhatsApp', family: 'Family', watch: 'Smartwatch', energy: 'Power usage', vela: 'Vela' },
    statuses: { watch: 'Needs attention', post: 'Post-discharge', stable: 'Stable' },
    patients: P.filter(function (p) { return SEM_FOTO.indexOf(p.id) < 0; })
  };
})();
