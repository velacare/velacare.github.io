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

  /* ---------------- José Almeida: começo de crise de DPOC ---------------- */
  add('jose-almeida', {
    lives: 'Lives with his wife, Cida', why: 'Why Vela flagged José', chip: 'Case opened at 09:02', famTo: 'to Cida',
    intake: 'Intake assessment by a nurse on Apr 3, 2035', changeText: 'Different from his usual',
    contacts: { self: 'Call José', family: 'Message Cida' },
    summary: 'For the past 4 days, José has been coughing more at night and using his rescue inhaler far more often. The oxygen level on his smartwatch has dropped, and he’s walking less. His wife says his phlegm has changed color.',
    signals: [
      { w: 26, src: 'Smartwatch', when: 'last 4 days', title: 'Lower oxygen', detail: 'Average saturation 91% (his usual: 94 to 96%)' },
      { w: 22, src: 'AI call', when: 'today, 09:10', title: 'Rescue inhaler 6 times a day', detail: 'His usual: 1 to 2 times' },
      { w: 18, src: 'Family', when: 'today, 08:55', title: 'Wife noticed more coughing at night', detail: 'Cida: “he’s coughing more at night and his phlegm turned yellow”' },
      { w: 12, src: 'Smartwatch', when: 'last 3 nights', title: 'Broken sleep', detail: '5.2 h a night (his usual: 6 to 7 h)' },
      { w: 8, src: 'Phone', when: 'yesterday', title: 'Walking less', detail: '1,900 steps (his usual: 3,000 to 3,800)' }
    ],
    conclusion: 'Pattern consistent with an early COPD flare.',
    normal: [
      M('Blood oxygen', '%', 0, [94, 96], 'Smartwatch', [93, 92, 91, 91]),
      M('Rescue inhaler', 'times/day', 0, [1, 2], 'AI call', [3, 4, 5, 6]),
      M('Sleep', 'h', 1, [6, 7], 'Smartwatch', [6.1, 5.6, 5.4, 5.2]),
      M('Steps per day', 'k', 1, [3.0, 3.8], 'Phone', [2.8, 2.4, 2.1, 1.9]),
      M('Breath while talking', 'pauses/min', 0, [3, 5], 'AI call', [5, 6, 7, 8])
    ],
    plan: [
      { t: '08:55', done: true, text: 'Cida sent a voice message: night cough and yellow phlegm' },
      { t: '09:02', done: true, text: 'Vela opened an alert: risk rose from 41% to 58% in 7 days' },
      { t: '09:10', done: true, text: 'AI call: no fever, short of breath only when walking. Went over his COPD action plan with him' },
      { t: '09:20', done: true, key: true, text: 'Booked a video visit today at 16:00 with an Avena network pulmonologist and sent the case summary' },
      { t: '16:00', text: 'Video visit with Dr. Paulo Viana, pulmonologist' },
      { t: '', text: 'Next: calls twice a day through Friday' }
    ],
    rule: { name: 'Avena care rule · COPD', text: 'Rescue inhaler use 3x his usual + oxygen below 92% → same-day video visit.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Stable', text: 'No change in strength or gait in 3 months. Shortness of breath is what limits his walks.', tags: ['Pulmonary rehab', 'Flu shot up to date'] },
      { title: 'Local conditions', tone: 'medium', value: 'Dry air this week', text: 'Humidity below 30% in the North Zone through Friday. Dry air makes a COPD cough worse.', tags: ['Reminder: water and saline nasal spray'] }
    ],
    sources: [
      { name: 'AI call', freq: 'Twice a day, triggered by the alert', status: 'Last one today at 09:10',
        kpis: [['Duration', '5 min'], ['Breathing pauses', '8/min'], ['Fever', 'no']],
        quote: [['AI', 'Mr. José, how many times did you use the blue inhaler yesterday?'], ['José', 'Oh, about six. It was worse at night.', 'flag'], ['AI', 'And right now, sitting down, are you short of breath?'], ['José', 'Not sitting down. Just when I walk.']],
        note: 'Next call: today at 19:00' },
      { name: 'Family', freq: 'Anytime, by voice message, photo, or text', status: 'Last update today at 08:55',
        kpis: [['Updates this month', '14'], ['Weekly summary', 'Sent Sunday'], ['Sent by', 'Cida, his wife']],
        quote: [['Cida', '“He’s coughing more at night and his phlegm turned yellow.”']], tags: ['night cough', 'phlegm'], note: 'AI turns voice messages into signals' },
      { name: 'Smartwatch and phone', freq: 'Continuous', status: 'Synced 8 min ago',
        kpis: [['Oxygen', '91%'], ['Resting HR', '84 bpm'], ['Steps yesterday', '1,900']], note: 'Oxygen dips lower at night, down to 89%' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Albuterol', 'runs out in 5 days'], ['Maintenance inhalers', 'up to date'], ['Last ER visit', 'Sep 12']], note: 'Pharmacy and Avena plan data' }
    ],
    meds: [
      { name: 'Budesonide-formoterol', dose: '200/6 mcg · 2 puffs twice a day', why: 'COPD maintenance', by: 'Dr. Paulo Viana, pulmonologist', last: 'Nov 15', adherence: 85 },
      { name: 'Tiotropium', dose: '2.5 mcg · 2 puffs once a day', why: 'COPD maintenance', by: 'Dr. Paulo Viana', last: 'Nov 15', adherence: 90 },
      { name: 'Albuterol', dose: '100 mcg · as needed for shortness of breath', why: 'Shortness of breath relief', by: 'Dr. Paulo Viana', last: 'Dec 2', adherence: null, flag: 'Using 3x his usual' },
      { name: 'Amlodipine', dose: '5 mg · once a day', why: 'Blood pressure', by: 'Dr. Helena Prado, family doctor', last: 'Nov 20', adherence: 93 }
    ],
    medAlerts: [
      { tone: 'high', title: 'Rescue inhaler 6 times a day', text: 'Higher-than-usual use is a sign of a flare. Flagged for the 16:00 video visit.' },
      { tone: 'medium', title: 'Albuterol runs out in 5 days', text: 'At the current rate. A refill has already been requested from the network pharmacy.' }
    ],
    people: [
      { name: 'Cida Almeida', role: 'Wife · authorized contact', info: 'Lives with him · sends voice messages almost daily', init: 'CA' },
      { name: 'Marcos Almeida', role: 'Son', info: 'Lives in Guarulhos · gets the weekly summary', init: 'MA' },
      HELENA,
      { name: 'Dr. Paulo Viana', role: 'Pulmonologist · Avena network', info: 'Video visit today at 16:00', init: 'PV' }
    ],
    familyNote: 'Hi Cida! José is coughing more and using his inhaler more often, just like you said. We booked a video visit with the pulmonologist for today at 16:00. If he gets short of breath even at rest, call SAMU at 192. Thanks for letting us know.',
    doctorNote: ['José Almeida, 84 · COPD, HTN', 'Last 4 days: mean SpO2 91% (baseline 95%), albuterol 6x/day (baseline 1–2), nocturnal cough with yellow sputum, sleep 5.2 h.', 'Denies fever. Maintenance inhaler adherence 85%.', '30-day hospitalization risk: 58% (was 41%). Recommend evaluation for COPD exacerbation.'],
    consents: consents('Apr 3, 2035'),
    timeline: [
      { d: 'Dec 5', t: '09:20', type: 'vela', title: 'Video visit booked', text: 'Network pulmonologist, today at 16:00' },
      { d: 'Dec 5', t: '09:02', type: 'vela', title: 'Alert opened', text: 'Risk rose from 41% to 58% in 7 days' },
      { d: 'Dec 5', t: '08:55', type: 'family', title: 'Cida sent a voice message', text: '“He’s coughing more at night”' },
      { d: 'Dec 4', t: '', type: 'watch', title: 'Oxygen below his usual', text: '91% daily average' },
      { d: 'Dec 2', t: '10:05', type: 'call', title: 'Routine call', text: 'Said he’d been using his inhaler more' },
      { d: 'Nov 15', t: '', type: 'plan', title: 'Pulmonologist visit', text: 'Maintenance meds unchanged' },
      { d: 'Oct 30', t: '', type: 'vela', title: 'Vela intervention', text: 'Dry air: reminder to drink water and use saline nasal spray' },
      { d: 'Sep 12', t: '', type: 'plan', title: 'ER visit', text: 'COPD flare, sent home the same day' },
      { d: 'Apr 3', t: '', type: 'plan', title: 'Joined the program', text: 'Nurse assessment' }
    ]
  });

  /* ---------------- Antônia Ferreira: retenção de líquido, rins ---------------- */
  add('antonia-ferreira', {
    lives: 'Lives with her daughter, Sônia', why: 'Why Vela flagged Antônia', chip: 'Case opened at 08:40', famTo: 'to Sônia',
    intake: 'Intake assessment by a nurse on Jan 20, 2035', changeText: 'A bit different from her usual',
    contacts: { self: 'Call Antônia', family: 'Message Sônia' },
    summary: 'Antônia’s weight went up 1.8 kg in 5 days, and her legs are more swollen. Last week’s blood test showed slightly worse kidney function. She isn’t short of breath at rest.',
    signals: [
      { w: 24, src: 'Smart scale', when: 'last 5 days', title: 'Weight up 1.8 kg', detail: '63.6 kg today (her usual: 61–62 kg)' },
      { w: 20, src: 'Lab', when: 'Nov 28', title: 'Creatinine up', detail: '1.9 mg/dL (was 1.6 in October)' },
      { w: 14, src: 'AI call', when: 'today, 08:50', title: 'More leg swelling', detail: 'Said her slippers feel tight' },
      { w: 10, src: 'Family', when: 'yesterday, 20:10', title: 'Urinating less', detail: 'Sônia: “she barely went to the bathroom today”' }
    ],
    conclusion: 'Fluid retention with a slight drop in kidney function. Needs an at-home assessment.',
    normal: [
      M('Weight', 'kg', 1, [61.0, 62.0], 'Smart scale', [62.4, 62.9, 63.3, 63.6]),
      M('Leg swelling', '0 to 3', 0, [0, 1], 'AI call', [1, 2, 2, 2]),
      M('Resting heart rate', 'bpm', 0, [68, 76], 'Smartwatch'),
      M('Steps per day', 'k', 1, [1.2, 1.8], 'Phone', [1.3, 1.1, 1.0, 0.9])
    ],
    plan: [
      { t: '08:40', done: true, text: 'The smart scale showed a 1.8 kg gain in 5 days' },
      { t: '08:50', done: true, text: 'AI call: legs more swollen, not short of breath at rest' },
      { t: '09:10', done: true, key: true, text: 'Requested an Avena home care nurse visit for today at 11:00, with a blood draw' },
      { t: '09:15', done: true, text: 'Sônia, her daughter, was notified and will be home' },
      { t: '11:00', text: 'Visit from nurse Juliana Reis (Avena home care)' },
      { t: '', text: 'Test results go straight to the nephrologist' }
    ],
    rule: { name: 'Avena care rule · heart failure with kidney disease', text: 'Weight +1.5 kg in 5 days + rising creatinine → nurse visit within 24 h.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Slowly getting worse', text: 'More time sitting and fewer steps over the past 2 months.', tags: ['At-home physical therapy', 'Review with the nephrologist'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: 'High of 34 °C in Tatuapé. She’s on a diuretic and her kidneys are fragile, so she needs just the right amount of fluids.', tags: ['Fluid guidance from the nurse'] }
    ],
    sources: [
      { name: 'AI call', freq: 'Mon, Wed, and Fri · 09:00', status: 'Last one today at 08:50 (extra, triggered by the alert)',
        kpis: [['Duration', '7 min'], ['Shortness of breath', 'only when walking'], ['Swelling', 'worse']],
        quote: [['AI', 'Mrs. Antônia, how are your legs today?'], ['Antônia', 'Swollen, dear. My slippers are getting tight.', 'flag']], note: 'Next call: tomorrow, 09:00' },
      { name: 'Smart scale', freq: 'Every morning', status: 'Weighed today at 07:30',
        kpis: [['Today', '63.6 kg'], ['5 days ago', '61.8 kg'], ['Her usual', '61–62 kg']], note: 'The scale sends her weight automatically over Wi-Fi' },
      { name: 'Family', freq: 'Anytime', status: 'Last update yesterday at 20:10',
        kpis: [['Updates this month', '9'], ['Weekly summary', 'Sent Sunday'], ['Sent by', 'Sônia, her daughter']],
        quote: [['Sônia', '“She barely went to the bathroom today.”']], tags: ['urinating less'], note: 'AI turns voice messages into signals' },
      { name: 'Lab and health plan', freq: 'Lab results and plan usage', status: 'Results from Nov 28',
        kpis: [['Creatinine', '1.9 mg/dL'], ['Potassium', '4.6'], ['Last visit', 'Nov 12']], note: 'Lab and Avena plan data' }
    ],
    meds: [
      { name: 'Furosemide', dose: '40 mg · once every morning', why: 'Diuretic (heart)', by: 'Dr. Renata Okada, nephrologist', last: 'Nov 25', adherence: 94 },
      { name: 'Spironolactone', dose: '25 mg · once a day', why: 'Heart', by: 'Dr. Ricardo Lemos, cardiologist', last: 'Nov 25', adherence: 90 },
      { name: 'Bisoprolol', dose: '2.5 mg · once a day', why: 'Heart', by: 'Dr. Ricardo Lemos', last: 'Nov 25', adherence: 92 },
      { name: 'Calcitriol', dose: '0.25 mcg · once a day', why: 'Kidneys and bones', by: 'Dr. Renata Okada', last: 'Nov 10', adherence: 80 }
    ],
    medAlerts: [
      { tone: 'high', title: 'Weight rising despite taking her diuretic', text: 'The dose may need adjusting. Flagged for today’s visit.' },
      { tone: 'medium', title: 'Blood test from Nov 28', text: 'Creatinine 1.9 (was 1.6 in October). Potassium normal.' }
    ],
    people: [
      { name: 'Sônia Ferreira', role: 'Daughter · authorized contact', info: 'Lives with her · gets the weekly summary', init: 'SF' },
      { name: 'Juliana Reis', role: 'Nurse · Avena home care', info: 'Visiting today at 11:00', init: 'JR' },
      { name: 'Dr. Renata Okada', role: 'Nephrologist · Avena network', info: 'Last visit on Nov 12', init: 'RO' },
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologist · Avena network', info: 'Last visit on Sep 30', init: 'RL' }
    ],
    familyNote: 'Hi Sônia! Your mom’s weight went up a bit this week, and her legs are more swollen. Nurse Juliana will stop by today at 11:00 to examine her and draw blood. No need to change any of her medications before she gets there.',
    doctorNote: ['Antônia Ferreira, 88 · HF, CKD stage 3b', 'Weight +1.8 kg in 5 days (61.8 → 63.6 kg), reported LE edema, decreased urine output per daughter.', 'Creatinine 1.9 mg/dL on 11/28 (1.6 in October). K 4.6.', '30-day hospitalization risk: 46% (was 44%). Home nurse visit with labs today at 11:00.'],
    consents: consents('Jan 20, 2035'),
    timeline: [
      { d: 'Dec 5', t: '09:10', type: 'vela', title: 'Nurse visit requested', text: 'Home care today at 11:00' },
      { d: 'Dec 5', t: '08:40', type: 'vela', title: 'Weight above her usual', text: 'Smart scale: +1.8 kg in 5 days' },
      { d: 'Dec 4', t: '20:10', type: 'family', title: 'Sônia sent a message', text: '“She barely went to the bathroom today”' },
      { d: 'Nov 28', t: '', type: 'plan', title: 'Blood test', text: 'Creatinine 1.9' },
      { d: 'Nov 12', t: '', type: 'plan', title: 'Nephrologist visit', text: 'Diuretic dose unchanged' },
      { d: 'Oct 20', t: '', type: 'vela', title: 'Vela intervention', text: 'Diuretic running low: ordered from the pharmacy' },
      { d: 'Aug 8', t: '', type: 'plan', title: 'Hospital discharge', text: 'Start of 30-day follow-up' },
      { d: 'Aug 3', t: '', type: 'plan', title: 'Hospitalization', text: 'Heart failure · 5 days' },
      { d: 'Mar 14', t: '', type: 'plan', title: 'Hospitalization', text: 'Urinary tract infection · 3 days' }
    ]
  });

  /* ---------------- Sebastião Lima: pós-alta de pneumonia ---------------- */
  add('sebastiao-lima', {
    lives: 'Lives with his wife, Rute', why: 'What Vela is tracking after Sebastião’s discharge', chip: 'Post-discharge · day 6 of 30', famTo: 'to Rute',
    intake: 'Intake assessment by a nurse on May 9, 2035', changeText: 'Improving, close to his usual',
    contacts: { self: 'Call Sebastião', family: 'Message Rute' },
    summary: 'Sebastião came home 6 days ago after 5 days in the hospital with pneumonia. He has no fever, is eating well, and finished his antibiotic. His risk is falling, but the first week after discharge still calls for close attention.',
    signals: [
      { w: 14, src: 'Health plan', when: 'Nov 30', title: 'Discharged 6 days ago', detail: 'Pneumonia · 5 days in the hospital' },
      { w: 9, src: 'Phone', when: 'yesterday', title: 'Still walking less than usual', detail: '1,800 steps (his usual: 3,000 to 4,000)' },
      { w: 6, src: 'Glucose meter', when: 'this week', title: 'Glucose coming back down', detail: 'Average 138 mg/dL (was 210 in the hospital)' },
      { w: 3, src: 'AI call', when: 'today, 08:30', title: 'No fever for 4 days', detail: '36.6 °C this morning' }
    ],
    conclusion: 'Recovery is on track for this point after discharge. Continue the 30-day plan.',
    normal: [
      { label: 'Temperature', unit: '°C', fmt: 1, band: [36.0, 36.9], src: 'AI call', v: [36.6, 36.8, 37.9, 38.4, 38.1, 37.6, 37.2, 37.0, 36.9, 36.8, 36.6, 36.7, 36.5, 36.6] },
      { label: 'Blood oxygen', unit: '%', fmt: 0, band: [94, 97], src: 'Smartwatch', v: [96, 96, 91, 90, 92, 93, 94, 95, 95, 96, 96, 96, 96, 96] },
      { label: 'Average glucose', unit: 'mg/dL', fmt: 0, band: [90, 150], src: 'Glucose meter', v: [140, 145, 190, 215, 205, 180, 170, 160, 150, 145, 140, 138, 136, 138] },
      { label: 'Steps per day', unit: 'k', fmt: 1, band: [3.0, 4.0], src: 'Phone', v: [3.6, 3.4, 0.2, 0.1, 0.1, 0.2, 0.3, 0.6, 0.9, 1.1, 1.3, 1.5, 1.6, 1.8] }
    ],
    plan: [
      { t: 'Nov 30', done: true, text: 'Hospital discharge: Vela received the discharge summary and built the 30-day plan' },
      { t: 'Dec 1', done: true, text: 'Next-day call: medications reviewed with Rute' },
      { t: 'Dec 2', done: true, text: 'The network pharmacy delivered the antibiotic and the inhaler' },
      { t: 'Dec 4', done: true, key: true, text: 'Follow-up video visit with Dr. Helena Prado: no signs of decline' },
      { t: 'Dec 5', done: true, text: 'Today’s call: no fever, eating well' },
      { t: 'day 10', text: 'Follow-up chest X-ray (Avena network)' },
      { t: 'day 30', text: 'End of the post-discharge period' }
    ],
    rule: { name: 'Avena care rule · post-discharge', text: 'Calls every other day for 30 days, plus a follow-up visit in the first week.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Recovering', text: 'He lost strength in the hospital. The goal is to get back to 3,500 steps in 3 weeks.', tags: ['At-home physical therapy, 3x a week'] },
      { title: 'Local conditions', tone: 'medium', value: 'Flu going around', text: 'Flu cases rising in the East Zone. His flu shot is up to date.', tags: ['Flu shot reminder for his wife'] }
    ],
    sources: [
      { name: 'AI call', freq: 'Every other day · post-discharge', status: 'Last one today at 08:30',
        kpis: [['Fever', 'no'], ['Appetite', 'good'], ['Inhaler', 'once']],
        quote: [['AI', 'Good morning, Mr. Sebastião. Any fever last night?'], ['Sebastião', 'No, thank God. I even had bread with my coffee.']], note: 'Next call: Saturday, 09:00' },
      { name: 'Glucose meter', freq: 'Twice a day', status: 'Checked today at 07:15',
        kpis: [['Today', '132 mg/dL'], ['Weekly average', '138'], ['Below 80', '2 times']], note: 'Two low readings overnight this week' },
      { name: 'Smartwatch and phone', freq: 'Continuous', status: 'Synced 20 min ago',
        kpis: [['Oxygen', '96%'], ['Resting HR', '74 bpm'], ['Steps yesterday', '1,800']], note: 'His steps go up a little each day' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Antibiotic', 'finished'], ['Insulin', 'up to date'], ['Discharge', 'Nov 30']], note: 'Discharge summary received from the network hospital' }
    ],
    meds: [
      { name: 'Amoxicillin-clavulanate', dose: '875 mg · twice a day for 7 days', why: 'Antibiotic (pneumonia)', by: 'Avena network hospital', last: 'Nov 30', adherence: 100 },
      { name: 'NPH insulin', dose: '12 units at bedtime', why: 'Diabetes', by: 'Dr. Helena Prado, family doctor', last: 'Nov 30', adherence: 90, novo: true },
      { name: 'Metformin', dose: '850 mg · twice a day', why: 'Diabetes', by: 'Dr. Helena Prado', last: 'Nov 18', adherence: 86 },
      { name: 'Losartan', dose: '50 mg · twice a day', why: 'Blood pressure', by: 'Dr. Helena Prado', last: 'Nov 18', adherence: 91 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Low glucose overnight', text: 'Two readings below 80 this week (74 and 78). Raised at the follow-up visit with his doctor.' },
      { tone: 'medium', title: 'New insulin since the hospital stay', text: 'Rute gives the shots. The AI checks his glucose readings every day.' }
    ],
    people: [
      { name: 'Rute Lima', role: 'Wife · authorized contact', info: 'Lives with him · gives him his insulin', init: 'RL' },
      { name: 'Paulo Lima', role: 'Son', info: 'Gets the weekly summary', init: 'PL' },
      HELENA,
      { name: 'Carlos Mota', role: 'Physical therapist · Avena home care', info: 'Mon, Wed, and Fri', init: 'CM' }
    ],
    familyNote: 'Hi Rute! Sebastião is doing well: no fever, he’s eating well, and he finished the antibiotic. The next call is on Saturday. If the fever comes back or he gets short of breath, just reply here and we’ll let the doctor know.',
    doctorNote: ['Sebastião Lima, 81 · T2D, HTN', 'Post-discharge day 6 after community-acquired pneumonia. Afebrile x4 days, SpO2 96% on room air.', 'Completed amoxicillin-clavulanate (7 days). Mean glucose 138 mg/dL; 2 mild nocturnal hypoglycemic episodes (74 and 78).', '30-day hospitalization risk: 34% (was 38%). Follow-up chest X-ray on post-discharge day 10.'],
    consents: consents('May 9, 2035'),
    timeline: [
      { d: 'Dec 5', t: '08:30', type: 'call', title: 'Post-discharge call', text: 'No fever, eating well' },
      { d: 'Dec 4', t: '15:00', type: 'plan', title: 'Follow-up video visit', text: 'No signs of decline' },
      { d: 'Dec 2', t: '', type: 'pharmacy', title: 'Pharmacy delivery', text: 'Antibiotic and inhaler' },
      { d: 'Dec 1', t: '10:00', type: 'call', title: 'Next-day call', text: 'Medications reviewed with his wife' },
      { d: 'Nov 30', t: '', type: 'plan', title: 'Hospital discharge', text: 'Start of the 30-day post-discharge period' },
      { d: 'Nov 25', t: '', type: 'plan', title: 'Hospitalization', text: 'Pneumonia · 5 days' },
      { d: 'Nov 24', t: '', type: 'vela', title: 'Vela alert', text: 'Fever and cough: same-day video visit, referred to the ER' },
      { d: 'Sep 10', t: '', type: 'vela', title: 'Vela intervention', text: 'High glucose for 3 days: appointment with a nutritionist' }
    ]
  });

  /* ---------------- Francisco Oliveira: remédio novo e tornozelos inchados ---------------- */
  add('francisco-oliveira', {
    lives: 'Lives with his son · daytime caregiver', why: 'What Vela is seeing with Francisco', chip: 'With Avena’s team', famTo: 'to Rafael',
    intake: 'Intake assessment by a nurse on Feb 11, 2035', changeText: 'Close to his usual',
    contacts: { self: 'Call Francisco', family: 'Message Rafael' },
    summary: 'Early this morning, his caregiver reported that Francisco’s ankles are swollen and he didn’t want breakfast. His weight and breathing are in his usual range, so his risk stays low. Because the report doesn’t fit any care rule, the case went to Avena’s team.',
    signals: [
      { w: 5, src: 'Family', when: 'today, 08:12', title: 'Swollen ankles', detail: 'Rosângela, his caregiver: “he didn’t want breakfast”' },
      { w: 3, src: 'Pharmacy', when: 'Nov 18', title: 'New blood pressure medication', detail: 'Amlodipine 5 mg, prescribed at another clinic' },
      { w: 2, src: 'Smart scale', when: 'today', title: 'Weight in his usual range', detail: '71.2 kg (his usual: 70.5 to 72 kg)' },
      { w: 1, src: 'AI call', when: 'Monday', title: 'Breathing as usual', detail: '3 pauses per minute while talking' }
    ],
    conclusion: 'No pattern of worsening heart failure. The swelling may be from the new medication.',
    normal: [
      M('Weight', 'kg', 1, [70.5, 72.0], 'Smart scale'),
      M('Breath while talking', 'pauses/min', 0, [2, 4], 'AI call'),
      M('Sleep', 'h', 1, [6.5, 7.5], 'Smartwatch'),
      M('Steps per day', 'k', 1, [2.2, 3.0], 'Phone')
    ],
    plan: [
      { t: '08:12', done: true, text: 'Rosângela, his caregiver, sent a message: swollen ankles and he skipped breakfast' },
      { t: '08:20', done: true, text: 'Vela checked weight, breathing, and medications: all within his usual range' },
      { t: '08:25', done: true, key: true, text: 'Report outside the care rules: the case went to Avena’s team' },
      { t: 'today', text: 'Avena’s team gets back to the caregiver' },
      { t: 'Fri', text: 'Routine AI call' }
    ],
    rule: { name: 'Why it went to Avena’s team', text: 'Swelling without weight gain isn’t covered by the care rules.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Stable', text: 'No change in gait or strength in 6 months.', tags: ['Walks with his caregiver'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Ipiranga. Heat also makes ankles swell.', tags: ['Water reminder at 15:00'] }
    ],
    sources: [
      { name: 'Family and caregiver', freq: 'Anytime, by voice message, photo, or text', status: 'Last update today at 08:12',
        kpis: [['Updates this month', '6'], ['Caregiver', 'Mon–Fri, 08:00–17:00'], ['Weekly summary', 'Sent Sunday']],
        quote: [['Rosângela', '“His ankles are swollen and he didn’t want any breakfast.”']], tags: ['swelling', 'no appetite'], note: 'AI turns voice messages into signals' },
      { name: 'AI call', freq: 'Mon and Fri · 10:00', status: 'Last one Monday at 10:04',
        kpis: [['Duration', '5 min'], ['Breathing pauses', '3/min'], ['Mood', 'good']], note: 'Next call: Friday, 10:00' },
      { name: 'Smart scale and smartwatch', freq: 'Continuous', status: 'Weighed today at 07:40',
        kpis: [['Weight', '71.2 kg'], ['Resting HR', '68 bpm'], ['Sleep', '7.1 h']], note: 'Nothing outside his usual' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['New medication', 'Amlodipine'], ['Since', 'Nov 18'], ['Diuretic', 'up to date']], note: 'The amlodipine prescription came from an out-of-network clinic' }
    ],
    meds: [
      { name: 'Furosemide', dose: '20 mg · once every morning', why: 'Diuretic (heart)', by: 'Dr. Ricardo Lemos, cardiologist', last: 'Nov 22', adherence: 95 },
      { name: 'Enalapril', dose: '10 mg · twice a day', why: 'Heart and blood pressure', by: 'Dr. Ricardo Lemos', last: 'Nov 22', adherence: 93 },
      { name: 'Tiotropium', dose: '2.5 mcg · 2 puffs once a day', why: 'COPD', by: 'Dr. Paulo Viana, pulmonologist', last: 'Nov 10', adherence: 88 },
      { name: 'Amlodipine', dose: '5 mg · once a day', why: 'Blood pressure', by: 'Out-of-network clinic', last: 'Nov 18', adherence: 100, novo: true, flag: 'Started 17 days ago' }
    ],
    medAlerts: [
      { tone: 'medium', title: 'New medication can cause ankle swelling', text: 'Amlodipine started on Nov 18. Ankle swelling is a common side effect. Worth a look from Avena’s team.' }
    ],
    people: [
      { name: 'Rafael Oliveira', role: 'Son · authorized contact', info: 'Lives with him · gets the weekly summary', init: 'RO' },
      { name: 'Rosângela Silva', role: 'Caregiver', info: 'Mon–Fri, 08:00–17:00', init: 'RS' },
      HELENA,
      { name: 'Dr. Ricardo Lemos', role: 'Cardiologist · Avena network', info: 'Last visit on Nov 22', init: 'RL' }
    ],
    familyNote: 'Hi Rafael! Your dad had a calm week: he slept well, went on walks with Rosângela, and took his medications. This morning she noticed his ankles were swollen, and Avena’s team will talk with her later today.',
    doctorNote: ['Francisco Oliveira, 83 · HF, COPD', 'Ankle edema reported by caregiver today. Weight stable (71.2 kg), no dyspnea, HR 68.', 'Amlodipine 5 mg started 11/18 by an outside prescriber.', '30-day hospitalization risk: 11% (was 12%). Case referred to Avena’s team.'],
    consents: consents('Feb 11, 2035'),
    timeline: [
      { d: 'Dec 5', t: '08:25', type: 'vela', title: 'Case sent to Avena’s team', text: 'Swelling without weight gain' },
      { d: 'Dec 5', t: '08:12', type: 'family', title: 'Caregiver sent a message', text: '“Swollen ankles, skipped breakfast”' },
      { d: 'Dec 2', t: '10:04', type: 'call', title: 'Routine call', text: 'No complaints' },
      { d: 'Nov 22', t: '', type: 'plan', title: 'Cardiologist visit', text: 'Medications unchanged' },
      { d: 'Nov 18', t: '', type: 'pharmacy', title: 'New medication', text: 'Amlodipine 5 mg' },
      { d: 'Oct 15', t: '', type: 'vela', title: 'Vela intervention', text: 'Inhaler running low: ordered from the pharmacy' },
      { d: 'Aug 20', t: '', type: 'plan', title: 'ER visit', text: 'Shortness of breath, sent home the same day' }
    ]
  });

  /* ---------------- Lourdes Pereira: queda e marcha mais lenta ---------------- */
  add('lourdes-pereira', {
    lives: 'Lives alone · niece Márcia 15 min away', why: 'Why Vela flagged Lourdes', chip: 'Fall yesterday at 16:20', famTo: 'to Márcia',
    intake: 'Intake assessment by a nurse on Jun 27, 2035', changeText: 'Close to her usual',
    contacts: { self: 'Call Lourdes', family: 'Message Márcia' },
    summary: 'Yesterday at 16:20, Lourdes’s smartwatch detected a fall in the kitchen. The AI called within 1 minute: she had gotten up on her own and was in no pain. Her walking has been getting slower, so Vela booked a gait test with a physical therapist.',
    signals: [
      { w: 7, src: 'Smartwatch', when: 'yesterday, 16:20', title: 'Fall detected', detail: 'In the kitchen · got up on her own' },
      { w: 5, src: 'Phone', when: 'past 4 months', title: 'Slower walking', detail: '0.62 m/s (her usual: 0.70 to 0.80)' },
      { w: 3, src: 'Power usage', premise: true, when: 'this week', title: 'Normal home routine', detail: 'Up at 06:30, showers every day' },
      { w: 2, src: 'AI call', when: 'yesterday, 16:21', title: 'No pain after the fall', detail: '“I slipped, but I’m already back up”' }
    ],
    conclusion: 'No injury from the fall, but her walking has slowed. Her risk of another fall is higher than usual.',
    normal: [
      M('Walking speed', 'm/s', 2, [0.70, 0.80], 'Phone', [0.68, 0.66, 0.64, 0.62]),
      M('Steps per day', 'k', 1, [1.8, 2.4], 'Phone', [2.0, 1.9, 1.8, 1.6]),
      M('Sleep', 'h', 1, [6.0, 7.5], 'Smartwatch'),
      M('Woke up at night', 'times', 0, [0, 1], 'Power usage', null, { premise: true })
    ],
    plan: [
      { t: '16:20', done: true, text: 'Yesterday: the smartwatch detected a fall in the kitchen' },
      { t: '16:21', done: true, text: 'The AI called: she had gotten up on her own and was in no pain' },
      { t: '16:30', done: true, text: 'Márcia, her niece, was notified and stopped by that evening' },
      { t: '09:00', done: true, key: true, text: 'Booked an at-home gait test with an Avena network physical therapist for Thursday at 10:00' },
      { t: '09:05', done: true, text: 'She declined an emergency button: the case went to Avena’s team' },
      { t: 'Thu', text: 'At-home gait test' }
    ],
    rule: { name: 'Avena care rule · falls', text: 'Fall without injury + slower walking → gait test within 7 days.' },
    outlook: [
      { title: 'Frailty over the next 6 to 12 months', tone: 'medium', value: 'Slowly getting worse', text: 'Walking 11% slower over 4 months.', tags: ['Balance therapy', 'Grab bars in the bathroom'] },
      { title: 'Local conditions', tone: 'high', value: 'Heat wave tomorrow', text: '34 °C in Vila Mariana. She lives alone and needs reminders to drink water.', tags: ['Hydration call at 15:00'] }
    ],
    sources: [
      { name: 'Smartwatch', freq: 'Continuous · fall detection', status: 'Synced 5 min ago',
        kpis: [['Falls this year', '2'], ['Last one', 'yesterday, 16:20'], ['Resting HR', '72 bpm']], note: 'After a fall, the AI calls within 1 minute; if there’s no answer, it calls a SAMU ambulance' },
      { name: 'AI call', freq: 'Mon, Wed, and Fri · 10:00', status: 'Last one yesterday at 16:21 (due to the fall)',
        kpis: [['Pain', 'none'], ['Dizziness', 'no'], ['Duration', '4 min']],
        quote: [['AI', 'Mrs. Lourdes, your watch says you fell. Are you okay?'], ['Lourdes', 'I slipped on the kitchen rug, but I’m already back up. It didn’t hurt a bit.']], note: 'Next call: Friday, 10:00' },
      { name: 'Home (power usage)', premise: true, freq: 'Continuous · only for seniors who live alone', status: 'Updated at 09:00',
        kpis: [['Woke up', '06:30'], ['Shower', 'every day'], ['Up at night', 'once']], note: 'Her home routine hasn’t changed' },
      { name: 'Pharmacy and health plan', freq: 'Refills and plan usage', status: 'Updated today',
        kpis: [['Alendronate', '1 missed dose'], ['Blood pressure meds', 'up to date'], ['Last ER visit', 'Jul 14']], note: 'Pharmacy and Avena plan data' }
    ],
    meds: [
      { name: 'Alendronate', dose: '70 mg · once a week', why: 'Osteoporosis', by: 'Dr. Helena Prado, family doctor', last: 'Nov 6', adherence: 75, flag: 'Misses 1 dose a month' },
      { name: 'Calcium + vitamin D', dose: '600 mg/400 IU · once a day', why: 'Bones', by: 'Dr. Helena Prado', last: 'Nov 6', adherence: 82 },
      { name: 'Losartan', dose: '50 mg · once a day', why: 'Blood pressure', by: 'Dr. Helena Prado', last: 'Nov 20', adherence: 94 },
      { name: 'Hydrochlorothiazide', dose: '25 mg · once a day', why: 'Blood pressure', by: 'Dr. Helena Prado', last: 'Nov 20', adherence: 90 }
    ],
    medAlerts: [
      { tone: 'medium', title: 'Diuretic and falls', text: 'Hydrochlorothiazide can make her blood pressure drop when she stands up. Worth raising at the next visit.' },
      { tone: 'medium', title: 'Missed alendronate', text: 'She misses 1 dose every 4 weeks. WhatsApp reminder every Monday.' }
    ],
    people: [
      { name: 'Márcia Pereira', role: 'Niece · authorized contact', info: 'Lives 15 min away · gets the weekly summary', init: 'MP' },
      { name: 'Mrs. Célia', role: 'Neighbor', info: 'Has a key to the house', init: 'MC' },
      HELENA,
      { name: 'Bruno Tavares', role: 'Physical therapist · Avena network', info: 'Gait test on Thursday at 10:00', init: 'BT' }
    ],
    familyNote: 'Hi Márcia! Your aunt fell in the kitchen yesterday, but she got up on her own and isn’t in any pain. We booked an at-home gait test with a physical therapist for Thursday at 10:00. Thanks for stopping by to see her.',
    doctorNote: ['Lourdes Pereira, 90 · osteoporosis, HTN', 'Ground-level fall on 12/4 at 16:20, no apparent injury, got up unassisted.', 'Gait speed 0.62 m/s (baseline 0.75). On hydrochlorothiazide.', '30-day hospitalization risk: 18% (was 17%). Home gait assessment scheduled.'],
    consents: consents('Jun 27, 2035', true),
    timeline: [
      { d: 'Dec 5', t: '09:00', type: 'vela', title: 'Gait test booked', text: 'Network physical therapist, Thursday at 10:00' },
      { d: 'Dec 4', t: '16:21', type: 'call', title: 'Call after the fall', text: 'No pain, got up on her own' },
      { d: 'Dec 4', t: '16:20', type: 'watch', title: 'Fall detected', text: 'In the kitchen' },
      { d: 'Nov 20', t: '', type: 'watch', title: 'Slower walking', text: '0.66 m/s' },
      { d: 'Oct 2', t: '', type: 'vela', title: 'Vela intervention', text: 'Missed alendronate: WhatsApp reminder' },
      { d: 'Jul 14', t: '', type: 'plan', title: 'ER visit', text: 'Dizziness, sent home the same day' },
      { d: 'Jun 27', t: '', type: 'plan', title: 'Joined the program', text: 'Nurse assessment' }
    ]
  });

})();
