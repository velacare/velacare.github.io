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
    var c = [['AI calls', day], ['WhatsApp', day], ['Smartwatch and phone', day]];
    if (energy) c.push(['Power usage', day]);
    return c.concat([['Sharing with family', day]]);
  }
  var HELENA = { name: 'Dr. Helena Prado', role: 'Family doctor · Avena network', info: 'Gets the clinical summary', init: 'HP' };
  var add = function (id, d) { window.VelaPatient.add(id, d); };

  /* ---------------- Conceição Rodrigues: pós-alta cardíaca indo bem ---------------- */
  add('conceicao-rodrigues', {
    lives: 'Lives with her husband, Antônio', why: 'What Vela is tracking after Conceição’s discharge', chip: 'Post-discharge · day 19 of 30', famTo: 'to Cláudia',
    intake: 'Intake assessment by a nurse on Mar 2, 2035', changeText: 'Close to her usual',
    contacts: { self: 'Call Conceição', family: 'Message Cláudia' },
    summary: 'Conceição came home 19 days ago after a hospitalization for heart failure. Her weight is stable, her breathing is back to her usual, and yesterday she walked to the bakery. Her risk dropped from 30% to 18%.',
    signals: [
      { w: 8, src: 'Health plan', when: 'Nov 16', title: 'Discharged 19 days ago', detail: 'Heart failure · 6 days in the hospital' },
      { w: 4, src: 'Phone', when: 'yesterday', title: 'Steps coming back', detail: '2,400 steps (her usual: 2,000 to 2,800)' },
      { w: 3, src: 'Smart scale', when: 'today', title: 'Stable weight', detail: '58.4 kg for 10 days' },
      { w: 3, src: 'AI call', when: 'yesterday', title: 'No shortness of breath', detail: 'Walked to the bakery' }
    ],
    conclusion: 'Post-discharge recovery is on track.',
    normal: [
      M('Weight', 'kg', 1, [58.0, 59.0], 'Smart scale'),
      M('Breath while talking', 'pauses/min', 0, [2, 4], 'AI call'),
      M('Steps per day', 'k', 1, [2.0, 2.8], 'Phone', [1.8, 2.0, 2.2, 2.4]),
      M('Resting heart rate', 'bpm', 0, [64, 72], 'Smartwatch')
    ],
    plan: [
      { t: 'Nov 16', done: true, text: 'Hospital discharge: 30-day plan built from the discharge summary' },
      { t: 'Nov 17', done: true, text: 'New medications reviewed with Antônio' },
      { t: 'Nov 22', done: true, key: true, text: 'Follow-up with the network cardiologist: diuretic dose unchanged' },
      { t: 'Dec 4', done: true, text: 'Call: walked to the bakery, no shortness of breath' },
      { t: 'Mon', text: 'Next follow-up with the network cardiologist' },
      { t: 'day 30', text: 'End of the post-discharge period' }
    ],
    rule: { name: 'Avena care rule · post-discharge', text: 'Calls every other day for 30 days, plus a follow-up visit in the first week.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Improving', text: 'Her steps have gone up every week since discharge.', tags: ['Cardiac rehab'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Santo Amaro. She’s on a diuretic, so she needs to drink exactly the amount her doctor recommended.', tags: ['Hydration call at 15:00'] }
    ],
    sources: [
      { name: 'AI call', freq: 'Every other day · post-discharge', status: 'Last one yesterday at 10:20',
        kpis: [['Shortness of breath', 'no'], ['Swelling', 'no'], ['Mood', 'good']],
        quote: [['AI', 'Mrs. Conceição, how did the walk go?'], ['Conceição', 'I walked to the bakery and back, and I wasn’t even tired!']], note: 'Next call: tomorrow, 10:00' },
      { name: 'Smart scale', freq: 'Every morning', status: 'Weighed today at 07:10',
        kpis: [['Today', '58.4 kg'], ['At discharge', '58.9 kg'], ['Her usual', '58 to 59 kg']], note: 'Weight stable for 10 days' },
      { name: 'Smartwatch and phone', freq: 'Continuous', status: 'Synced 15 min ago',
        kpis: [['Resting HR', '68 bpm'], ['Morning BP', '102/64'], ['Steps yesterday', '2,400']], note: 'Blood pressure on the low side in the morning' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Medications', 'on track'], ['New medication', 'since discharge'], ['Discharge', 'Nov 16']], note: 'Discharge summary received from the network hospital' }
    ],
    meds: [
      { name: 'Sacubitril-valsartan', dose: '50 mg · twice a day', why: 'Heart', by: 'Dr. Ricardo Lemos, cardiologist', last: 'Nov 16', adherence: 95, novo: true },
      { name: 'Furosemide', dose: '40 mg · once every morning', why: 'Diuretic (heart)', by: 'Dr. Ricardo Lemos', last: 'Nov 16', adherence: 97 },
      { name: 'Carvedilol', dose: '3.125 mg · twice a day', why: 'Heart', by: 'Dr. Ricardo Lemos', last: 'Nov 16', adherence: 93 },
      { name: 'Spironolactone', dose: '25 mg · once a day', why: 'Heart', by: 'Dr. Ricardo Lemos', last: 'Nov 16', adherence: 96 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'New medication since the hospital stay', text: 'Sacubitril-valsartan replaced losartan. She’s taking it correctly.' },
      { tone: 'medium', title: 'Blood pressure on the low side', text: '102/64 in the morning. She was told to get up slowly. Worth raising at Monday’s follow-up.' }
    ],
    people: [
      { name: 'Antônio Rodrigues', role: 'Husband', info: 'Lives with her · checks her medications', init: 'AR' },
      { name: 'Cláudia Rodrigues', role: 'Daughter · authorized contact', info: 'Gets the weekly summary', init: 'CR' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologist · Avena network', info: 'Follow-up on Monday', init: 'RL' },
      HELENA
    ],
    familyNote: 'Hi Cláudia! Your mom is recovering well: her weight is stable, she isn’t short of breath, and yesterday she walked to the bakery. Her follow-up with the cardiologist is on Monday. Only 11 days left in her post-discharge follow-up.',
    doctorNote: ['Conceição Rodrigues, 85 · HF, HTN', 'Post-discharge day 19 after acute decompensated HF. Weight stable at 58.4 kg, no dyspnea, HR 68.', 'Sacubitril-valsartan started inpatient; morning BP 102/64.', '30-day hospitalization risk: 18% (30% at discharge).'],
    consents: consents('Mar 2, 2035'),
    timeline: [
      { d: 'Dec 4', t: '10:20', type: 'call', title: 'Post-discharge call', text: 'Walked to the bakery' },
      { d: 'Nov 28', t: '10:15', type: 'call', title: 'Post-discharge call', text: 'No shortness of breath' },
      { d: 'Nov 22', t: '', type: 'plan', title: 'Cardiology follow-up', text: 'Diuretic unchanged' },
      { d: 'Nov 17', t: '10:00', type: 'call', title: 'Medications reviewed', text: 'With Antônio' },
      { d: 'Nov 16', t: '', type: 'plan', title: 'Hospital discharge', text: '30-day post-discharge period begins' },
      { d: 'Nov 10', t: '', type: 'plan', title: 'Hospitalization', text: 'Heart failure · 6 days' },
      { d: 'Nov 9', t: '', type: 'vela', title: 'Vela alert', text: 'Short of breath lying down: same-day video visit, referred to the hospital' }
    ]
  });

  /* ---------------- Geraldo Ribeiro: coração mais acelerado ---------------- */
  add('geraldo-ribeiro', {
    lives: 'Lives with his daughter, Débora', why: 'What Vela is seeing with Geraldo', chip: 'Extra monitoring', famTo: 'to Débora',
    intake: 'Intake assessment by a nurse on Jan 15, 2035', changeText: 'A little different from his usual',
    contacts: { self: 'Call Geraldo', family: 'Message Débora' },
    summary: 'For 5 days, Geraldo’s resting heart rate has run 8 beats per minute above his usual. He feels fine, and nothing else in his routine has changed. Because he has atrial fibrillation, Vela scheduled an extra call and an at-home ECG.',
    signals: [
      { w: 6, src: 'Smartwatch', when: 'last 5 days', title: 'Faster resting heart rate', detail: '78 bpm (his usual: 66 to 72)' },
      { w: 4, src: 'Smartwatch', when: 'this week', title: 'More irregular rhythm alerts', detail: '3 alerts this week (his usual: 1)' },
      { w: 2, src: 'Pharmacy', when: 'November', title: 'Missed bisoprolol', detail: '3 doses missed this month' },
      { w: 2, src: 'AI call', when: 'Monday', title: 'No complaints', detail: 'No shortness of breath or dizziness' }
    ],
    conclusion: 'Heart rate a little above his usual, with no other signals. Worth checking how well his atrial fibrillation is controlled.',
    normal: [
      M('Resting heart rate', 'bpm', 0, [66, 72], 'Smartwatch', [75, 77, 78, 78]),
      M('Weight', 'kg', 1, [74.0, 75.5], 'Smart scale'),
      M('Sleep', 'h', 1, [6.0, 7.0], 'Smartwatch'),
      M('Steps per day', 'k', 1, [2.5, 3.2], 'Phone')
    ],
    plan: [
      { t: '06:15', done: true, text: 'The smartwatch showed a 5th straight day of heart rate above his usual' },
      { t: '06:20', done: true, text: 'Vela scheduled an extra call for tomorrow at 10:00' },
      { t: '09:22', done: true, key: true, text: 'Ordered an at-home ECG through the Avena network for Friday' },
      { t: 'tomorrow', text: 'Extra AI call at 10:00' },
      { t: 'Fri', text: 'At-home ECG; results go to the cardiologist' }
    ],
    rule: { name: 'Avena care rule · atrial fibrillation', text: 'Resting heart rate above usual for 5 days → at-home ECG.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Stable', text: 'No change in strength or gait.', tags: ['Daily walk'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Tucuruvi. Heat raises the heart rate.', tags: ['Water reminder at 15:00'] }
    ],
    sources: [
      { name: 'Smartwatch', freq: 'Continuous · rhythm and rate', status: 'Synced 10 min ago',
        kpis: [['Resting HR', '78 bpm'], ['Irregular rhythm', '3 alerts'], ['Sleep', '6.4 h']], note: 'Heart rate above his usual since Friday' },
      { name: 'AI call', freq: 'Mon and Thu · 10:00', status: 'Last one Monday at 10:12',
        kpis: [['Shortness of breath', 'no'], ['Dizziness', 'no'], ['Duration', '6 min']],
        quote: [['AI', 'Mr. Geraldo, have you felt your heart racing these past few days?'], ['Geraldo', 'No, I haven’t felt a thing. I’m fine.']], note: 'Extra call: tomorrow, 10:00' },
      { name: 'Family', freq: 'Anytime', status: 'Last update Nov 28',
        kpis: [['Updates this month', '4'], ['Weekly summary', 'Sent Sunday'], ['Sent by', 'Débora, his daughter']], note: 'AI turns voice messages into signals' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Anticoagulant', 'on track'], ['Bisoprolol', '3 doses missed'], ['Last visit', 'Oct 28']], note: 'Pharmacy and Avena plan data' }
    ],
    meds: [
      { name: 'Apixaban', dose: '2.5 mg · twice a day', why: 'Anticoagulant', by: 'Dr. Ricardo Lemos, cardiologist', last: 'Nov 28', adherence: 98 },
      { name: 'Bisoprolol', dose: '5 mg · once every morning', why: 'Heart rate control', by: 'Dr. Ricardo Lemos', last: 'Nov 28', adherence: 78, flag: '3 doses missed this month' },
      { name: 'Furosemide', dose: '20 mg · once every morning', why: 'Diuretic (heart)', by: 'Dr. Ricardo Lemos', last: 'Nov 28', adherence: 92 },
      { name: 'Dapagliflozin', dose: '10 mg · once a day', why: 'Heart and kidneys', by: 'Dr. Renata Okada, nephrologist', last: 'Nov 15', adherence: 94 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Bisoprolol: 3 missed doses this month', text: 'This may explain the faster heart rate. Extra WhatsApp reminder sent to Débora.' }
    ],
    people: [
      { name: 'Débora Ribeiro', role: 'Daughter · authorized contact', info: 'Lives with him · gets the weekly summary', init: 'DR' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologist · Avena network', info: 'Last visit on Oct 28', init: 'RL' },
      { name: 'Dr. Renata Okada', role: 'Nephrologist · Avena network', info: 'Last visit on Nov 15', init: 'RO' },
      HELENA
    ],
    familyNote: 'Hi Débora! Your dad’s heart has been beating a bit faster this week, even when he’s resting. He feels fine. We’ve booked an at-home ECG for Friday. If you can, please make sure he takes his bisoprolol in the morning.',
    doctorNote: ['Geraldo Ribeiro, 86 · HF, AF, CKD', 'Resting HR 78 bpm x 5 days (baseline 66–72); 3 irregular rhythm alerts this week.', 'Asymptomatic. Bisoprolol: 3 missed doses in November. Apixaban adherent.', '30-day hospitalization risk: 14% (was 13%). Home ECG Friday.'],
    consents: consents('Jan 15, 2035'),
    timeline: [
      { d: 'Dec 5', t: '09:22', type: 'vela', title: 'ECG ordered', text: 'At home, Friday' },
      { d: 'Dec 5', t: '06:15', type: 'watch', title: 'Faster heart rate', text: '5th day above his usual' },
      { d: 'Dec 2', t: '10:12', type: 'call', title: 'Routine call', text: 'No complaints' },
      { d: 'Dec 1', t: '', type: 'watch', title: 'Irregular rhythm', text: 'Smartwatch alert' },
      { d: 'Oct 28', t: '', type: 'plan', title: 'Cardiology visit', text: 'Medications unchanged' },
      { d: 'Jun 5', t: '', type: 'plan', title: 'ER visit', text: 'Palpitations, sent home the same day' }
    ]
  });

  /* ---------------- Irene Nascimento: pós-alta de fratura ---------------- */
  add('irene-nascimento', {
    lives: 'Lives with her daughter, Patrícia', why: 'What Vela is tracking after Irene’s discharge', chip: 'Post-discharge · day 27 of 30', famTo: 'to Patrícia',
    intake: 'Intake assessment by a nurse on Apr 18, 2035', changeText: 'Close to her usual',
    contacts: { self: 'Call Irene', family: 'Message Patrícia' },
    summary: 'Irene had surgery for a hip fracture after a fall and came home 27 days ago. She does physical therapy 3 times a week and already gets around the house with a walker. Her post-discharge follow-up ends in 3 days.',
    signals: [
      { w: 6, src: 'Health plan', when: 'Nov 8', title: 'Discharged after surgery', detail: 'Hip fracture' },
      { w: 3, src: 'Family', when: 'today, 09:05', title: 'Physical therapy on track', detail: 'Patrícia: “she’s walking with the walker”' },
      { w: 2, src: 'Phone', when: 'yesterday', title: 'Steps going up', detail: '900 steps (200 at discharge)' },
      { w: 1, src: 'AI call', when: 'Wednesday', title: 'Pain under control', detail: '2 out of 10' }
    ],
    conclusion: 'Fracture recovery is on track.',
    normal: [
      { label: 'Steps per day', unit: 'k', fmt: 1, band: [0.6, 1.2], src: 'Phone', v: [0.3, 0.3, 0.4, 0.4, 0.5, 0.5, 0.6, 0.6, 0.7, 0.7, 0.8, 0.8, 0.9, 0.9] },
      M('Pain', '0 to 10', 0, [0, 3], 'AI call', [3, 2, 2, 2]),
      M('Sleep', 'h', 1, [6.5, 7.5], 'Smartwatch'),
      M('Resting heart rate', 'bpm', 0, [66, 74], 'Smartwatch')
    ],
    plan: [
      { t: 'Nov 8', done: true, text: 'Discharged after hip surgery: 30-day plan built' },
      { t: 'Nov 10', done: true, text: 'Home care: the nurse changed the dressing' },
      { t: 'Nov 18', done: true, key: true, text: 'Started at-home physical therapy through the Avena network, 3 times a week' },
      { t: 'Dec 5', done: true, text: 'Patrícia reported: physical therapy done, walking with the walker' },
      { t: 'Fri', text: 'Anticoagulant prescription expires: reminder sent to Patrícia' },
      { t: 'day 30', text: 'End of the post-discharge period; orthopedist visit' }
    ],
    rule: { name: 'Avena care rule · post-discharge after fracture', text: 'Physical therapy 3 times a week, and ask about pain and falls on every call.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Improving', text: 'Regaining strength in the operated leg.', tags: ['Physical therapy through February', 'Bathroom grab bars'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Saúde. Since she’s moving less, she drinks less water.', tags: ['Water reminder at 15:00'] }
    ],
    sources: [
      { name: 'Family', freq: 'Anytime, by voice message, photo, or text', status: 'Last update today at 09:05',
        kpis: [['Updates this month', '16'], ['Weekly summary', 'Sent Sunday'], ['Sent by', 'Patrícia, her daughter']],
        quote: [['Patrícia', '“Physical therapy’s done. She’s walking all over the house with her walker.”']], note: 'AI turns voice messages into signals' },
      { name: 'AI call', freq: 'Every other day · post-discharge', status: 'Last one Wednesday at 10:30',
        kpis: [['Pain', '2 of 10'], ['Falls', 'none'], ['Mood', 'upbeat']], note: 'Next call: tomorrow, 10:00' },
      { name: 'Smartwatch and phone', freq: 'Continuous · fall detection', status: 'Synced 18 min ago',
        kpis: [['Steps yesterday', '900'], ['At discharge', '200'], ['Falls', 'none']], note: 'Her steps go up every week' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Anticoagulant', 'prescription expires Friday'], ['Physical therapy', '9 sessions'], ['Discharge', 'Nov 8']], note: 'Discharge summary received from the network hospital' }
    ],
    meds: [
      { name: 'Rivaroxaban', dose: '10 mg · once a day through day 35 after surgery', why: 'Anticoagulant', by: 'Dr. Fábio Nunes, orthopedist', last: 'Nov 8', adherence: 100, flag: 'Prescription expires Friday' },
      { name: 'Alendronate', dose: '70 mg · once a week', why: 'Osteoporosis', by: 'Dr. Fábio Nunes', last: 'Nov 8', adherence: 90, novo: true },
      { name: 'Calcium + vitamin D', dose: '600 mg/400 IU · once a day', why: 'Bones', by: 'Dr. Fábio Nunes', last: 'Nov 8', adherence: 92 },
      { name: 'Losartan', dose: '50 mg · once a day', why: 'Blood pressure', by: 'Dr. Helena Prado, family doctor', last: 'Nov 20', adherence: 95 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Anticoagulant prescription expires Friday', text: 'Patrícia already knows. Irene only takes it through day 35 after surgery.' }
    ],
    people: [
      { name: 'Patrícia Nascimento', role: 'Daughter · authorized contact', info: 'Lives with her · gets the weekly summary', init: 'PN' },
      { name: 'Dr. Fábio Nunes', role: 'Orthopedist · Avena network', info: 'Visit on the 8th', init: 'FN' },
      { name: 'Carlos Mota', role: 'Physical therapist · Avena home care', info: 'Mon, Wed, and Fri', init: 'CM' },
      HELENA
    ],
    familyNote: 'Hi Patrícia! Your mom is doing really well: physical therapy is on track, and she’s getting steadier on the walker every day. Reminder: her blood thinner prescription runs out on Friday. Her appointment with the orthopedist is on the 8th.',
    doctorNote: ['Irene Nascimento, 79 · HTN, osteoporosis', 'S/p hip fracture repair, post-discharge day 27. Ambulating with walker, pain 2/10.', 'Prophylactic rivaroxaban through POD 35; alendronate started at discharge.', '30-day hospitalization risk: 12% (was 14%).'],
    consents: consents('Apr 18, 2035'),
    timeline: [
      { d: 'Dec 5', t: '09:05', type: 'family', title: 'Patrícia sent a message', text: 'Physical therapy done' },
      { d: 'Dec 3', t: '10:30', type: 'call', title: 'Post-discharge call', text: 'Pain 2 of 10, no falls' },
      { d: 'Nov 18', t: '', type: 'plan', title: 'At-home physical therapy started', text: '3 times a week' },
      { d: 'Nov 10', t: '', type: 'plan', title: 'Nurse visit', text: 'Dressing change' },
      { d: 'Nov 8', t: '', type: 'plan', title: 'Hospital discharge', text: '30-day post-discharge period begins' },
      { d: 'Nov 3', t: '', type: 'plan', title: 'Hospitalization', text: 'Hip fracture · surgery' },
      { d: 'Nov 3', t: '', type: 'watch', title: 'Fall detected', text: 'No answer to the call: SAMU ambulance dispatched under the emergency rule' }
    ]
  });

  /* ---------------- Benedito Carvalho: rotina ---------------- */
  add('benedito-carvalho', {
    lives: 'Lives alone · son Rogério in Campinas', why: 'What Vela is tracking for Benedito', chip: 'Routine monitoring', famTo: 'to Rogério',
    intake: 'Intake assessment by a nurse on May 6, 2035', changeText: 'Within his usual',
    contacts: { self: 'Call Benedito', family: 'Message Rogério' },
    summary: 'Benedito is his usual self: he replies to the good-morning message almost every day, goes to the street market twice a week, and uses his maintenance inhaler exactly as prescribed. Vela is just keeping an eye on things.',
    signals: [
      { w: 6, src: 'Health plan', when: 'at enrollment', title: 'COPD and lives alone', detail: 'Why he joined the program' },
      { w: 4, src: 'Smartwatch', when: 'this week', title: 'Oxygen in his usual range', detail: '95% average (his usual: 94 to 96%)' },
      { w: 3, src: 'WhatsApp', when: 'today, 08:02', title: 'Replied to good morning', detail: '6 of 7 days this week' },
      { w: 3, src: 'Phone', when: 'yesterday', title: 'Steps in his usual range', detail: '4,200 steps' }
    ],
    conclusion: 'No signs of decline. Routine monitoring.',
    normal: [
      M('Blood oxygen', '%', 0, [94, 96], 'Smartwatch'),
      M('Steps per day', 'k', 1, [3.8, 4.8], 'Phone'),
      M('Sleep', 'h', 1, [6.0, 7.0], 'Smartwatch'),
      M('Woke up at night', 'times', 0, [0, 2], 'Power usage', null, { premise: true })
    ],
    plan: [
      { t: '08:02', done: true, text: 'Replied to the good-morning message: “Off to the market”' },
      { t: 'Mon', done: true, text: 'Routine call: no complaints, rescue inhaler once this week' },
      { t: 'Wed', text: 'Next routine call' },
      { t: 'Mar', text: 'Flu shot reminder' }
    ],
    rule: { name: 'Avena care rule · COPD', text: 'Rescue inhaler use 3x his usual + oxygen below 92% → same-day video visit.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Stable', text: 'No change in strength or gait in 6 months.', tags: ['Daily walk'] },
      { title: 'Local conditions', tone: 'medium', value: 'Dry air this week', text: 'Low humidity in the West Zone through Friday.', tags: ['Water reminder'] }
    ],
    sources: [
      { name: 'WhatsApp good-morning message', freq: 'Every day · 07:00', status: 'Replied today at 08:02',
        kpis: [['Replies this week', '6 of 7'], ['Average reply time', '7:50'], ['His usual', '7:40']],
        quote: [['Vela', 'Good morning, Mr. Benedito! How are you feeling today?'], ['Benedito', 'Morning! Off to the market.']], note: 'Nothing outside his usual' },
      { name: 'AI call', freq: 'Mon and Wed · 11:00', status: 'Last one Monday at 11:05',
        kpis: [['Duration', '6 min'], ['Rescue inhaler', 'once this week'], ['Mood', 'good']], note: 'Next call: Wednesday, 11:00' },
      { name: 'Smartwatch and phone', freq: 'Continuous', status: 'Synced 30 min ago',
        kpis: [['Oxygen', '95%'], ['Steps yesterday', '4,200'], ['Sleep', '6.6 h']], note: 'Everything within his usual' },
      { name: 'Home (power usage)', premise: true, freq: 'Continuous · only for seniors who live alone', status: 'Updated at 09:00',
        kpis: [['Woke up', '06:20'], ['Shower', 'every day'], ['Up at night', 'once']], note: 'His home routine hasn’t changed' }
    ],
    meds: [
      { name: 'Tiotropium', dose: '2.5 mcg · 2 puffs once a day', why: 'COPD maintenance', by: 'Dr. Paulo Viana, pulmonologist', last: 'Nov 20', adherence: 94 },
      { name: 'Albuterol', dose: '100 mcg · as needed for shortness of breath', why: 'Shortness of breath relief', by: 'Dr. Paulo Viana', last: 'Sep 2', adherence: null },
      { name: 'Vitamin D', dose: '7,000 IU · once a week', why: 'Bones', by: 'Dr. Helena Prado, family doctor', last: 'Nov 1', adherence: 80 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Occasionally misses vitamin D', text: 'He misses about 1 dose a month. Reminder added to Sunday’s good-morning message.' }
    ],
    people: [
      { name: 'Rogério Carvalho', role: 'Son · authorized contact', info: 'Lives in Campinas · gets the weekly summary', init: 'RC' },
      { name: 'Mrs. Neide', role: 'Neighbor', info: 'Has a key to the house', init: 'MN' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pulmonologist · Avena network', info: 'Last visit on Sep 15', init: 'PV' }
    ],
    familyNote: 'Hi Rogério! It was a quiet week for your dad: he replied to the good-morning message almost every day, went to the market twice, and took his meds on schedule.',
    doctorNote: ['Benedito Carvalho, 80 · COPD', 'Stable. Mean SpO2 95%, albuterol 1x/week.', 'Tiotropium adherence 94%.', '30-day hospitalization risk: 16% (was 15%).'],
    consents: consents('May 6, 2035', true),
    timeline: [
      { d: 'Dec 5', t: '08:02', type: 'vela', title: 'Replied to good morning', text: '“Off to the market”' },
      { d: 'Dec 2', t: '11:05', type: 'call', title: 'Routine call', text: 'No complaints' },
      { d: 'Nov 20', t: '', type: 'pharmacy', title: 'Tiotropium refill', text: 'On time' },
      { d: 'Oct 1', t: '', type: 'vela', title: 'Vela intervention', text: 'No reply to good morning: the AI called, and his phone battery had died' },
      { d: 'Sep 15', t: '', type: 'plan', title: 'Pulmonology visit', text: 'Routine, no changes' },
      { d: 'May 6', t: '', type: 'plan', title: 'Joined the program', text: 'Nurse assessment' }
    ]
  });

  /* ---------------- Joaquim Teixeira: a família pediu uma pausa ---------------- */
  add('joaquim-teixeira', {
    lives: 'Lives with his wife, Alzira', why: 'What Vela is seeing with Joaquim', chip: 'With Avena’s team', famTo: 'to Luciana',
    intake: 'Intake assessment by a nurse on Mar 30, 2035', changeText: 'Within his usual',
    contacts: { self: 'Call Joaquim', family: 'Message Luciana' },
    summary: 'Joaquim is stable. His daughter asked to pause the calls for a week because the calls have been bothering him. Family requests aren’t covered by the care rules, so the case went to Avena’s team. In the meantime, Vela keeps watching his smartwatch and pharmacy data.',
    signals: [
      { w: 5, src: 'Family', when: 'Tuesday', title: 'Request to pause the calls', detail: 'Luciana: “all the calls are getting on his nerves”' },
      { w: 4, src: 'Health plan', when: 'Sep 22', title: 'ER visit in September', detail: 'Bronchitis, sent home the same day' },
      { w: 3, src: 'Smartwatch', when: 'this week', title: 'Oxygen in his usual range', detail: '94% average' },
      { w: 2, src: 'WhatsApp', when: 'this week', title: 'Fewer good-morning replies', detail: '4 of 7 days (his usual: 6)' }
    ],
    conclusion: 'No signs of decline. Pausing the calls limits what Vela can see.',
    normal: [
      M('Blood oxygen', '%', 0, [93, 96], 'Smartwatch'),
      M('Blood pressure (systolic)', 'mmHg', 0, [120, 138], 'Smartwatch'),
      M('Steps per day', 'k', 1, [2.0, 2.8], 'Phone'),
      M('Sleep', 'h', 1, [6.0, 7.5], 'Smartwatch')
    ],
    plan: [
      { t: 'Mon', done: true, text: 'Routine call: no changes' },
      { t: 'Tue', done: true, text: 'His daughter, Luciana, asked to pause the calls for a week' },
      { t: 'Tue', done: true, key: true, text: 'Request outside the care rules: the case went to Avena’s team' },
      { t: 'today', text: 'Avena’s team talks with the family' },
      { t: '', text: 'Smartwatch and pharmacy data still being monitored' }
    ],
    rule: { name: 'Why it went to Avena’s team', text: 'Pausing calls isn’t covered by the care rules.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Stable', text: 'No change in strength or gait.', tags: ['Walks with his wife'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Vila Matilde. With the calls paused, the water reminder goes through the family.', tags: ['Message to Luciana at 14:00'] }
    ],
    sources: [
      { name: 'Family', freq: 'Anytime', status: 'Last update Tuesday at 18:40',
        kpis: [['Updates this month', '5'], ['Weekly summary', 'Sent Sunday'], ['Sent by', 'Luciana, his daughter']],
        quote: [['Luciana', '“All the calls are really getting on his nerves. Could you pause them for a week?”']], tags: ['calls paused'], note: 'AI turns voice messages into signals' },
      { name: 'AI call', freq: 'Paused at the family’s request', status: 'Last one Monday at 10:00',
        kpis: [['Duration', '3 min'], ['Complaints', 'none'], ['Mood', 'impatient']], note: 'Paused until Avena’s team talks with the family' },
      { name: 'Smartwatch and phone', freq: 'Continuous', status: 'Synced 25 min ago',
        kpis: [['Oxygen', '94%'], ['Blood pressure', '132/80'], ['Steps yesterday', '2,300']], note: 'Everything within his usual' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Medications', 'on track'], ['Last refill', 'Nov 10'], ['Last ER visit', 'Sep 22']], note: 'Pharmacy and Avena plan data' }
    ],
    meds: [
      { name: 'Budesonide-formoterol', dose: '200/6 mcg · 2 puffs twice a day', why: 'COPD maintenance', by: 'Dr. Paulo Viana, pulmonologist', last: 'Nov 10', adherence: 90 },
      { name: 'Amlodipine', dose: '5 mg · once a day', why: 'Blood pressure', by: 'Dr. Helena Prado, family doctor', last: 'Nov 10', adherence: 92 },
      { name: 'Aspirin', dose: '100 mg · once a day', why: 'Prevention', by: 'Dr. Helena Prado', last: 'Nov 10', adherence: 95 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'No calls, fewer signals', text: 'The AI can’t hear how he sounds this week. Smartwatch and pharmacy data are still coming in.' }
    ],
    people: [
      { name: 'Alzira Teixeira', role: 'Wife', info: 'Lives with him', init: 'AT' },
      { name: 'Luciana Teixeira', role: 'Daughter · authorized contact', info: 'Gets the weekly summary', init: 'LT' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pulmonologist · Avena network', info: 'Last visit on Sep 30', init: 'PV' }
    ],
    familyNote: 'Hi Luciana! We got your request to pause the calls for a week. Your dad is still stable. Avena’s team will reach out to you today to figure out next steps.',
    doctorNote: ['Joaquim Teixeira, 87 · COPD, HTN', 'Stable. SpO2 94%, BP 132/80.', 'Family requested a 7-day pause on calls.', '30-day hospitalization risk: 14%.'],
    consents: consents('Mar 30, 2035'),
    timeline: [
      { d: 'Dec 3', t: '18:40', type: 'family', title: 'Luciana asked to pause calls', text: 'For one week' },
      { d: 'Dec 3', t: '18:45', type: 'vela', title: 'Case sent to Avena’s team', text: 'Request outside the care rules' },
      { d: 'Dec 2', t: '10:00', type: 'call', title: 'Routine call', text: 'No changes' },
      { d: 'Nov 10', t: '', type: 'pharmacy', title: 'Medication refill', text: 'On time' },
      { d: 'Sep 30', t: '', type: 'plan', title: 'Pulmonology visit', text: 'After the ER visit' },
      { d: 'Sep 22', t: '', type: 'plan', title: 'ER visit', text: 'Bronchitis, sent home the same day' },
      { d: 'Aug 1', t: '', type: 'vela', title: 'Vela intervention', text: 'Heat: water reminder' }
    ]
  });
})();
