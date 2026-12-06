/* Plataforma Vela (demo): fichas dos outros idosos da Avena (a da Maria está em patient.js). Dados fictícios.
   Cada ficha conta um caso diferente: crise de DPOC, retenção de líquido, pós-alta, queda, remédio novo, rotina, pedido da família. */
(function () {
  /* 14 dias de um sinal: 10 dentro do normal da pessoa e os 4 últimos como pedidos */
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function S(lo, hi, tail, fmt) {
    var v = [], k = Math.pow(10, fmt || 0);
    for (var i = 0; i < 10; i++) v.push(Math.round((lo + (hi - lo) * (.2 + rnd() * .6)) * k) / k);
    return v.concat(tail || [0, 0, 0, 0].map(function () { return Math.round((lo + (hi - lo) * (.25 + rnd() * .5)) * k) / k; }));
  }
  function M(label, unit, fmt, band, src, tail, extra) {
    var o = { label: label, unit: unit, fmt: fmt, band: band, src: src, v: S(band[0], band[1], tail, fmt) };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }
  function consents(day, energy) {
    var c = [['Ligações da IA', day], ['WhatsApp', day], ['Relógio e celular', day]];
    if (energy) c.push(['Conta de luz', day]);
    return c.concat([['Compartilhar com a família', day]]);
  }
  var HELENA = { name: 'Dra. Helena Prado', role: 'Médica de família · rede Avena', info: 'Recebe o resumo clínico', init: 'HP' };
  var add = function (id, d) { window.VelaPatient.add(id, d); };

  /* ---------------- José Almeida: começo de crise de DPOC ---------------- */
  add('jose-almeida', {
    lives: 'Mora com a esposa, Dona Cida', why: 'Por que a Vela sinalizou o José', chip: 'Caso aberto às 09:02', famTo: 'à Cida',
    intake: 'Avaliação de entrada por enfermeira em 03 abr 2035', changeText: 'Diferente do normal dele',
    contacts: { self: 'Ligar para José', family: 'Mensagem para Cida' },
    summary: 'Há 4 dias o José tosse mais à noite e usa a bombinha de alívio muito mais vezes. O oxigênio medido pelo relógio caiu e ele está andando menos. A esposa contou que o catarro mudou de cor.',
    signals: [
      { w: 26, src: 'Relógio', when: '4 últimos dias', title: 'Oxigênio mais baixo', detail: 'Saturação média de 91% (normal dele: 94 a 96%)' },
      { w: 22, src: 'Ligação da IA', when: 'hoje, 09:10', title: 'Bombinha de alívio 6 vezes ao dia', detail: 'Normal dele: 1 a 2 vezes' },
      { w: 18, src: 'Família', when: 'hoje, 08:55', title: 'Esposa percebeu tosse à noite', detail: 'Cida: “está tossindo mais à noite e o catarro ficou amarelado”' },
      { w: 12, src: 'Relógio', when: '3 últimas noites', title: 'Sono interrompido', detail: '5,2 h por noite (normal dele: 6 a 7 h)' },
      { w: 8, src: 'Celular', when: 'ontem', title: 'Andou menos', detail: '1.900 passos (normal dele: 3.000 a 3.800)' }
    ],
    conclusion: 'Padrão compatível com início de crise da DPOC.',
    normal: [
      M('Oxigênio no sangue', '%', 0, [94, 96], 'Relógio', [93, 92, 91, 91]),
      M('Bombinha de alívio', 'vezes/dia', 0, [1, 2], 'Ligação da IA', [3, 4, 5, 6]),
      M('Sono', 'h', 1, [6, 7], 'Relógio', [6.1, 5.6, 5.4, 5.2]),
      M('Passos por dia', 'mil', 1, [3.0, 3.8], 'Celular', [2.8, 2.4, 2.1, 1.9]),
      M('Fôlego ao falar', 'pausas/min', 0, [3, 5], 'Ligação da IA', [5, 6, 7, 8])
    ],
    plan: [
      { t: '08:55', done: true, text: 'A Cida mandou um áudio: tosse à noite e catarro amarelado' },
      { t: '09:02', done: true, text: 'A Vela abriu um alerta: risco subiu de 41% para 58% em 7 dias' },
      { t: '09:10', done: true, text: 'Ligação da IA: sem febre, falta de ar só ao andar. Revisou com ele o plano de ação da DPOC' },
      { t: '09:20', done: true, key: true, text: 'Agendou teleconsulta hoje às 16h com o pneumologista da rede Avena e mandou o resumo do caso' },
      { t: '16:00', text: 'Teleconsulta com o Dr. Paulo Viana, pneumologista' },
      { t: '', text: 'Depois: ligações 2 vezes ao dia até sexta' }
    ],
    rule: { name: 'Regra de cuidado da Avena · DPOC', text: 'Bombinha de alívio 3 vezes acima do normal + oxigênio abaixo de 92% → teleconsulta no mesmo dia.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Estável', text: 'Força e marcha sem mudança em 3 meses. A falta de ar é o que limita as caminhadas.', tags: ['Reabilitação pulmonar', 'Vacina da gripe em dia'] },
      { title: 'Contexto da região', tone: 'medium', value: 'Ar seco esta semana', text: 'Umidade abaixo de 30% na Zona Norte até sexta. Piora a tosse de quem tem DPOC.', tags: ['Lembrete de água e soro no nariz'] }
    ],
    sources: [
      { name: 'Ligação da IA', freq: '2 vezes ao dia, pelo alerta', status: 'Última hoje às 09:10',
        kpis: [['Duração', '5 min'], ['Pausas para respirar', '8/min'], ['Febre', 'não']],
        quote: [['IA', 'Seu José, quantas vezes o senhor usou a bombinha azul ontem?'], ['José', 'Ah, umas seis. À noite foi pior.', 'flag'], ['IA', 'E agora, sentado, falta o ar?'], ['José', 'Sentado não. Só quando ando.']],
        note: 'Próxima ligação: hoje às 19h' },
      { name: 'Família', freq: 'Quando quiserem, por áudio, foto ou texto', status: 'Último relato hoje às 08:55',
        kpis: [['Relatos no mês', '14'], ['Resumo semanal', 'Enviado domingo'], ['Quem manda', 'Cida, a esposa']],
        quote: [['Cida', '“Ele está tossindo mais à noite e o catarro ficou amarelado.”']], tags: ['tosse à noite', 'catarro'], note: 'A IA transforma o áudio em sinais' },
      { name: 'Relógio e celular', freq: 'Contínuo', status: 'Sincronizado há 8 min',
        kpis: [['Oxigênio', '91%'], ['Freq. em repouso', '84 bpm'], ['Passos ontem', '1.900']], note: 'O oxigênio cai mais à noite: 89% de mínima' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Salbutamol', 'acaba em 5 dias'], ['Manutenção', 'em dia'], ['Último pronto-socorro', '12 set']], note: 'Dados de farmácia e do plano Avena' }
    ],
    meds: [
      { name: 'Budesonida + formoterol', dose: '200/6 mcg · 2 jatos 2x ao dia', why: 'Manutenção da DPOC', by: 'Dr. Paulo Viana, pneumologista', last: '15 nov', adherence: 85 },
      { name: 'Tiotrópio', dose: '2,5 mcg · 2 jatos 1x ao dia', why: 'Manutenção da DPOC', by: 'Dr. Paulo Viana', last: '15 nov', adherence: 90 },
      { name: 'Salbutamol', dose: '100 mcg · quando faltar ar', why: 'Alívio da falta de ar', by: 'Dr. Paulo Viana', last: '02 dez', adherence: null, flag: 'Uso 3 vezes acima do normal' },
      { name: 'Anlodipino', dose: '5 mg · 1x ao dia', why: 'Pressão', by: 'Dra. Helena Prado, médica de família', last: '20 nov', adherence: 93 }
    ],
    medAlerts: [
      { tone: 'high', title: 'Bombinha de alívio 6 vezes ao dia', text: 'Uso acima do normal é sinal de crise. Levado para a teleconsulta das 16h.' },
      { tone: 'medium', title: 'Salbutamol acaba em 5 dias', text: 'No ritmo de agora. A nova retirada já foi pedida na farmácia da rede.' }
    ],
    people: [
      { name: 'Cida Almeida', role: 'Esposa · contato autorizado', info: 'Mora com ele · manda áudio quase todo dia', init: 'CA' },
      { name: 'Marcos Almeida', role: 'Filho', info: 'Mora em Guarulhos · recebe o resumo semanal', init: 'MA' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pneumologista · rede Avena', info: 'Teleconsulta hoje às 16h', init: 'PV' }
    ],
    familyNote: 'Oi, Cida! O José está tossindo mais e usando mais a bombinha, como a senhora contou. Marcamos uma consulta por vídeo hoje às 16h com o pneumologista. Se a falta de ar aparecer mesmo parado, ligue para o 192. Obrigado por avisar.',
    doctorNote: ['José Almeida, 84 anos · DPOC, HAS', 'Últimos 4 dias: SpO2 média 91% (basal 95%), salbutamol 6x/dia (basal 1–2), tosse noturna com escarro amarelado, sono 5,2 h.', 'Sem febre referida. Adesão à manutenção 85%.', 'Risco de internação em 30 dias: 58% (era 41%). Sugestão: avaliar crise de DPOC.'],
    consents: consents('03 abr 2035'),
    timeline: [
      { d: '05 dez', t: '09:20', type: 'vela', title: 'Teleconsulta marcada', text: 'Pneumologista da rede, hoje às 16h' },
      { d: '05 dez', t: '09:02', type: 'vela', title: 'Alerta aberto', text: 'Risco subiu de 41% para 58% em 7 dias' },
      { d: '05 dez', t: '08:55', type: 'family', title: 'Cida mandou um áudio', text: '“Está tossindo mais à noite”' },
      { d: '04 dez', t: '', type: 'watch', title: 'Oxigênio abaixo do normal', text: '91% de média no dia' },
      { d: '02 dez', t: '10:05', type: 'call', title: 'Ligação de rotina', text: 'Contou que usou mais a bombinha' },
      { d: '15 nov', t: '', type: 'plan', title: 'Consulta com pneumologista', text: 'Manutenção mantida' },
      { d: '30 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Ar seco: lembrete de água e soro no nariz' },
      { d: '12 set', t: '', type: 'plan', title: 'Pronto-socorro', text: 'Crise de DPOC, liberado no mesmo dia' },
      { d: '03 abr', t: '', type: 'plan', title: 'Entrada no programa', text: 'Avaliação por enfermeira' }
    ]
  });

  /* ---------------- Antônia Ferreira: retenção de líquido, rins ---------------- */
  add('antonia-ferreira', {
    lives: 'Mora com a filha, Sônia', why: 'Por que a Vela sinalizou a Antônia', chip: 'Caso aberto às 08:40', famTo: 'à Sônia',
    intake: 'Avaliação de entrada por enfermeira em 20 jan 2035', changeText: 'Um pouco diferente do normal dela',
    contacts: { self: 'Ligar para Antônia', family: 'Mensagem para Sônia' },
    summary: 'O peso da Antônia subiu 1,8 kg em 5 dias e as pernas estão mais inchadas. O exame de sangue da semana passada mostrou os rins trabalhando um pouco pior. Ela não sente falta de ar em repouso.',
    signals: [
      { w: 24, src: 'Balança', when: '5 últimos dias', title: 'Peso subiu 1,8 kg', detail: '63,6 kg hoje (normal dela: 61 a 62 kg)' },
      { w: 20, src: 'Laboratório', when: '28 nov', title: 'Creatinina subiu', detail: '1,9 mg/dL (era 1,6 em outubro)' },
      { w: 14, src: 'Ligação da IA', when: 'hoje, 08:50', title: 'Pernas mais inchadas', detail: 'Contou que o chinelo está apertando' },
      { w: 10, src: 'Família', when: 'ontem, 20:10', title: 'Urinando pouco', detail: 'Sônia: “ela foi pouco ao banheiro hoje”' }
    ],
    conclusion: 'Retenção de líquido com piora leve dos rins. Precisa de avaliação em casa.',
    normal: [
      M('Peso', 'kg', 1, [61.0, 62.0], 'Balança', [62.4, 62.9, 63.3, 63.6]),
      M('Inchaço nas pernas', 'de 0 a 3', 0, [0, 1], 'Ligação da IA', [1, 2, 2, 2]),
      M('Frequência cardíaca em repouso', 'bpm', 0, [68, 76], 'Relógio'),
      M('Passos por dia', 'mil', 1, [1.2, 1.8], 'Celular', [1.3, 1.1, 1.0, 0.9])
    ],
    plan: [
      { t: '08:40', done: true, text: 'A balança mostrou 1,8 kg a mais em 5 dias' },
      { t: '08:50', done: true, text: 'Ligação da IA: pernas mais inchadas, sem falta de ar em repouso' },
      { t: '09:10', done: true, key: true, text: 'Pediu visita de enfermagem do home care da Avena para hoje às 11h, com coleta de sangue' },
      { t: '09:15', done: true, text: 'Sônia, a filha, foi avisada e vai estar em casa' },
      { t: '11:00', text: 'Visita da enfermeira Juliana Reis (home care Avena)' },
      { t: '', text: 'O resultado do exame vai direto para a nefrologista' }
    ],
    rule: { name: 'Regra de cuidado da Avena · insuficiência cardíaca com doença renal', text: 'Peso +1,5 kg em 5 dias + creatinina subindo → visita de enfermagem em até 24 h.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Piorando devagar', text: 'Mais tempo sentada e passos caindo há 2 meses.', tags: ['Fisioterapia em casa', 'Revisão com a nefrologista'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: 'Máxima de 34 °C no Tatuapé. Com diurético e rins frágeis, a água precisa ser na medida certa.', tags: ['Orientação de líquidos com a enfermeira'] }
    ],
    sources: [
      { name: 'Ligação da IA', freq: 'Segunda, quarta e sexta · 9h', status: 'Última hoje às 08:50 (extra, pelo alerta)',
        kpis: [['Duração', '7 min'], ['Falta de ar', 'só ao andar'], ['Inchaço', 'maior']],
        quote: [['IA', 'Dona Antônia, como estão as pernas hoje?'], ['Antônia', 'Inchadas, filha. O chinelo está apertando.', 'flag']], note: 'Próxima ligação: amanhã, 9h' },
      { name: 'Balança', freq: 'Todo dia de manhã', status: 'Pesou hoje às 07:30',
        kpis: [['Hoje', '63,6 kg'], ['Há 5 dias', '61,8 kg'], ['Normal dela', '61 a 62 kg']], note: 'A balança manda o peso sozinha pelo Wi-Fi' },
      { name: 'Família', freq: 'Quando quiserem', status: 'Último relato ontem às 20:10',
        kpis: [['Relatos no mês', '9'], ['Resumo semanal', 'Enviado domingo'], ['Quem manda', 'Sônia, a filha']],
        quote: [['Sônia', '“Ela foi pouco ao banheiro hoje.”']], tags: ['urinando pouco'], note: 'A IA transforma o áudio em sinais' },
      { name: 'Laboratório e plano', freq: 'Exames e uso do plano', status: 'Exame de 28 nov',
        kpis: [['Creatinina', '1,9 mg/dL'], ['Potássio', '4,6'], ['Última consulta', '12 nov']], note: 'Dados do laboratório e do plano Avena' }
    ],
    meds: [
      { name: 'Furosemida', dose: '40 mg · 1x de manhã', why: 'Diurético (coração)', by: 'Dra. Renata Okada, nefrologista', last: '25 nov', adherence: 94 },
      { name: 'Espironolactona', dose: '25 mg · 1x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos, cardiologista', last: '25 nov', adherence: 90 },
      { name: 'Bisoprolol', dose: '2,5 mg · 1x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos', last: '25 nov', adherence: 92 },
      { name: 'Calcitriol', dose: '0,25 mcg · 1x ao dia', why: 'Rins e ossos', by: 'Dra. Renata Okada', last: '10 nov', adherence: 80 }
    ],
    medAlerts: [
      { tone: 'high', title: 'Peso subindo com o diurético em dia', text: 'Pode precisar de ajuste da dose. Fica para a avaliação de hoje.' },
      { tone: 'medium', title: 'Exame de 28 nov', text: 'Creatinina 1,9 (era 1,6 em outubro). Potássio normal.' }
    ],
    people: [
      { name: 'Sônia Ferreira', role: 'Filha · contato autorizado', info: 'Mora com ela · recebe o resumo semanal', init: 'SF' },
      { name: 'Juliana Reis', role: 'Enfermeira · home care Avena', info: 'Visita hoje às 11h', init: 'JR' },
      { name: 'Dra. Renata Okada', role: 'Nefrologista · rede Avena', info: 'Última consulta em 12 nov', init: 'RO' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologista · rede Avena', info: 'Última consulta em 30 set', init: 'RL' }
    ],
    familyNote: 'Oi, Sônia! O peso da sua mãe subiu um pouco nesta semana e as pernas estão mais inchadas. Hoje às 11h a enfermeira Juliana passa aí para examinar e colher sangue. Não precisa mudar nada nos remédios até ela chegar.',
    doctorNote: ['Antônia Ferreira, 88 anos · IC, DRC estágio 3b', 'Peso +1,8 kg em 5 dias (61,8 → 63,6 kg), edema de MMII relatado, diurese reduzida segundo a filha.', 'Creatinina 1,9 mg/dL em 28/11 (1,6 em outubro). K 4,6.', 'Risco de internação em 30 dias: 46% (era 44%). Visita de enfermagem hoje às 11h, com coleta.'],
    consents: consents('20 jan 2035'),
    timeline: [
      { d: '05 dez', t: '09:10', type: 'vela', title: 'Visita de enfermagem pedida', text: 'Home care hoje às 11h' },
      { d: '05 dez', t: '08:40', type: 'vela', title: 'Peso acima do normal', text: 'Balança: +1,8 kg em 5 dias' },
      { d: '04 dez', t: '20:10', type: 'family', title: 'Sônia mandou mensagem', text: '“Ela foi pouco ao banheiro hoje”' },
      { d: '28 nov', t: '', type: 'plan', title: 'Exame de sangue', text: 'Creatinina 1,9' },
      { d: '12 nov', t: '', type: 'plan', title: 'Consulta com nefrologista', text: 'Dose do diurético mantida' },
      { d: '20 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Diurético quase acabando: pediu na farmácia' },
      { d: '08 ago', t: '', type: 'plan', title: 'Alta hospitalar', text: 'Início do acompanhamento de 30 dias' },
      { d: '03 ago', t: '', type: 'plan', title: 'Internação', text: 'Insuficiência cardíaca · 5 dias' },
      { d: '14 mar', t: '', type: 'plan', title: 'Internação', text: 'Infecção urinária · 3 dias' }
    ]
  });

  /* ---------------- Sebastião Lima: pós-alta de pneumonia ---------------- */
  add('sebastiao-lima', {
    lives: 'Mora com a esposa, Dona Rute', why: 'O que a Vela acompanha no pós-alta do Sebastião', chip: 'Pós-alta · dia 6 de 30', famTo: 'à Rute',
    intake: 'Avaliação de entrada por enfermeira em 09 mai 2035', changeText: 'Melhorando, perto do normal dele',
    contacts: { self: 'Ligar para Sebastião', family: 'Mensagem para Rute' },
    summary: 'O Sebastião voltou para casa há 6 dias depois de 5 dias internado com pneumonia. Está sem febre, comendo bem e terminou o antibiótico. O risco está caindo, mas a primeira semana depois da alta ainda pede atenção.',
    signals: [
      { w: 14, src: 'Plano', when: '30 nov', title: 'Alta há 6 dias', detail: 'Pneumonia · 5 dias internado' },
      { w: 9, src: 'Celular', when: 'ontem', title: 'Ainda andando pouco', detail: '1.800 passos (normal dele: 3.000 a 4.000)' },
      { w: 6, src: 'Glicosímetro', when: 'esta semana', title: 'Glicose voltando ao normal', detail: 'Média de 138 mg/dL (era 210 na internação)' },
      { w: 3, src: 'Ligação da IA', when: 'hoje, 08:30', title: 'Sem febre há 4 dias', detail: '36,6 °C hoje de manhã' }
    ],
    conclusion: 'Recuperação dentro do esperado para o pós-alta. Seguir o plano de 30 dias.',
    normal: [
      { label: 'Temperatura', unit: '°C', fmt: 1, band: [36.0, 36.9], src: 'Ligação da IA', v: [36.6, 36.8, 37.9, 38.4, 38.1, 37.6, 37.2, 37.0, 36.9, 36.8, 36.6, 36.7, 36.5, 36.6] },
      { label: 'Oxigênio no sangue', unit: '%', fmt: 0, band: [94, 97], src: 'Relógio', v: [96, 96, 91, 90, 92, 93, 94, 95, 95, 96, 96, 96, 96, 96] },
      { label: 'Glicose média', unit: 'mg/dL', fmt: 0, band: [90, 150], src: 'Glicosímetro', v: [140, 145, 190, 215, 205, 180, 170, 160, 150, 145, 140, 138, 136, 138] },
      { label: 'Passos por dia', unit: 'mil', fmt: 1, band: [3.0, 4.0], src: 'Celular', v: [3.6, 3.4, 0.2, 0.1, 0.1, 0.2, 0.3, 0.6, 0.9, 1.1, 1.3, 1.5, 1.6, 1.8] }
    ],
    plan: [
      { t: '30 nov', done: true, text: 'Alta hospitalar: a Vela recebeu o resumo da alta e montou o plano de 30 dias' },
      { t: '01 dez', done: true, text: 'Ligação no dia seguinte: remédios conferidos com a Dona Rute' },
      { t: '02 dez', done: true, text: 'A farmácia da rede entregou o antibiótico e a bombinha' },
      { t: '04 dez', done: true, key: true, text: 'Teleconsulta de retorno com a Dra. Helena Prado: sem sinais de piora' },
      { t: '05 dez', done: true, text: 'Ligação de hoje: sem febre, comendo bem' },
      { t: 'dia 10', text: 'Raio-x de controle na rede Avena' },
      { t: 'dia 30', text: 'Fim do pós-alta' }
    ],
    rule: { name: 'Regra de cuidado da Avena · pós-alta', text: 'Ligar em dias alternados por 30 dias e fazer o retorno na primeira semana.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Recuperando', text: 'Perdeu força na internação. A meta é voltar aos 3.500 passos em 3 semanas.', tags: ['Fisioterapia em casa, 3x na semana'] },
      { title: 'Contexto da região', tone: 'medium', value: 'Gripe circulando', text: 'Casos de gripe subindo na Zona Leste. A vacina dele está em dia.', tags: ['Lembrete de vacina para a esposa'] }
    ],
    sources: [
      { name: 'Ligação da IA', freq: 'Dias alternados · pós-alta', status: 'Última hoje às 08:30',
        kpis: [['Febre', 'não'], ['Apetite', 'bom'], ['Bombinha', '1 vez']],
        quote: [['IA', 'Bom dia, seu Sebastião. Teve febre essa noite?'], ['Sebastião', 'Não, graças a Deus. Comi até pão no café.']], note: 'Próxima ligação: sábado, 9h' },
      { name: 'Glicosímetro', freq: '2 vezes ao dia', status: 'Medido hoje às 07:15',
        kpis: [['Hoje', '132 mg/dL'], ['Média da semana', '138'], ['Abaixo de 80', '2 vezes']], note: 'Duas medidas baixas de madrugada nesta semana' },
      { name: 'Relógio e celular', freq: 'Contínuo', status: 'Sincronizado há 20 min',
        kpis: [['Oxigênio', '96%'], ['Freq. em repouso', '74 bpm'], ['Passos ontem', '1.800']], note: 'Os passos sobem um pouco a cada dia' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Antibiótico', 'terminado'], ['Insulina', 'em dia'], ['Alta', '30 nov']], note: 'Resumo da alta recebido do hospital da rede' }
    ],
    meds: [
      { name: 'Amoxicilina + clavulanato', dose: '875 mg · 2x ao dia por 7 dias', why: 'Antibiótico (pneumonia)', by: 'Hospital da rede Avena', last: '30 nov', adherence: 100 },
      { name: 'Insulina NPH', dose: '12 unidades à noite', why: 'Diabetes', by: 'Dra. Helena Prado, médica de família', last: '30 nov', adherence: 90, novo: true },
      { name: 'Metformina', dose: '850 mg · 2x ao dia', why: 'Diabetes', by: 'Dra. Helena Prado', last: '18 nov', adherence: 86 },
      { name: 'Losartana', dose: '50 mg · 2x ao dia', why: 'Pressão', by: 'Dra. Helena Prado', last: '18 nov', adherence: 91 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Glicose baixa de madrugada', text: 'Duas medidas abaixo de 80 nesta semana (74 e 78). Levado ao retorno com a médica.' },
      { tone: 'medium', title: 'Insulina nova desde a internação', text: 'A Dona Rute aplica. A IA confere a glicose todo dia.' }
    ],
    people: [
      { name: 'Rute Lima', role: 'Esposa · contato autorizado', info: 'Mora com ele · aplica a insulina', init: 'RL' },
      { name: 'Paulo Lima', role: 'Filho', info: 'Recebe o resumo semanal', init: 'PL' },
      HELENA,
      { name: 'Carlos Mota', role: 'Fisioterapeuta · home care Avena', info: 'Segunda, quarta e sexta', init: 'CM' }
    ],
    familyNote: 'Oi, Rute! O Sebastião está indo bem: sem febre, comendo e terminou o antibiótico. A próxima ligação é no sábado. Se a febre voltar ou ele sentir falta de ar, responda aqui que a gente avisa a médica.',
    doctorNote: ['Sebastião Lima, 81 anos · DM2, HAS', 'Pós-alta de pneumonia comunitária, D6. Afebril há 4 dias, SpO2 96% em ar ambiente.', 'Amoxicilina-clavulanato concluída (7 dias). Glicemia média 138 mg/dL; 2 hipoglicemias leves (74 e 78) de madrugada.', 'Risco de internação em 30 dias: 34% (era 38%). Raio-x de controle no D10.'],
    consents: consents('09 mai 2035'),
    timeline: [
      { d: '05 dez', t: '08:30', type: 'call', title: 'Ligação do pós-alta', text: 'Sem febre, comendo bem' },
      { d: '04 dez', t: '15:00', type: 'plan', title: 'Teleconsulta de retorno', text: 'Sem sinais de piora' },
      { d: '02 dez', t: '', type: 'pharmacy', title: 'Entrega da farmácia', text: 'Antibiótico e bombinha' },
      { d: '01 dez', t: '10:00', type: 'call', title: 'Ligação do dia seguinte', text: 'Remédios conferidos com a esposa' },
      { d: '30 nov', t: '', type: 'plan', title: 'Alta hospitalar', text: 'Início do pós-alta de 30 dias' },
      { d: '25 nov', t: '', type: 'plan', title: 'Internação', text: 'Pneumonia · 5 dias' },
      { d: '24 nov', t: '', type: 'vela', title: 'Alerta da Vela', text: 'Febre e tosse: teleconsulta no mesmo dia, encaminhado ao pronto-socorro' },
      { d: '10 set', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Glicose alta 3 dias: conversa com a nutricionista' }
    ]
  });

  /* ---------------- Francisco Oliveira: remédio novo e tornozelos inchados ---------------- */
  add('francisco-oliveira', {
    lives: 'Mora com o filho · cuidadora de dia', why: 'O que a Vela está vendo no Francisco', chip: 'Com a equipe da Avena', famTo: 'ao Rafael',
    intake: 'Avaliação de entrada por enfermeira em 11 fev 2035', changeText: 'Perto do normal dele',
    contacts: { self: 'Ligar para Francisco', family: 'Mensagem para Rafael' },
    summary: 'A cuidadora contou hoje cedo que os tornozelos do Francisco estão inchados e que ele não quis tomar café. O peso e o fôlego estão no normal dele, então o risco segue baixo. Como o relato não se encaixa numa regra de cuidado, o caso foi para a equipe da Avena.',
    signals: [
      { w: 5, src: 'Família', when: 'hoje, 08:12', title: 'Tornozelos inchados', detail: 'Rosângela, a cuidadora: “não quis tomar café”' },
      { w: 3, src: 'Farmácia', when: '18 nov', title: 'Remédio novo para pressão', detail: 'Anlodipino 5 mg, de outra clínica' },
      { w: 2, src: 'Balança', when: 'hoje', title: 'Peso no normal', detail: '71,2 kg (normal dele: 70,5 a 72 kg)' },
      { w: 1, src: 'Ligação da IA', when: 'segunda', title: 'Fôlego no normal', detail: '3 pausas por minuto ao falar' }
    ],
    conclusion: 'Sem padrão de piora da insuficiência cardíaca. O inchaço pode ser do remédio novo.',
    normal: [
      M('Peso', 'kg', 1, [70.5, 72.0], 'Balança'),
      M('Fôlego ao falar', 'pausas/min', 0, [2, 4], 'Ligação da IA'),
      M('Sono', 'h', 1, [6.5, 7.5], 'Relógio'),
      M('Passos por dia', 'mil', 1, [2.2, 3.0], 'Celular')
    ],
    plan: [
      { t: '08:12', done: true, text: 'Rosângela, a cuidadora, mandou mensagem: tornozelos inchados e não tomou café' },
      { t: '08:20', done: true, text: 'A Vela conferiu peso, fôlego e remédios: tudo no normal dele' },
      { t: '08:25', done: true, key: true, text: 'Relato fora das regras de cuidado: o caso foi para a equipe da Avena' },
      { t: 'hoje', text: 'A equipe da Avena retorna à cuidadora' },
      { t: 'sex', text: 'Ligação de rotina da IA' }
    ],
    rule: { name: 'Por que foi para a equipe da Avena', text: 'Inchaço sem ganho de peso não está nas regras de cuidado.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Estável', text: 'Marcha e força sem mudança em 6 meses.', tags: ['Caminhada com a cuidadora'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C no Ipiranga. O calor também incha os tornozelos.', tags: ['Lembrete de água às 15h'] }
    ],
    sources: [
      { name: 'Família e cuidadora', freq: 'Quando quiserem, por áudio, foto ou texto', status: 'Último relato hoje às 08:12',
        kpis: [['Relatos no mês', '6'], ['Cuidadora', 'seg a sex, 8h às 17h'], ['Resumo semanal', 'Enviado domingo']],
        quote: [['Rosângela', '“Os tornozelos dele estão inchados e ele não quis tomar café.”']], tags: ['inchaço', 'sem apetite'], note: 'A IA transforma o áudio em sinais' },
      { name: 'Ligação da IA', freq: 'Segunda e sexta · 10h', status: 'Última segunda às 10:04',
        kpis: [['Duração', '5 min'], ['Pausas para respirar', '3/min'], ['Humor', 'bom']], note: 'Próxima ligação: sexta, 10h' },
      { name: 'Balança e relógio', freq: 'Contínuo', status: 'Pesou hoje às 07:40',
        kpis: [['Peso', '71,2 kg'], ['Freq. em repouso', '68 bpm'], ['Sono', '7,1 h']], note: 'Nada fora do normal dele' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Remédio novo', 'Anlodipino'], ['Desde', '18 nov'], ['Diurético', 'em dia']], note: 'Receita do anlodipino veio de uma clínica fora da rede' }
    ],
    meds: [
      { name: 'Furosemida', dose: '20 mg · 1x de manhã', why: 'Diurético (coração)', by: 'Dr. Ricardo Lemos, cardiologista', last: '22 nov', adherence: 95 },
      { name: 'Enalapril', dose: '10 mg · 2x ao dia', why: 'Coração e pressão', by: 'Dr. Ricardo Lemos', last: '22 nov', adherence: 93 },
      { name: 'Tiotrópio', dose: '2,5 mcg · 2 jatos 1x ao dia', why: 'DPOC', by: 'Dr. Paulo Viana, pneumologista', last: '10 nov', adherence: 88 },
      { name: 'Anlodipino', dose: '5 mg · 1x ao dia', why: 'Pressão', by: 'Clínica fora da rede', last: '18 nov', adherence: 100, novo: true, flag: 'Começou há 17 dias' }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Remédio novo pode inchar os tornozelos', text: 'O anlodipino começou em 18 nov. Inchaço é um efeito comum. Ponto para a equipe da Avena olhar.' }
    ],
    people: [
      { name: 'Rafael Oliveira', role: 'Filho · contato autorizado', info: 'Mora com ele · recebe o resumo semanal', init: 'RO' },
      { name: 'Rosângela Silva', role: 'Cuidadora', info: 'Segunda a sexta, 8h às 17h', init: 'RS' },
      HELENA,
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologista · rede Avena', info: 'Última consulta em 22 nov', init: 'RL' }
    ],
    familyNote: 'Oi, Rafael! A semana do seu pai foi tranquila: dormiu bem, caminhou com a Rosângela e tomou os remédios. Hoje ela notou os tornozelos inchados, e a equipe da Avena vai falar com ela ainda hoje.',
    doctorNote: ['Francisco Oliveira, 83 anos · IC, DPOC', 'Edema maleolar relatado pela cuidadora hoje. Peso estável (71,2 kg), sem dispneia, FC 68.', 'Anlodipino 5 mg iniciado em 18/11 por outro prescritor.', 'Risco de internação em 30 dias: 11% (era 12%). Caso com a equipe da Avena.'],
    consents: consents('11 fev 2035'),
    timeline: [
      { d: '05 dez', t: '08:25', type: 'vela', title: 'Caso para a equipe da Avena', text: 'Inchaço sem ganho de peso' },
      { d: '05 dez', t: '08:12', type: 'family', title: 'A cuidadora mandou mensagem', text: '“Tornozelos inchados, não tomou café”' },
      { d: '02 dez', t: '10:04', type: 'call', title: 'Ligação de rotina', text: 'Sem queixas' },
      { d: '22 nov', t: '', type: 'plan', title: 'Consulta com cardiologista', text: 'Remédios mantidos' },
      { d: '18 nov', t: '', type: 'pharmacy', title: 'Remédio novo', text: 'Anlodipino 5 mg' },
      { d: '15 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Bombinha acabando: pediu na farmácia' },
      { d: '20 ago', t: '', type: 'plan', title: 'Pronto-socorro', text: 'Falta de ar, liberado no mesmo dia' }
    ]
  });

  /* ---------------- Lourdes Pereira: queda e marcha mais lenta ---------------- */
  add('lourdes-pereira', {
    lives: 'Mora sozinha · sobrinha Márcia a 15 min', why: 'Por que a Vela sinalizou a Lourdes', chip: 'Queda ontem às 16:20', famTo: 'à Márcia',
    intake: 'Avaliação de entrada por enfermeira em 27 jun 2035', changeText: 'Perto do normal dela',
    contacts: { self: 'Ligar para Lourdes', family: 'Mensagem para Márcia' },
    summary: 'Ontem às 16:20 o relógio da Lourdes detectou uma queda na cozinha. A IA ligou em 1 minuto: ela levantou sozinha e estava sem dor. A caminhada dela vem ficando mais lenta, então a Vela marcou um teste de marcha com a fisioterapia.',
    signals: [
      { w: 7, src: 'Relógio', when: 'ontem, 16:20', title: 'Queda detectada', detail: 'Na cozinha · levantou sozinha' },
      { w: 5, src: 'Celular', when: '4 meses', title: 'Caminhada mais lenta', detail: '0,62 m/s (normal dela: 0,70 a 0,80)' },
      { w: 3, src: 'Conta de luz', premise: true, when: 'esta semana', title: 'Rotina da casa normal', detail: 'Acorda às 6h30 e toma banho todo dia' },
      { w: 2, src: 'Ligação da IA', when: 'ontem, 16:21', title: 'Sem dor depois da queda', detail: '“Escorreguei, mas já levantei”' }
    ],
    conclusion: 'Queda sem lesão, mas com caminhada mais lenta. A chance de cair de novo está acima do normal dela.',
    normal: [
      M('Velocidade de caminhada', 'm/s', 2, [0.70, 0.80], 'Celular', [0.68, 0.66, 0.64, 0.62]),
      M('Passos por dia', 'mil', 1, [1.8, 2.4], 'Celular', [2.0, 1.9, 1.8, 1.6]),
      M('Sono', 'h', 1, [6.0, 7.5], 'Relógio'),
      M('Acordou de madrugada', 'vezes', 0, [0, 1], 'Conta de luz', null, { premise: true })
    ],
    plan: [
      { t: '16:20', done: true, text: 'Ontem: o relógio detectou uma queda na cozinha' },
      { t: '16:21', done: true, text: 'A IA ligou: ela levantou sozinha e estava sem dor' },
      { t: '16:30', done: true, text: 'Márcia, a sobrinha, foi avisada e passou lá à noite' },
      { t: '09:00', done: true, key: true, text: 'Marcou teste de marcha em casa com a fisioterapia da rede Avena para quinta, 10h' },
      { t: '09:05', done: true, text: 'Ela não quis o botão de emergência: o caso foi para a equipe da Avena' },
      { t: 'qui', text: 'Teste de marcha em casa' }
    ],
    rule: { name: 'Regra de cuidado da Avena · quedas', text: 'Queda sem lesão + caminhada mais lenta → teste de marcha em até 7 dias.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Piorando devagar', text: 'Caminhada 11% mais lenta em 4 meses.', tags: ['Fisioterapia de equilíbrio', 'Barras no banheiro'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C na Vila Mariana. Morando sozinha, precisa lembrar da água.', tags: ['Ligação de hidratação às 15h'] }
    ],
    sources: [
      { name: 'Relógio', freq: 'Contínuo · detecta queda', status: 'Sincronizado há 5 min',
        kpis: [['Quedas no ano', '2'], ['Última', 'ontem, 16:20'], ['Freq. em repouso', '72 bpm']], note: 'Na queda, a IA liga em até 1 minuto; sem resposta, aciona o SAMU' },
      { name: 'Ligação da IA', freq: 'Segunda, quarta e sexta · 10h', status: 'Última ontem às 16:21 (pela queda)',
        kpis: [['Dor', 'nenhuma'], ['Tontura', 'não'], ['Duração', '4 min']],
        quote: [['IA', 'Dona Lourdes, o relógio avisou que a senhora caiu. Está tudo bem?'], ['Lourdes', 'Escorreguei no pano de chão, mas já levantei. Não doeu nada.']], note: 'Próxima ligação: sexta, 10h' },
      { name: 'Casa (conta de luz)', premise: true, freq: 'Contínuo · só para quem mora sozinho', status: 'Atualizado às 09:00',
        kpis: [['Acordou', '06:30'], ['Banho', 'todo dia'], ['Madrugada', '1 vez']], note: 'A rotina da casa não mudou' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Alendronato', '1 dose esquecida'], ['Pressão', 'em dia'], ['Último pronto-socorro', '14 jul']], note: 'Dados de farmácia e do plano Avena' }
    ],
    meds: [
      { name: 'Alendronato', dose: '70 mg · 1x por semana', why: 'Osteoporose', by: 'Dra. Helena Prado, médica de família', last: '06 nov', adherence: 75, flag: 'Esquece 1 dose por mês' },
      { name: 'Cálcio + vitamina D', dose: '600 mg/400 UI · 1x ao dia', why: 'Ossos', by: 'Dra. Helena Prado', last: '06 nov', adherence: 82 },
      { name: 'Losartana', dose: '50 mg · 1x ao dia', why: 'Pressão', by: 'Dra. Helena Prado', last: '20 nov', adherence: 94 },
      { name: 'Hidroclorotiazida', dose: '25 mg · 1x ao dia', why: 'Pressão', by: 'Dra. Helena Prado', last: '20 nov', adherence: 90 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Diurético e quedas', text: 'A hidroclorotiazida pode baixar a pressão ao levantar. Ponto para a próxima consulta.' },
      { tone: 'medium', title: 'Alendronato esquecido', text: 'Falta 1 dose a cada 4 semanas. Lembrete no WhatsApp toda segunda.' }
    ],
    people: [
      { name: 'Márcia Pereira', role: 'Sobrinha · contato autorizado', info: 'Mora a 15 min · recebe o resumo semanal', init: 'MP' },
      { name: 'Dona Célia', role: 'Vizinha', info: 'Tem a chave da casa', init: 'DC' },
      HELENA,
      { name: 'Bruno Tavares', role: 'Fisioterapeuta · rede Avena', info: 'Teste de marcha na quinta, 10h', init: 'BT' }
    ],
    familyNote: 'Oi, Márcia! Ontem a sua tia caiu na cozinha, mas levantou sozinha e está sem dor. Marcamos um teste de marcha em casa com a fisioterapia na quinta, às 10h. Obrigado por ter passado lá.',
    doctorNote: ['Lourdes Pereira, 90 anos · osteoporose, HAS', 'Queda da própria altura em 04/12, 16:20, sem lesão aparente, levantou sozinha.', 'Velocidade de marcha 0,62 m/s (basal 0,75). Em uso de hidroclorotiazida.', 'Risco de internação em 30 dias: 18% (era 17%). Teste de marcha agendado.'],
    consents: consents('27 jun 2035', true),
    timeline: [
      { d: '05 dez', t: '09:00', type: 'vela', title: 'Teste de marcha marcado', text: 'Fisioterapia da rede, quinta 10h' },
      { d: '04 dez', t: '16:21', type: 'call', title: 'Ligação depois da queda', text: 'Sem dor, levantou sozinha' },
      { d: '04 dez', t: '16:20', type: 'watch', title: 'Queda detectada', text: 'Na cozinha' },
      { d: '20 nov', t: '', type: 'watch', title: 'Caminhada mais lenta', text: '0,66 m/s' },
      { d: '02 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Alendronato esquecido: lembrete no WhatsApp' },
      { d: '14 jul', t: '', type: 'plan', title: 'Pronto-socorro', text: 'Tontura, liberada no mesmo dia' },
      { d: '27 jun', t: '', type: 'plan', title: 'Entrada no programa', text: 'Avaliação por enfermeira' }
    ]
  });

  /* ---------------- Conceição Rodrigues: pós-alta cardíaca indo bem ---------------- */
  add('conceicao-rodrigues', {
    lives: 'Mora com o marido, Seu Antônio', why: 'O que a Vela acompanha no pós-alta da Conceição', chip: 'Pós-alta · dia 19 de 30', famTo: 'à Cláudia',
    intake: 'Avaliação de entrada por enfermeira em 02 mar 2035', changeText: 'Perto do normal dela',
    contacts: { self: 'Ligar para Conceição', family: 'Mensagem para Cláudia' },
    summary: 'A Conceição voltou para casa há 19 dias depois de uma internação por insuficiência cardíaca. O peso está estável, o fôlego voltou ao normal dela e ontem ela caminhou até a padaria. O risco caiu de 30% para 18%.',
    signals: [
      { w: 8, src: 'Plano', when: '16 nov', title: 'Alta há 19 dias', detail: 'Insuficiência cardíaca · 6 dias internada' },
      { w: 4, src: 'Celular', when: 'ontem', title: 'Passos voltando', detail: '2.400 passos (normal dela: 2.000 a 2.800)' },
      { w: 3, src: 'Balança', when: 'hoje', title: 'Peso estável', detail: '58,4 kg há 10 dias' },
      { w: 3, src: 'Ligação da IA', when: 'ontem', title: 'Sem falta de ar', detail: 'Foi a pé até a padaria' }
    ],
    conclusion: 'Recuperação do pós-alta dentro do esperado.',
    normal: [
      M('Peso', 'kg', 1, [58.0, 59.0], 'Balança'),
      M('Fôlego ao falar', 'pausas/min', 0, [2, 4], 'Ligação da IA'),
      M('Passos por dia', 'mil', 1, [2.0, 2.8], 'Celular', [1.8, 2.0, 2.2, 2.4]),
      M('Frequência cardíaca em repouso', 'bpm', 0, [64, 72], 'Relógio')
    ],
    plan: [
      { t: '16 nov', done: true, text: 'Alta hospitalar: plano de 30 dias montado com o resumo da alta' },
      { t: '17 nov', done: true, text: 'Remédios novos conferidos com o Seu Antônio' },
      { t: '22 nov', done: true, key: true, text: 'Retorno com o cardiologista da rede: dose do diurético mantida' },
      { t: '04 dez', done: true, text: 'Ligação: caminhou até a padaria, sem falta de ar' },
      { t: 'seg', text: 'Retorno com o cardiologista da rede' },
      { t: 'dia 30', text: 'Fim do pós-alta' }
    ],
    rule: { name: 'Regra de cuidado da Avena · pós-alta', text: 'Ligar em dias alternados por 30 dias e fazer o retorno na primeira semana.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Melhorando', text: 'Os passos sobem toda semana desde a alta.', tags: ['Reabilitação cardíaca'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C em Santo Amaro. Com diurético, a água precisa ser na medida que o médico passou.', tags: ['Ligação de hidratação às 15h'] }
    ],
    sources: [
      { name: 'Ligação da IA', freq: 'Dias alternados · pós-alta', status: 'Última ontem às 10:20',
        kpis: [['Falta de ar', 'não'], ['Inchaço', 'não'], ['Humor', 'bom']],
        quote: [['IA', 'Dona Conceição, e a caminhada?'], ['Conceição', 'Fui até a padaria e voltei, sem cansar!']], note: 'Próxima ligação: amanhã, 10h' },
      { name: 'Balança', freq: 'Todo dia de manhã', status: 'Pesou hoje às 07:10',
        kpis: [['Hoje', '58,4 kg'], ['Na alta', '58,9 kg'], ['Normal dela', '58 a 59 kg']], note: 'Peso estável há 10 dias' },
      { name: 'Relógio e celular', freq: 'Contínuo', status: 'Sincronizado há 15 min',
        kpis: [['Freq. em repouso', '68 bpm'], ['Pressão de manhã', '102/64'], ['Passos ontem', '2.400']], note: 'Pressão no limite baixo de manhã' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Remédios', 'em dia'], ['Remédio novo', 'desde a alta'], ['Alta', '16 nov']], note: 'Resumo da alta recebido do hospital da rede' }
    ],
    meds: [
      { name: 'Sacubitril + valsartana', dose: '50 mg · 2x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos, cardiologista', last: '16 nov', adherence: 95, novo: true },
      { name: 'Furosemida', dose: '40 mg · 1x de manhã', why: 'Diurético (coração)', by: 'Dr. Ricardo Lemos', last: '16 nov', adherence: 97 },
      { name: 'Carvedilol', dose: '3,125 mg · 2x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos', last: '16 nov', adherence: 93 },
      { name: 'Espironolactona', dose: '25 mg · 1x ao dia', why: 'Coração', by: 'Dr. Ricardo Lemos', last: '16 nov', adherence: 96 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Remédio novo desde a internação', text: 'O sacubitril + valsartana substituiu a losartana. Ela está tomando certo.' },
      { tone: 'medium', title: 'Pressão no limite baixo', text: '102/64 de manhã. Orientada a levantar devagar. Ponto para o retorno de segunda.' }
    ],
    people: [
      { name: 'Antônio Rodrigues', role: 'Marido', info: 'Mora com ela · confere os remédios', init: 'AR' },
      { name: 'Cláudia Rodrigues', role: 'Filha · contato autorizado', info: 'Recebe o resumo semanal', init: 'CR' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologista · rede Avena', info: 'Retorno na segunda', init: 'RL' },
      HELENA
    ],
    familyNote: 'Oi, Cláudia! A sua mãe está se recuperando bem: peso estável, sem falta de ar e ontem foi a pé até a padaria. O retorno com o cardiologista é na segunda. Faltam 11 dias para terminar o acompanhamento do pós-alta.',
    doctorNote: ['Conceição Rodrigues, 85 anos · IC, HAS', 'Pós-alta de IC descompensada, D19. Peso estável em 58,4 kg, sem dispneia, FC 68.', 'Sacubitril-valsartana iniciado na internação; PA matinal 102/64.', 'Risco de internação em 30 dias: 18% (era 30% na alta).'],
    consents: consents('02 mar 2035'),
    timeline: [
      { d: '04 dez', t: '10:20', type: 'call', title: 'Ligação do pós-alta', text: 'Caminhou até a padaria' },
      { d: '28 nov', t: '10:15', type: 'call', title: 'Ligação do pós-alta', text: 'Sem falta de ar' },
      { d: '22 nov', t: '', type: 'plan', title: 'Retorno com cardiologista', text: 'Diurético mantido' },
      { d: '17 nov', t: '10:00', type: 'call', title: 'Remédios conferidos', text: 'Com o Seu Antônio' },
      { d: '16 nov', t: '', type: 'plan', title: 'Alta hospitalar', text: 'Início do pós-alta de 30 dias' },
      { d: '10 nov', t: '', type: 'plan', title: 'Internação', text: 'Insuficiência cardíaca · 6 dias' },
      { d: '09 nov', t: '', type: 'vela', title: 'Alerta da Vela', text: 'Falta de ar ao deitar: teleconsulta no mesmo dia, encaminhada ao hospital' }
    ]
  });

  /* ---------------- Geraldo Ribeiro: coração mais acelerado ---------------- */
  add('geraldo-ribeiro', {
    lives: 'Mora com a filha, Débora', why: 'O que a Vela está vendo no Geraldo', chip: 'Acompanhamento extra', famTo: 'à Débora',
    intake: 'Avaliação de entrada por enfermeira em 15 jan 2035', changeText: 'Um pouco diferente do normal dele',
    contacts: { self: 'Ligar para Geraldo', family: 'Mensagem para Débora' },
    summary: 'Há 5 dias o coração do Geraldo bate 8 vezes por minuto acima do normal dele, mesmo em repouso. Ele não sente nada e o resto da rotina está igual. Como ele tem fibrilação atrial, a Vela marcou uma ligação extra e um eletrocardiograma em casa.',
    signals: [
      { w: 6, src: 'Relógio', when: '5 últimos dias', title: 'Coração mais acelerado em repouso', detail: '78 bpm (normal dele: 66 a 72)' },
      { w: 4, src: 'Relógio', when: 'esta semana', title: 'Ritmo irregular mais vezes', detail: '3 avisos na semana (normal dele: 1)' },
      { w: 2, src: 'Farmácia', when: 'novembro', title: 'Bisoprolol esquecido', detail: '3 doses perdidas no mês' },
      { w: 2, src: 'Ligação da IA', when: 'segunda', title: 'Sem queixas', detail: 'Sem falta de ar nem tontura' }
    ],
    conclusion: 'Frequência um pouco acima do normal, sem outros sinais. Vale checar o controle da fibrilação atrial.',
    normal: [
      M('Frequência cardíaca em repouso', 'bpm', 0, [66, 72], 'Relógio', [75, 77, 78, 78]),
      M('Peso', 'kg', 1, [74.0, 75.5], 'Balança'),
      M('Sono', 'h', 1, [6.0, 7.0], 'Relógio'),
      M('Passos por dia', 'mil', 1, [2.5, 3.2], 'Celular')
    ],
    plan: [
      { t: '06:15', done: true, text: 'O relógio mostrou o 5º dia com a frequência acima do normal' },
      { t: '06:20', done: true, text: 'A Vela marcou uma ligação extra para amanhã às 10h' },
      { t: '09:22', done: true, key: true, text: 'Pediu eletrocardiograma em casa pela rede da Avena para sexta' },
      { t: 'amanhã', text: 'Ligação extra da IA às 10h' },
      { t: 'sex', text: 'Eletrocardiograma em casa; o resultado vai para o cardiologista' }
    ],
    rule: { name: 'Regra de cuidado da Avena · fibrilação atrial', text: 'Frequência em repouso acima do normal por 5 dias → eletrocardiograma em casa.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Estável', text: 'Sem mudança em força e marcha.', tags: ['Caminhada diária'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C no Tucuruvi. O calor acelera o coração.', tags: ['Lembrete de água às 15h'] }
    ],
    sources: [
      { name: 'Relógio', freq: 'Contínuo · ritmo e frequência', status: 'Sincronizado há 10 min',
        kpis: [['Freq. em repouso', '78 bpm'], ['Ritmo irregular', '3 avisos'], ['Sono', '6,4 h']], note: 'Frequência acima do normal desde sexta' },
      { name: 'Ligação da IA', freq: 'Segunda e quinta · 10h', status: 'Última segunda às 10:12',
        kpis: [['Falta de ar', 'não'], ['Tontura', 'não'], ['Duração', '6 min']],
        quote: [['IA', 'Seu Geraldo, o senhor sentiu o coração disparar esses dias?'], ['Geraldo', 'Não senti nada, não. Estou bem.']], note: 'Ligação extra: amanhã, 10h' },
      { name: 'Família', freq: 'Quando quiserem', status: 'Último relato 28 nov',
        kpis: [['Relatos no mês', '4'], ['Resumo semanal', 'Enviado domingo'], ['Quem manda', 'Débora, a filha']], note: 'A IA transforma o áudio em sinais' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Anticoagulante', 'em dia'], ['Bisoprolol', '3 doses perdidas'], ['Última consulta', '28 out']], note: 'Dados de farmácia e do plano Avena' }
    ],
    meds: [
      { name: 'Apixabana', dose: '2,5 mg · 2x ao dia', why: 'Anticoagulante', by: 'Dr. Ricardo Lemos, cardiologista', last: '28 nov', adherence: 98 },
      { name: 'Bisoprolol', dose: '5 mg · 1x de manhã', why: 'Coração (controla a frequência)', by: 'Dr. Ricardo Lemos', last: '28 nov', adherence: 78, flag: '3 doses esquecidas no mês' },
      { name: 'Furosemida', dose: '20 mg · 1x de manhã', why: 'Diurético (coração)', by: 'Dr. Ricardo Lemos', last: '28 nov', adherence: 92 },
      { name: 'Dapagliflozina', dose: '10 mg · 1x ao dia', why: 'Coração e rins', by: 'Dra. Renata Okada, nefrologista', last: '15 nov', adherence: 94 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Bisoprolol esquecido 3 vezes no mês', text: 'Pode explicar o coração mais acelerado. Lembrete reforçado no WhatsApp da Débora.' }
    ],
    people: [
      { name: 'Débora Ribeiro', role: 'Filha · contato autorizado', info: 'Mora com ele · recebe o resumo semanal', init: 'DR' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologista · rede Avena', info: 'Última consulta em 28 out', init: 'RL' },
      { name: 'Dra. Renata Okada', role: 'Nefrologista · rede Avena', info: 'Última consulta em 15 nov', init: 'RO' },
      HELENA
    ],
    familyNote: 'Oi, Débora! O coração do seu pai está um pouco mais acelerado nesta semana, mesmo descansando. Ele está bem. Marcamos um eletrocardiograma em casa para sexta. Se puder, confira se ele tomou o bisoprolol de manhã.',
    doctorNote: ['Geraldo Ribeiro, 86 anos · IC, FA, DRC', 'FC de repouso 78 bpm há 5 dias (basal 66–72), 3 alertas de ritmo irregular na semana.', 'Assintomático. Bisoprolol: 3 doses perdidas em novembro. Apixabana em dia.', 'Risco de internação em 30 dias: 14% (era 13%). ECG domiciliar na sexta.'],
    consents: consents('15 jan 2035'),
    timeline: [
      { d: '05 dez', t: '09:22', type: 'vela', title: 'Eletrocardiograma pedido', text: 'Em casa, sexta' },
      { d: '05 dez', t: '06:15', type: 'watch', title: 'Coração acelerado', text: '5º dia acima do normal' },
      { d: '02 dez', t: '10:12', type: 'call', title: 'Ligação de rotina', text: 'Sem queixas' },
      { d: '01 dez', t: '', type: 'watch', title: 'Ritmo irregular', text: 'Aviso do relógio' },
      { d: '28 out', t: '', type: 'plan', title: 'Consulta com cardiologista', text: 'Remédios mantidos' },
      { d: '05 jun', t: '', type: 'plan', title: 'Pronto-socorro', text: 'Palpitação, liberado no mesmo dia' }
    ]
  });

  /* ---------------- Irene Nascimento: pós-alta de fratura ---------------- */
  add('irene-nascimento', {
    lives: 'Mora com a filha, Patrícia', why: 'O que a Vela acompanha no pós-alta da Irene', chip: 'Pós-alta · dia 27 de 30', famTo: 'à Patrícia',
    intake: 'Avaliação de entrada por enfermeira em 18 abr 2035', changeText: 'Perto do normal dela',
    contacts: { self: 'Ligar para Irene', family: 'Mensagem para Patrícia' },
    summary: 'A Irene operou o fêmur depois de uma queda e voltou para casa há 27 dias. Faz fisioterapia 3 vezes na semana e já anda com andador pela casa. Faltam 3 dias para terminar o acompanhamento do pós-alta.',
    signals: [
      { w: 6, src: 'Plano', when: '08 nov', title: 'Alta depois de cirurgia', detail: 'Fratura de fêmur' },
      { w: 3, src: 'Família', when: 'hoje, 09:05', title: 'Fisioterapia em dia', detail: 'Patrícia: “andando com andador”' },
      { w: 2, src: 'Celular', when: 'ontem', title: 'Passos subindo', detail: '900 passos (eram 200 na alta)' },
      { w: 1, src: 'Ligação da IA', when: 'quarta', title: 'Dor controlada', detail: 'Nota 2 de 10' }
    ],
    conclusion: 'Recuperação da fratura dentro do esperado.',
    normal: [
      { label: 'Passos por dia', unit: 'mil', fmt: 1, band: [0.6, 1.2], src: 'Celular', v: [0.3, 0.3, 0.4, 0.4, 0.5, 0.5, 0.6, 0.6, 0.7, 0.7, 0.8, 0.8, 0.9, 0.9] },
      M('Dor', 'de 0 a 10', 0, [0, 3], 'Ligação da IA', [3, 2, 2, 2]),
      M('Sono', 'h', 1, [6.5, 7.5], 'Relógio'),
      M('Frequência cardíaca em repouso', 'bpm', 0, [66, 74], 'Relógio')
    ],
    plan: [
      { t: '08 nov', done: true, text: 'Alta depois da cirurgia do fêmur: plano de 30 dias montado' },
      { t: '10 nov', done: true, text: 'Home care: a enfermeira trocou o curativo' },
      { t: '18 nov', done: true, key: true, text: 'Fisioterapia em casa pela rede Avena, 3 vezes na semana' },
      { t: '05 dez', done: true, text: 'Patrícia contou: fisioterapia feita, andando com andador' },
      { t: 'sex', text: 'A receita do anticoagulante vence: lembrete enviado à Patrícia' },
      { t: 'dia 30', text: 'Fim do pós-alta e consulta com o ortopedista' }
    ],
    rule: { name: 'Regra de cuidado da Avena · pós-alta de fratura', text: 'Fisioterapia 3 vezes na semana e perguntar de dor e quedas em toda ligação.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Melhorando', text: 'Ganhando força na perna operada.', tags: ['Fisioterapia até fevereiro', 'Barras no banheiro'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C na Saúde. Andando menos, ela bebe menos água.', tags: ['Lembrete de água às 15h'] }
    ],
    sources: [
      { name: 'Família', freq: 'Quando quiserem, por áudio, foto ou texto', status: 'Último relato hoje às 09:05',
        kpis: [['Relatos no mês', '16'], ['Resumo semanal', 'Enviado domingo'], ['Quem manda', 'Patrícia, a filha']],
        quote: [['Patrícia', '“Fisioterapia feita, ela está andando com o andador pela casa toda.”']], note: 'A IA transforma o áudio em sinais' },
      { name: 'Ligação da IA', freq: 'Dias alternados · pós-alta', status: 'Última quarta às 10:30',
        kpis: [['Dor', '2 de 10'], ['Quedas', 'nenhuma'], ['Humor', 'animada']], note: 'Próxima ligação: amanhã, 10h' },
      { name: 'Relógio e celular', freq: 'Contínuo · detecta queda', status: 'Sincronizado há 18 min',
        kpis: [['Passos ontem', '900'], ['Na alta', '200'], ['Quedas', 'nenhuma']], note: 'Os passos sobem toda semana' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Anticoagulante', 'receita vence sexta'], ['Fisioterapia', '9 sessões'], ['Alta', '08 nov']], note: 'Resumo da alta recebido do hospital da rede' }
    ],
    meds: [
      { name: 'Rivaroxabana', dose: '10 mg · 1x ao dia, até 35 dias da cirurgia', why: 'Anticoagulante', by: 'Dr. Fábio Nunes, ortopedista', last: '08 nov', adherence: 100, flag: 'Receita vence sexta' },
      { name: 'Alendronato', dose: '70 mg · 1x por semana', why: 'Osteoporose', by: 'Dr. Fábio Nunes', last: '08 nov', adherence: 90, novo: true },
      { name: 'Cálcio + vitamina D', dose: '600 mg/400 UI · 1x ao dia', why: 'Ossos', by: 'Dr. Fábio Nunes', last: '08 nov', adherence: 92 },
      { name: 'Losartana', dose: '50 mg · 1x ao dia', why: 'Pressão', by: 'Dra. Helena Prado, médica de família', last: '20 nov', adherence: 95 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Receita do anticoagulante vence sexta', text: 'A Patrícia já foi avisada. O remédio vai só até o 35º dia depois da cirurgia.' }
    ],
    people: [
      { name: 'Patrícia Nascimento', role: 'Filha · contato autorizado', info: 'Mora com ela · recebe o resumo semanal', init: 'PN' },
      { name: 'Dr. Fábio Nunes', role: 'Ortopedista · rede Avena', info: 'Consulta no dia 8', init: 'FN' },
      { name: 'Carlos Mota', role: 'Fisioterapeuta · home care Avena', info: 'Segunda, quarta e sexta', init: 'CM' },
      HELENA
    ],
    familyNote: 'Oi, Patrícia! A sua mãe está indo muito bem: fisioterapia em dia e cada vez mais firme com o andador. Lembrete: a receita do anticoagulante vence na sexta. A consulta com o ortopedista é no dia 8.',
    doctorNote: ['Irene Nascimento, 79 anos · HAS, osteoporose', 'Pós-operatório de fratura de fêmur, D27. Deambula com andador, dor 2/10.', 'Rivaroxabana profilática até D35; alendronato iniciado na alta.', 'Risco de internação em 30 dias: 12% (era 14%).'],
    consents: consents('18 abr 2035'),
    timeline: [
      { d: '05 dez', t: '09:05', type: 'family', title: 'Patrícia mandou mensagem', text: 'Fisioterapia feita' },
      { d: '03 dez', t: '10:30', type: 'call', title: 'Ligação do pós-alta', text: 'Dor 2 de 10, sem quedas' },
      { d: '18 nov', t: '', type: 'plan', title: 'Início da fisioterapia em casa', text: '3 vezes na semana' },
      { d: '10 nov', t: '', type: 'plan', title: 'Visita de enfermagem', text: 'Troca de curativo' },
      { d: '08 nov', t: '', type: 'plan', title: 'Alta hospitalar', text: 'Início do pós-alta de 30 dias' },
      { d: '03 nov', t: '', type: 'plan', title: 'Internação', text: 'Fratura de fêmur · cirurgia' },
      { d: '03 nov', t: '', type: 'watch', title: 'Queda detectada', text: 'Sem resposta na ligação: SAMU acionado pela regra de urgência' }
    ]
  });

  /* ---------------- Benedito Carvalho: rotina ---------------- */
  add('benedito-carvalho', {
    lives: 'Mora sozinho · filho Rogério em Campinas', why: 'O que a Vela acompanha no Benedito', chip: 'Acompanhamento de rotina', famTo: 'ao Rogério',
    intake: 'Avaliação de entrada por enfermeira em 06 mai 2035', changeText: 'No normal dele',
    contacts: { self: 'Ligar para Benedito', family: 'Mensagem para Rogério' },
    summary: 'O Benedito está no normal dele: responde o bom-dia todo dia, vai à feira duas vezes por semana e usa a bombinha de manutenção certinho. A Vela só acompanha.',
    signals: [
      { w: 6, src: 'Plano', when: 'cadastro', title: 'DPOC e mora sozinho', detail: 'Por isso entrou no programa' },
      { w: 4, src: 'Relógio', when: 'esta semana', title: 'Oxigênio no normal', detail: '95% de média (normal dele: 94 a 96%)' },
      { w: 3, src: 'WhatsApp', when: 'hoje, 08:02', title: 'Bom-dia respondido', detail: '6 de 7 dias na semana' },
      { w: 3, src: 'Celular', when: 'ontem', title: 'Passos no normal', detail: '4.200 passos' }
    ],
    conclusion: 'Sem sinal de piora. Acompanhamento de rotina.',
    normal: [
      M('Oxigênio no sangue', '%', 0, [94, 96], 'Relógio'),
      M('Passos por dia', 'mil', 1, [3.8, 4.8], 'Celular'),
      M('Sono', 'h', 1, [6.0, 7.0], 'Relógio'),
      M('Acordou de madrugada', 'vezes', 0, [0, 2], 'Conta de luz', null, { premise: true })
    ],
    plan: [
      { t: '08:02', done: true, text: 'Respondeu o bom-dia: “Indo à feira”' },
      { t: 'seg', done: true, text: 'Ligação de rotina: sem queixas, bombinha de alívio 1 vez na semana' },
      { t: 'qua', text: 'Próxima ligação de rotina' },
      { t: 'mar', text: 'Lembrete da vacina da gripe' }
    ],
    rule: { name: 'Regra de cuidado da Avena · DPOC', text: 'Bombinha de alívio 3 vezes acima do normal ou oxigênio abaixo de 92% → teleconsulta no mesmo dia.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Estável', text: 'Força e marcha sem mudança em 6 meses.', tags: ['Caminhada diária'] },
      { title: 'Contexto da região', tone: 'medium', value: 'Ar seco esta semana', text: 'Umidade baixa na Zona Oeste até sexta.', tags: ['Lembrete de água'] }
    ],
    sources: [
      { name: 'Bom-dia no WhatsApp', freq: 'Todo dia · 7h', status: 'Respondeu hoje às 08:02',
        kpis: [['Respostas na semana', '6 de 7'], ['Horário médio', '7:50'], ['Normal dele', '7:40']],
        quote: [['Vela', 'Bom dia, seu Benedito! Como o senhor acordou?'], ['Benedito', 'Bom dia! Indo à feira.']], note: 'Nada fora do normal dele' },
      { name: 'Ligação da IA', freq: 'Segunda e quarta · 11h', status: 'Última segunda às 11:05',
        kpis: [['Duração', '6 min'], ['Bombinha de alívio', '1 vez na semana'], ['Humor', 'bom']], note: 'Próxima ligação: quarta, 11h' },
      { name: 'Relógio e celular', freq: 'Contínuo', status: 'Sincronizado há 30 min',
        kpis: [['Oxigênio', '95%'], ['Passos ontem', '4.200'], ['Sono', '6,6 h']], note: 'Tudo dentro do normal dele' },
      { name: 'Casa (conta de luz)', premise: true, freq: 'Contínuo · só para quem mora sozinho', status: 'Atualizado às 09:00',
        kpis: [['Acordou', '06:20'], ['Banho', 'todo dia'], ['Madrugada', '1 vez']], note: 'A rotina da casa não mudou' }
    ],
    meds: [
      { name: 'Tiotrópio', dose: '2,5 mcg · 2 jatos 1x ao dia', why: 'Manutenção da DPOC', by: 'Dr. Paulo Viana, pneumologista', last: '20 nov', adherence: 94 },
      { name: 'Salbutamol', dose: '100 mcg · quando faltar ar', why: 'Alívio da falta de ar', by: 'Dr. Paulo Viana', last: '02 set', adherence: null },
      { name: 'Vitamina D', dose: '7.000 UI · 1x por semana', why: 'Ossos', by: 'Dra. Helena Prado, médica de família', last: '01 nov', adherence: 80 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Vitamina D esquecida às vezes', text: 'Falta 1 dose por mês. Lembrete no bom-dia de domingo.' }
    ],
    people: [
      { name: 'Rogério Carvalho', role: 'Filho · contato autorizado', info: 'Mora em Campinas · recebe o resumo semanal', init: 'RC' },
      { name: 'Dona Neide', role: 'Vizinha', info: 'Tem a chave da casa', init: 'DN' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pneumologista · rede Avena', info: 'Última consulta em 15 set', init: 'PV' }
    ],
    familyNote: 'Oi, Rogério! Semana tranquila para o seu pai: respondeu o bom-dia quase todo dia, foi à feira duas vezes e os remédios estão em dia.',
    doctorNote: ['Benedito Carvalho, 80 anos · DPOC', 'Estável. SpO2 média 95%, salbutamol 1x na semana.', 'Adesão ao tiotrópio 94%.', 'Risco de internação em 30 dias: 16% (era 15%).'],
    consents: consents('06 mai 2035', true),
    timeline: [
      { d: '05 dez', t: '08:02', type: 'vela', title: 'Bom-dia respondido', text: '“Indo à feira”' },
      { d: '02 dez', t: '11:05', type: 'call', title: 'Ligação de rotina', text: 'Sem queixas' },
      { d: '20 nov', t: '', type: 'pharmacy', title: 'Retirada do tiotrópio', text: 'No dia certo' },
      { d: '01 out', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Não respondeu o bom-dia: a IA ligou, o celular estava sem bateria' },
      { d: '15 set', t: '', type: 'plan', title: 'Consulta com pneumologista', text: 'Rotina, sem mudança' },
      { d: '06 mai', t: '', type: 'plan', title: 'Entrada no programa', text: 'Avaliação por enfermeira' }
    ]
  });

  /* ---------------- Joaquim Teixeira: a família pediu uma pausa ---------------- */
  add('joaquim-teixeira', {
    lives: 'Mora com a esposa, Dona Alzira', why: 'O que a Vela está vendo no Joaquim', chip: 'Com a equipe da Avena', famTo: 'à Luciana',
    intake: 'Avaliação de entrada por enfermeira em 30 mar 2035', changeText: 'No normal dele',
    contacts: { self: 'Ligar para Joaquim', family: 'Mensagem para Luciana' },
    summary: 'O Joaquim está estável. A filha pediu para pausar as ligações por uma semana porque ele anda incomodado com o telefone. Pedido da família não está nas regras de cuidado, então o caso foi para a equipe da Avena. Enquanto isso, a Vela segue olhando o relógio e a farmácia.',
    signals: [
      { w: 5, src: 'Família', when: 'terça', title: 'Pedido para pausar as ligações', detail: 'Luciana: “ele está irritado com o telefone”' },
      { w: 4, src: 'Plano', when: '22 set', title: 'Pronto-socorro em setembro', detail: 'Bronquite, liberado no mesmo dia' },
      { w: 3, src: 'Relógio', when: 'esta semana', title: 'Oxigênio no normal', detail: '94% de média' },
      { w: 2, src: 'WhatsApp', when: 'esta semana', title: 'Respondeu menos o bom-dia', detail: '4 de 7 dias (normal dele: 6)' }
    ],
    conclusion: 'Sem sinal de piora. A pausa nas ligações diminui o que a Vela consegue ver.',
    normal: [
      M('Oxigênio no sangue', '%', 0, [93, 96], 'Relógio'),
      M('Pressão (máxima)', 'mmHg', 0, [120, 138], 'Relógio'),
      M('Passos por dia', 'mil', 1, [2.0, 2.8], 'Celular'),
      M('Sono', 'h', 1, [6.0, 7.5], 'Relógio')
    ],
    plan: [
      { t: 'seg', done: true, text: 'Ligação de rotina: sem mudanças' },
      { t: 'ter', done: true, text: 'Luciana, a filha, pediu para pausar as ligações por uma semana' },
      { t: 'ter', done: true, key: true, text: 'Pedido fora das regras de cuidado: o caso foi para a equipe da Avena' },
      { t: 'hoje', text: 'A equipe da Avena conversa com a família' },
      { t: '', text: 'Relógio e farmácia seguem sendo acompanhados' }
    ],
    rule: { name: 'Por que foi para a equipe da Avena', text: 'Pausar as ligações não está nas regras de cuidado.' },
    outlook: [
      { title: 'Fragilidade nos próximos 6 a 12 meses', tone: 'medium', value: 'Estável', text: 'Sem mudança em força e marcha.', tags: ['Caminhada com a esposa'] },
      { title: 'Contexto da região', tone: 'high', value: 'Onda de calor amanhã', text: '34 °C na Vila Matilde. Sem as ligações, o lembrete de água vai pela família.', tags: ['Mensagem para a Luciana às 14h'] }
    ],
    sources: [
      { name: 'Família', freq: 'Quando quiserem', status: 'Último relato terça às 18:40',
        kpis: [['Relatos no mês', '5'], ['Resumo semanal', 'Enviado domingo'], ['Quem manda', 'Luciana, a filha']],
        quote: [['Luciana', '“Ele está irritado com o telefone. Dá para pausar as ligações por uma semana?”']], tags: ['pausa nas ligações'], note: 'A IA transforma o áudio em sinais' },
      { name: 'Ligação da IA', freq: 'Pausada a pedido da família', status: 'Última segunda às 10:00',
        kpis: [['Duração', '3 min'], ['Queixas', 'nenhuma'], ['Humor', 'impaciente']], note: 'Pausada até a equipe da Avena falar com a família' },
      { name: 'Relógio e celular', freq: 'Contínuo', status: 'Sincronizado há 25 min',
        kpis: [['Oxigênio', '94%'], ['Pressão', '132/80'], ['Passos ontem', '2.300']], note: 'Tudo dentro do normal dele' },
      { name: 'Farmácia e plano', freq: 'Retiradas e uso do plano', status: 'Atualizado hoje',
        kpis: [['Remédios', 'em dia'], ['Última retirada', '10 nov'], ['Último pronto-socorro', '22 set']], note: 'Dados de farmácia e do plano Avena' }
    ],
    meds: [
      { name: 'Budesonida + formoterol', dose: '200/6 mcg · 2 jatos 2x ao dia', why: 'Manutenção da DPOC', by: 'Dr. Paulo Viana, pneumologista', last: '10 nov', adherence: 90 },
      { name: 'Anlodipino', dose: '5 mg · 1x ao dia', why: 'Pressão', by: 'Dra. Helena Prado, médica de família', last: '10 nov', adherence: 92 },
      { name: 'AAS', dose: '100 mg · 1x ao dia', why: 'Prevenção', by: 'Dra. Helena Prado', last: '10 nov', adherence: 95 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Sem ligações, menos sinais', text: 'A IA não ouve a fala dele esta semana. Relógio e farmácia continuam.' }
    ],
    people: [
      { name: 'Alzira Teixeira', role: 'Esposa', info: 'Mora com ele', init: 'AT' },
      { name: 'Luciana Teixeira', role: 'Filha · contato autorizado', info: 'Recebe o resumo semanal', init: 'LT' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pneumologista · rede Avena', info: 'Última consulta em 30 set', init: 'PV' }
    ],
    familyNote: 'Oi, Luciana! Recebemos o seu pedido para pausar as ligações por uma semana. O seu pai segue estável. A equipe da Avena vai falar com você hoje para combinar como continuar.',
    doctorNote: ['Joaquim Teixeira, 87 anos · DPOC, HAS', 'Estável. SpO2 94%, PA 132/80.', 'Família pediu pausa nas ligações por 7 dias.', 'Risco de internação em 30 dias: 14%.'],
    consents: consents('30 mar 2035'),
    timeline: [
      { d: '03 dez', t: '18:40', type: 'family', title: 'Luciana pediu uma pausa', text: 'Nas ligações, por uma semana' },
      { d: '03 dez', t: '18:45', type: 'vela', title: 'Caso para a equipe da Avena', text: 'Pedido fora das regras de cuidado' },
      { d: '02 dez', t: '10:00', type: 'call', title: 'Ligação de rotina', text: 'Sem mudanças' },
      { d: '10 nov', t: '', type: 'pharmacy', title: 'Retirada dos remédios', text: 'No dia certo' },
      { d: '30 set', t: '', type: 'plan', title: 'Consulta com pneumologista', text: 'Depois do pronto-socorro' },
      { d: '22 set', t: '', type: 'plan', title: 'Pronto-socorro', text: 'Bronquite, liberado no mesmo dia' },
      { d: '01 ago', t: '', type: 'vela', title: 'Intervenção da Vela', text: 'Calor: lembrete de água' }
    ]
  });
})();
