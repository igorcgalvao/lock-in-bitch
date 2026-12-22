/* ==========================================================================
   Lock in bitch. We're getting hot!
   App de treino (PWA) — JavaScript sem dependências.
   ========================================================================== */
(() => {
  'use strict';

  // -------------------------------------------------------------------------
  // Rotina Full Body (5 dias) — extraída do PDF de treino
  // -------------------------------------------------------------------------
  const WORKOUTS = [
    {
      id: 'A',
      name: 'Full Body',
      exercises: [
        { id: 'a1', name: 'Agachamento Smith', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/agachamento-smith.webp' },
        { id: 'a2', name: 'Banco Supino Inclinado', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/banco-supino-inclinado.webp', alt: { name: 'Supino Inclinado com Halteres', image: 'assets/exercises/supino-inclinado-halteres.webp' } },
        { id: 'a3', name: 'Mesa Flexora', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/mesa-flexora.webp' },
        { id: 'a4', name: 'Puxada Aberta Barra Reta', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/puxada-aberta-barra-reta.webp' },
        { id: 'a5', name: 'Adução de Quadril Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/aducao-quadril.webp' },
        { id: 'a6', name: 'Rosca Direta Banco Inclinado', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/rosca-direta-banco-inclinado.webp' }
      ]
    },
    {
      id: 'B',
      name: 'Full Body',
      exercises: [
        { id: 'b1', name: 'Desenvolvimento com Halteres Sentado', sets: 4, reps: '8–12', restSec: 60, image: 'assets/exercises/desenvolvimento-halteres-sentado.webp' },
        { id: 'b2', name: 'Cadeira Extensora', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/cadeira-extensora.webp' },
        { id: 'b3', name: 'Remada Baixa Triângulo', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/remada-baixa-triangulo.webp' },
        { id: 'b4', name: 'Stiff Unilateral', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/stiff-unilateral.webp' },
        { id: 'b5', name: 'Panturrilha Hack', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/panturrilha-hack.webp' },
        { id: 'b6', name: 'Abdução de Quadril Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/abducao-quadril.webp' }
      ]
    },
    {
      id: 'C',
      name: 'Full Body',
      exercises: [
        { id: 'c1', name: 'Afundo no Smith', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/afundo-smith.webp' },
        { id: 'c2', name: 'Crucifixo Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/crucifixo-maquina.webp' },
        { id: 'c3', name: 'Mesa Flexora', sets: 4, reps: '8–12', restSec: 60, image: 'assets/exercises/mesa-flexora.webp' },
        { id: 'c4', name: 'Puxada Neutra Triângulo', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/puxada-neutra-triangulo.webp' },
        { id: 'c5', name: 'Adução de Quadril Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/aducao-quadril.webp' },
        { id: 'c6', name: 'Abdominal Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/abdominal-maquina.webp' }
      ]
    },
    {
      id: 'D',
      name: 'Full Body',
      exercises: [
        { id: 'd1', name: 'Cadeira Extensora', sets: 4, reps: '8–12', restSec: 60, image: 'assets/exercises/cadeira-extensora.webp' },
        { id: 'd2', name: 'Pulldown com Corda', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/pulldown-corda.webp' },
        { id: 'd3', name: 'Stiff Pés Afastados com Barra Livre', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/stiff-barra-livre.webp' },
        { id: 'd4', name: 'Elevação Lateral Sentada com Halteres', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/elevacao-lateral-sentado.webp' },
        { id: 'd5', name: 'Abdução de Quadril Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/abducao-quadril.webp' },
        { id: 'd6', name: 'Tríceps na Polia com Corda', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/triceps-polia-corda.webp' }
      ]
    },
    {
      id: 'E',
      name: 'Full Body',
      exercises: [
        { id: 'e1', name: 'Levantamento Terra Sumô', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/levantamento-terra-sumo.webp' },
        { id: 'e2', name: 'Remada Unilateral Halteres – Pegada Neutra (Serrote)', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/remada-unilateral-halteres.webp' },
        { id: 'e3', name: 'Agachamento Goblet', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/agachamento-goblet.webp' },
        { id: 'e4', name: 'Adução de Quadril Máquina', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/aducao-quadril.webp' },
        { id: 'e5', name: 'Abdominal Supra Banco Declinado', sets: 3, reps: '8–12', restSec: 60, image: 'assets/exercises/abdominal-supra-declinado.webp' }
      ]
    }
  ];
  const WORKOUT_MAP = Object.fromEntries(WORKOUTS.map(w => [w.id, w]));
  const WORKOUT_ORDER = WORKOUTS.map(w => w.id);
  const REP_MIN = 3;
  const REP_MAX = 12;
  const CARDIO_PRESETS = [15, 20, 30, 40];
  const CARDIO_DEFAULT = 20;
  const STORAGE_KEY = 'lockin.workout.v1';
  const WEEKLY_GOAL = 5;
  const SUMMARY_MAX_GROUPS = 6;
  const WEEKDAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const WEEKDAYS_SHORT = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const WEEK_INITIALS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  // -------------------------------------------------------------------------
  // Utilidades
  // -------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad2 = n => String(n).padStart(2, '0');
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ic = (name, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  function dateKey(d = new Date()) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function parseDateKey(key) {
    const [y, m, d] = String(key).split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0);
  }
  function addDays(d, n) {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    x.setHours(12, 0, 0, 0);
    return x;
  }
  function startOfWeek(d) {
    const x = new Date(d);
    x.setHours(12, 0, 0, 0);
    x.setDate(x.getDate() - x.getDay());
    return x;
  }
  function weekDatesForOffset(offset) {
    const start = addDays(startOfWeek(new Date()), offset * 7);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }
  function weekOffsetForDate(d) {
    const a = startOfWeek(new Date());
    const b = startOfWeek(d);
    return Math.round((b.getTime() - a.getTime()) / (7 * 86400000));
  }
  function longDate(d) {
    return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
  }
  function monthYear(d) {
    return `${cap(MONTHS[d.getMonth()])} ${d.getFullYear()}`;
  }
  function timeOfDay(ms) {
    const d = new Date(ms);
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function fmtClock(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }
  function fmtLongClock(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`;
  }
  function fmtCardioStat(sec) {
    const total = Math.max(0, Math.round(sec));
    if (total < 60) return `${total}s`;
    const m = Math.floor(total / 60);
    const s = total % 60;
    return s === 0 ? `${m} min` : `${m}:${pad2(s)}`;
  }
  function plural(n, one, many) { return `${n} ${n === 1 ? one : many}`; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  // -------------------------------------------------------------------------
  // Carga (kg) por exercício — campos opcionais, tolerantes a estados antigos
  // -------------------------------------------------------------------------
  function fmtKgNum(n) {
    const v = Math.round(Number(n) * 100) / 100;
    if (!Number.isFinite(v)) return '';
    return String(v).replace('.', ',');
  }
  function fmtKg(n) {
    return `${fmtKgNum(n)} kg`;
  }
  function weightValue(weights, exId) {
    if (!weights || typeof weights !== 'object') return null;
    const v = Number(weights[exId]);
    return Number.isFinite(v) && v >= 0 ? v : null;
  }
  function cleanWeights(weights) {
    const out = {};
    if (!weights || typeof weights !== 'object') return out;
    Object.keys(weights).forEach(exId => {
      const v = weightValue(weights, exId);
      if (v != null) out[exId] = Math.round(clamp(v, 0, 2000) * 100) / 100;
    });
    return out;
  }
  function parseWeightInput(raw) {
    const txt = String(raw == null ? '' : raw).trim().replace(',', '.');
    if (txt === '') return { empty: true, value: null };
    if (!/^\d{1,4}(\.\d{0,2})?$/.test(txt)) return { invalid: true };
    const n = Number(txt);
    if (!Number.isFinite(n)) return { invalid: true };
    return { value: Math.round(clamp(n, 0, 2000) * 100) / 100 };
  }
  function exerciseNameById(exId) {
    for (const w of WORKOUTS) {
      const ex = w.exercises.find(e => e.id === exId);
      if (ex) return ex.name;
    }
    return exId;
  }
  function lastWeightFor(exId, beforeDate) {
    const prev = Object.values(state.history || {})
      .filter(e => e && e.date && e.date < beforeDate && e.weights && weightValue(e.weights, exId) != null)
      .sort((a, b) => b.date.localeCompare(a.date));
    return prev.length ? weightValue(prev[0].weights, exId) : null;
  }

  // -------------------------------------------------------------------------
  // Repetições por série — guardadas no histórico por exercício
  // -------------------------------------------------------------------------
  function parseRepsInput(raw) {
    const txt = String(raw == null ? '' : raw).trim();
    if (!txt) return { empty: true, value: [] };
    const parts = txt.split(/[\s,;xX·+\/\\-]+/).filter(Boolean);
    if (!parts.length) return { empty: true, value: [] };
    const vals = [];
    for (const p of parts) {
      if (!/^\d{1,2}$/.test(p)) return { invalid: true };
      const n = Number(p);
      if (!Number.isInteger(n) || n < 1 || n > 30) return { invalid: true };
      vals.push(n);
      if (vals.length > 12) return { invalid: true };
    }
    return { value: vals };
  }
  function cleanReps(reps, workoutId) {
    const out = {};
    const w = WORKOUT_MAP[workoutId];
    if (!w || !reps || typeof reps !== 'object' || Array.isArray(reps)) return out;
    w.exercises.forEach(ex => {
      const arr = Array.isArray(reps[ex.id]) ? reps[ex.id] : [];
      const vals = [];
      for (const raw of arr) {
        if (vals.length >= ex.sets) break;
        if (raw == null || raw === '') continue;
        const n = Number(raw);
        if (!Number.isInteger(n) || n < 1 || n > 30) break;
        vals.push(n);
      }
      if (vals.length) out[ex.id] = vals;
    });
    return out;
  }
  function repsInputValue(arr) {
    return Array.isArray(arr) && arr.length ? arr.join(', ') : '';
  }
  function sessionReps(s) {
    const out = {};
    const w = WORKOUT_MAP[s && s.workoutId];
    if (!w || !s.exercises) return out;
    w.exercises.forEach(ex => {
      const st = s.exercises[ex.id];
      if (!st || !Array.isArray(st.sets)) return;
      const vals = st.sets.filter(x => x && x.done && x.reps != null).map(x => Number(x.reps)).filter(n => Number.isInteger(n) && n >= 1 && n <= 30);
      if (vals.length) out[ex.id] = vals.slice(0, ex.sets);
    });
    return out;
  }
  function entryRepsList(entry) {
    const w = WORKOUT_MAP[entry && entry.workoutId] || WORKOUTS[0];
    const reps = cleanReps(entry && entry.reps, entry && entry.workoutId);
    const list = [];
    w.exercises.forEach(ex => {
      const arr = reps[ex.id];
      if (arr && arr.length) list.push({ exId: ex.id, name: ex.name, sets: arr, max: Math.max.apply(null, arr), total: arr.reduce((a, n) => a + n, 0) });
    });
    return list;
  }

  // -------------------------------------------------------------------------
  // Alarme sonoro: bipe de despertador digital via Web Audio API.
  //
  // No iPhone há duas causas conhecidas de bipe mudo:
  // 1. O AudioContext fica no estado "interrupted" ao trocar de app, tocar
  //    música fora do app, bloquear a tela ou receber uma ligação. Nesse
  //    estado resume() precisa ser chamado (não basta checar "suspended").
  // 2. A sessão "ambient" mistura com a música, mas é silenciada pela chave
  //    de Silencioso do iPhone. Por isso, só enquanto o alarme toca, a sessão
  //    vira "playback" (audível mesmo no silencioso). Ao parar, volta para
  //    "ambient" para não continuar prendendo a sessão de áudio do aparelho.
  // -------------------------------------------------------------------------
  let audioCtx = null;
  let previewActive = false;
  let previewTimer = 0;
  let sessionCycleTimer = 0;
  let sessionFallbackTimer = 0;
  let sessionRestoreTimer = 0;
  let activeBurst = null;
  let lastBurstAt = 0;
  let beepAttempt = 0;

  function getAudioSession() {
    try { return navigator.audioSession || null; } catch (err) { return null; }
  }
  function setAudioSessionType(type) {
    try {
      const s = getAudioSession();
      if (s && s.type !== type) s.type = type;
    } catch (err) { /* API opcional */ }
  }
  function ensureAudioSession() {
    if (!alarm && !previewActive) setAudioSessionType('ambient');
  }
  // Prepara a sessão para o alarme: cycling ambient -> playback força o
  // WebKit a reaplicar a categoria mesmo se ela ficou obsoleta após uma
  // interrupção/relançamento do processo de áudio (bug conhecido do iOS).
  function primeAlarmSession() {
    clearTimeout(sessionRestoreTimer);
    clearTimeout(sessionCycleTimer);
    clearTimeout(sessionFallbackTimer);
    if (!getAudioSession()) return;
    setAudioSessionType('ambient');
    setAudioSessionType('playback');
    sessionCycleTimer = window.setTimeout(() => setAudioSessionType('playback'), 0);
    sessionFallbackTimer = window.setTimeout(() => setAudioSessionType('playback'), 30);
  }
  function restoreAmbientSoon(delay = 0) {
    clearTimeout(sessionCycleTimer);
    clearTimeout(sessionFallbackTimer);
    clearTimeout(sessionRestoreTimer);
    sessionRestoreTimer = window.setTimeout(() => {
      if (alarm || previewActive) return;
      setAudioSessionType('ambient');
    }, Math.max(0, delay));
  }
  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtx = new Ctx();
        // Se o iOS retomar o contexto sozinho (ex.: fim de uma interrupção)
        // com o alarme ativo, garante que o bipe toque.
        audioCtx.addEventListener('statechange', () => {
          const ctx = audioCtx;
          if (!ctx || ctx.state !== 'running' || !alarm || previewActive) return;
          const now = Date.now();
          if (now - lastBurstAt > 300) playBurstNow(ctx);
        });
      } catch (err) { audioCtx = null; return null; }
    }
    return audioCtx;
  }
  function primeAudio(ctx) {
    // Buffer silencioso minúsculo dentro do gesto: destrava/reaquece o
    // AudioContext do iOS mesmo depois de uma interrupção.
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (err) { /* ignora */ }
  }
  function unlockAudio() {
    ensureAudioSession();
    const ctx = getAudioContext();
    if (!ctx) return;
    const kick = () => {
      if (!ctx || ctx.state !== 'running') return;
      primeAudio(ctx);
      if (alarm) {
        // Se o alarme estava mudo à espera de um gesto, toca já.
        beepAttempt++;
        primeAlarmSession();
        playBurstNow(ctx);
      }
    };
    if (ctx.state === 'running') {
      kick();
      return;
    }
    // Trata suspended, interrupted e qualquer estado não-running do iOS.
    if (ctx.state === 'closed') { audioCtx = null; return; }
    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') p.then(kick).catch(() => {});
    } catch (err) { /* ignora */ }
  }
  // Despertador digital: 2048 Hz (frequência de cristal de relógio) com
  // harmônicos em 4096/6144 Hz, timbre "bip" de relógio de mesa. A proporção
  // dos harmônicos foi medida de uma gravação de despertador digital: o 2º e o
  // 3º harmônicos dominam (os mais audíveis) e o fundamental fica bem baixo.
  const ALARM_F0 = 2048;
  const ALARM_PARTS = [
    [1, 0.133],
    [2, 1.000],
    [3, 0.965],
    [4, 0.098],
    [5, 0.037]
  ];
  // Ganho por harmônico: a soma dos senos tem pico ~2,02; com 0,47 o pico
  // final fica em ~0,95 (bem alto, sem estourar/clipar).
  const ALARM_TONE_GAIN = 0.47;
  const ALARM_BEEP_GAP = 0.125; // 4 bips por segundo, como o despertador
  const ALARM_BEEPS = 4;

  function stopActiveBurst() {
    const b = activeBurst;
    if (!b) return;
    activeBurst = null;
    clearTimeout(b.cleanupTimer);
    b.oscs.forEach(osc => { try { osc.stop(); } catch (err) { /* já parado */ } });
    try { b.bank.gain.cancelScheduledValues(0); b.bank.gain.value = 0; } catch (err) { /* ignora */ }
    b.nodes.forEach(node => { try { node.disconnect(); } catch (err) { /* ignora */ } });
  }
  function startBurst(ctx, startAt) {
    stopActiveBurst();
    const out = ctx.createGain();
    out.gain.value = 1;
    out.connect(ctx.destination);
    const bank = ctx.createGain();
    bank.gain.value = 0;
    bank.connect(out);
    const oscs = [];
    const nodes = [out, bank];
    ALARM_PARTS.forEach(([mult, rel]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(ALARM_F0 * mult, startAt);
      g.gain.value = rel * ALARM_TONE_GAIN;
      osc.connect(g);
      g.connect(bank);
      osc.start(startAt);
      osc.stop(startAt + ALARM_BEEP_GAP * ALARM_BEEPS + 0.14);
      oscs.push(osc);
      nodes.push(g, osc);
    });
    // Envelope de cada bip: ataque rápido, plateau curto (~58 ms) e queda
    // abrupta com cauda curta, igual ao "bip" seco do despertador.
    for (let i = 0; i < ALARM_BEEPS; i++) {
      const p = startAt + i * ALARM_BEEP_GAP;
      bank.gain.setValueAtTime(0, p);
      bank.gain.linearRampToValueAtTime(1, p + 0.003);
      bank.gain.linearRampToValueAtTime(0.87, p + 0.012);
      bank.gain.setValueAtTime(0.87, p + 0.058);
      bank.gain.linearRampToValueAtTime(0.36, p + 0.066);
      bank.gain.exponentialRampToValueAtTime(0.035, p + 0.118);
      bank.gain.setValueAtTime(0, p + 0.12);
    }
    const burst = { bank, oscs, nodes, cleanupTimer: 0 };
    burst.cleanupTimer = window.setTimeout(() => {
      if (activeBurst === burst) activeBurst = null;
      burst.nodes.forEach(node => { try { node.disconnect(); } catch (err) { /* ignora */ } });
    }, (ALARM_BEEP_GAP * ALARM_BEEPS + 0.3) * 1000);
    activeBurst = burst;
    lastBurstAt = Date.now();
  }
  function playBurstNow(ctx) {
    if (!ctx || ctx.state !== 'running') return false;
    if (Date.now() - lastBurstAt < 450) return false;
    startBurst(ctx, ctx.currentTime + 0.03);
    return true;
  }
  function playBeep(force = false, forAlarm = false) {
    if (!force && state.settings.sound === false) return false;
    if (forAlarm && !alarm) return false;
    const ctx = getAudioContext();
    if (!ctx) return false;
    if (ctx.state === 'running') return playBurstNow(ctx);
    if (ctx.state === 'closed') { audioCtx = null; return false; }
    // Tenta retomar agora. Se o iOS exigir um gesto, o promise fica pendente
    // ou resolve depois; só toca se esta ainda for a tentativa mais recente.
    const attempt = ++beepAttempt;
    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (attempt !== beepAttempt) return;
          if (forAlarm && !alarm) return;
          playBurstNow(ctx);
        }).catch(() => {});
      }
    } catch (err) { /* ignora */ }
    return false;
  }
  function previewAlarmSound() {
    clearTimeout(previewTimer);
    previewActive = true;
    primeAlarmSession();
    playBeep(true);
    previewTimer = window.setTimeout(() => {
      previewActive = false;
      if (!alarm) restoreAmbientSoon(0);
    }, 900);
  }
  function stopPreviewSound() {
    clearTimeout(previewTimer);
    previewActive = false;
    beepAttempt++;
    if (!alarm) stopActiveBurst();
    restoreAmbientSoon(0);
  }

  // -------------------------------------------------------------------------
  // Alarme do descanso/cardio: repete o beep e pulsa a tela até o usuário
  // tocar em qualquer lugar. Não controla pausa/play da mídia do aparelho.
  // -------------------------------------------------------------------------
  const ALARM_REPEAT_MS = 1000;
  let alarm = null;
  let alarmTimeout = null;

  function paintAlarmUI() {
    const onAny = !!alarm;
    document.body.classList.toggle('alarm-on', onAny);
    const banner = $('#alarmBanner');
    if (banner) {
      const on = onAny;
      banner.classList.toggle('is-on', on);
      banner.setAttribute('aria-hidden', on ? 'false' : 'true');
      banner.tabIndex = on ? 0 : -1;
      const txt = banner.querySelector('[data-alarm-text]');
      if (txt) {
        txt.textContent = !on ? '' : alarm.kind === 'cardio'
          ? 'Cardio concluído — toque para parar o alarme'
          : 'Descanso pronto — toque para parar o alarme';
      }
    }
    $$('.rest-strip').forEach(el => {
      const on = !!(alarm && alarm.kind === 'rest' && el.dataset.ex === alarm.exId && Number(el.dataset.set) === alarm.setId);
      el.classList.toggle('is-alarming', on);
      const card = el.closest('.set-card');
      if (card) card.classList.toggle('is-alarming', on);
      if (el.dataset.restState === 'ready') {
        const lbl = el.querySelector('[data-rest-state-label]');
        if (lbl) lbl.textContent = on ? 'Toque para parar' : 'Pronto';
      }
    });
    const cc = $('.cardio-card');
    if (cc) cc.classList.toggle('is-alarming', !!(alarm && alarm.kind === 'cardio'));
  }

  function startAlarm(info) {
    if (!info || state.settings.sound === false) return;
    stopAlarm();
    alarm = {
      kind: info.kind === 'cardio' ? 'cardio' : 'rest',
      exId: info.exId || null,
      setId: Number.isFinite(info.setId) ? info.setId : null,
      startedAt: Date.now()
    };
    primeAlarmSession();
    const ring = () => {
      if (!alarm) return;
      playBeep(true, true);
      alarmTimeout = setTimeout(ring, ALARM_REPEAT_MS);
    };
    ring();
    paintAlarmUI();
  }

  function stopAlarm() {
    if (!alarm) return false;
    beepAttempt++;
    if (alarmTimeout) { clearTimeout(alarmTimeout); alarmTimeout = null; }
    stopActiveBurst();
    alarm = null;
    paintAlarmUI();
    restoreAmbientSoon(60);
    return true;
  }

  // -------------------------------------------------------------------------
  // Cronômetros: sempre baseados em timestamps reais (funcionam em segundo plano)
  // -------------------------------------------------------------------------
  const newTimer = () => ({ running: false, startedAt: null, accumulatedMs: 0, alerted: false });
  function timerElapsed(t, now = Date.now()) {
    if (!t) return 0;
    return Math.max(0, (t.accumulatedMs || 0) + (t.running && t.startedAt ? Math.max(0, now - t.startedAt) : 0));
  }
  function startTimer(t, now = Date.now()) {
    if (!t.running) { t.running = true; t.startedAt = now; }
  }
  function pauseTimer(t, now = Date.now()) {
    if (t.running) {
      t.accumulatedMs = timerElapsed(t, now);
      t.running = false;
      t.startedAt = null;
    }
  }
  function resetTimer(t) {
    t.running = false; t.startedAt = null; t.accumulatedMs = 0; t.alerted = false;
  }

  // -------------------------------------------------------------------------
  // Estado persistente
  // -------------------------------------------------------------------------
  function defaultState() {
    return {
      version: 1,
      history: {},
      session: null,
      settings: { keepAwake: true, sound: true },
      createdAt: Date.now()
    };
  }
  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') return defaultState();
    const base = defaultState();
    const rawSettings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    const rawHistory = raw.history && typeof raw.history === 'object' && !Array.isArray(raw.history) ? raw.history : {};
    const history = {};
    Object.keys(rawHistory).forEach(key => {
      const e = rawHistory[key];
      if (!e || typeof e !== 'object' || Array.isArray(e)) return;
      const copy = { ...e };
      copy.reps = cleanReps(e.reps, e.workoutId);
      history[key] = copy;
    });
    const state = {
      ...base,
      ...raw,
      history,
      settings: { ...base.settings, ...rawSettings }
    };
    // Campos novos são opcionais: estados antigos ganham os padrões sem perder nada.
    state.settings.keepAwake = state.settings.keepAwake !== false;
    state.settings.sound = state.settings.sound !== false;
    if (state.session && (!WORKOUT_MAP[state.session.workoutId] || !state.session.exercises)) state.session = null;
    if (state.session) {
      const s = state.session;
      if (!s.weights || typeof s.weights !== 'object' || Array.isArray(s.weights)) s.weights = {};
      if (!s.swaps || typeof s.swaps !== 'object' || Array.isArray(s.swaps)) s.swaps = {};
      if (!s.cardio || typeof s.cardio !== 'object') {
        s.cardio = { targetMin: CARDIO_DEFAULT, timer: newTimer(), completed: false, finishedAt: null };
      }
      if (!s.cardio.timer) s.cardio.timer = newTimer();
    }
    return state;
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return normalizeState(JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }
  let state = loadState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* armazenamento indisponível */ }
  }

  // Estado apenas de interface
  const ui = {
    tab: 'workout',
    expanded: new Set(),
    sheet: null,
    lastFocused: null,
    lastFocusedKey: null,
    selectedDate: null,
    weekOffset: 0,
    monthCursor: null,
    entryDraft: null,
    installTipDismissed: false,
    lastDayKey: dateKey()
  };

  let wakeLock = null;
  let toastTimeout = null;
  let lastScrollDock = false;

  // -------------------------------------------------------------------------
  // Sessão, histórico e estatísticas
  // -------------------------------------------------------------------------
  function createSession(workoutId, date) {
    const w = WORKOUT_MAP[workoutId] || WORKOUTS[0];
    const exercises = {};
    w.exercises.forEach(ex => {
      exercises[ex.id] = {
        sets: Array.from({ length: ex.sets }, () => ({ reps: null, done: false, doneAt: null, rest: newTimer() }))
      };
    });
    return {
      date,
      workoutId: w.id,
      timer: newTimer(),
      started: false,
      finished: false,
      finishedAt: null,
      exercises,
      weights: {},
      swaps: {},
      cardio: { targetMin: CARDIO_DEFAULT, timer: newTimer(), completed: false, finishedAt: null }
    };
  }

  function nextWorkoutId() {
    const today = dateKey();
    const entries = Object.values(state.history)
      .filter(e => e && e.date && e.date < today && WORKOUT_MAP[e.workoutId])
      .sort((a, b) => a.date.localeCompare(b.date));
    const last = entries[entries.length - 1];
    if (!last) return 'A';
    const idx = WORKOUT_ORDER.indexOf(last.workoutId);
    return WORKOUT_ORDER[(idx + 1) % WORKOUT_ORDER.length];
  }

  function getWorkout() {
    return WORKOUT_MAP[state.session ? state.session.workoutId : 'A'] || WORKOUTS[0];
  }
  function getExerciseDef(exId) {
    return getWorkout().exercises.find(e => e.id === exId);
  }
  function getExerciseState(exId) {
    return state.session ? state.session.exercises[exId] : null;
  }
  function exerciseDisplay(ex) {
    const altActive = !!(ex.alt && state.session && state.session.swaps && state.session.swaps[ex.id] === 'alt');
    return { name: altActive ? ex.alt.name : ex.name, image: altActive ? ex.alt.image : ex.image, altActive };
  }

  function sessionStats(s, now = Date.now()) {
    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    let totalSets = 0;
    let doneSets = 0;
    w.exercises.forEach(ex => {
      const st = s.exercises[ex.id];
      totalSets += ex.sets;
      if (st) doneSets += st.sets.filter(x => x.done).length;
    });
    const targetMs = (s.cardio ? s.cardio.targetMin : CARDIO_DEFAULT) * 60000;
    const cardioMs = s.cardio ? Math.min(timerElapsed(s.cardio.timer, now), targetMs) : 0;
    const cardioSec = Math.round(cardioMs / 1000);
    const durationMs = timerElapsed(s.timer, now);
    return { totalSets, doneSets, cardioMs, cardioSec, durationMs, hasProgress: doneSets > 0 || cardioSec > 0 };
  }

  function syncHistory() {
    const s = state.session;
    if (!s) return;
    const stats = sessionStats(s);
    if (!stats.hasProgress) {
      if (state.history[s.date]) delete state.history[s.date];
      saveState();
      return;
    }
    state.history[s.date] = {
      date: s.date,
      workoutId: s.workoutId,
      durationSec: Math.floor(stats.durationMs / 1000),
      doneSets: stats.doneSets,
      totalSets: stats.totalSets,
      cardioSec: stats.cardioSec,
      cardioTargetMin: s.cardio.targetMin,
      weights: cleanWeights(s.weights),
      reps: sessionReps(s),
      complete: !!s.finished,
      finishedAt: s.finishedAt || null,
      updatedAt: Date.now()
    };
    saveState();
  }

  function entryHasProgress(e) {
    return !!(e && (e.doneSets > 0 || e.cardioSec > 0));
  }

  // Retorna o registro do dia (ao vivo, se for a sessão ativa)
  function getDayEntry(key) {
    const s = state.session;
    if (s && s.date === key) {
      const stats = sessionStats(s);
      if (stats.hasProgress) {
        return {
          date: key,
          workoutId: s.workoutId,
          durationSec: Math.floor(stats.durationMs / 1000),
          doneSets: stats.doneSets,
          totalSets: stats.totalSets,
          cardioSec: stats.cardioSec,
          cardioTargetMin: s.cardio.targetMin,
          weights: cleanWeights(s.weights),
          reps: sessionReps(s),
          complete: !!s.finished,
          finishedAt: s.finishedAt || null,
          live: !s.finished
        };
      }
      return null;
    }
    const e = state.history[key];
    return entryHasProgress(e) ? e : null;
  }

  // Fecha uma sessão que ficou guardada de outro dia, sem cobrar o tempo offline
  function archiveStaleSession() {
    const s = state.session;
    if (!s) return;
    const today = dateKey();
    if (s.date === today) return;
    s.timer.running = false; s.timer.startedAt = null;
    if (s.cardio) { s.cardio.timer.running = false; s.cardio.timer.startedAt = null; }
    Object.values(s.exercises || {}).forEach(st => {
      (st.sets || []).forEach(set => { set.rest.running = false; set.rest.startedAt = null; });
    });
    syncHistory();
    state.session = null;
    saveState();
  }

  function ensureExpandedInitial() {
    const s = state.session;
    if (!s) return;
    if (ui.expanded.size > 0) return;
    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    const firstIncomplete = w.exercises.find(ex => s.exercises[ex.id] && s.exercises[ex.id].sets.some(x => !x.done));
    if (firstIncomplete && !s.finished) ui.expanded.add(firstIncomplete.id);
  }

  function ensureSessionRunning(now = Date.now()) {
    const s = state.session;
    if (!s || s.finished) return;
    if (!s.timer.running) {
      s.started = true;
      startTimer(s.timer, now);
    }
  }

  function pauseAllRestTimers(now = Date.now(), exceptKey = null) {
    const s = state.session;
    if (!s) return;
    Object.entries(s.exercises || {}).forEach(([exId, st]) => {
      (st.sets || []).forEach((set, i) => {
        if (exceptKey && `${exId}:${i}` === exceptKey) return;
        pauseTimer(set.rest, now);
      });
    });
  }

  function startFreshSession(workoutId, { keepTab = false } = {}) {
    const now = Date.now();
    stopAlarm();
    const today = dateKey(new Date(now));
    const s = state.session;
    if (s && s.date === today) {
      // remove o registro antigo de hoje, já que será substituído
      if (state.history[today]) delete state.history[today];
    }
    state.session = createSession(workoutId, today);
    ui.expanded = new Set();
    ensureExpandedInitial();
    saveState();
    updateWakeLock();
    if (!keepTab) ui.tab = 'workout';
  }

  // -------------------------------------------------------------------------
  // Toasts e sheets
  // -------------------------------------------------------------------------
  function showToast(message, icon = 'check') {
    const root = $('#toast-root');
    if (!root) return;
    if (toastTimeout) clearTimeout(toastTimeout);
    const old = root.querySelector('.toast');
    if (old) old.remove();
    root.innerHTML = `<div class="toast">${ic(icon)}<span>${esc(message)}</span></div>`;
    const el = root.querySelector('.toast');
    toastTimeout = setTimeout(() => {
      if (!el || !el.isConnected) return;
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function openSheet(sheet) {
    if (!ui.sheet) {
      const active = document.activeElement;
      const activeKey = active && active !== document.body && active.getAttribute ? active.getAttribute('data-focus-key') : null;
      ui.lastFocused = active instanceof HTMLElement && active !== document.body ? active : null;
      ui.lastFocusedKey = activeKey || ui.actionFocusKey || null;
    }
    ui.sheet = sheet;
    renderSheet({ focus: true });
  }

  function closeSheet({ restoreFocus = true } = {}) {
    const prev = ui.lastFocused;
    const key = ui.lastFocusedKey;
    if (ui.sheet && ui.sheet.type === 'entry') ui.entryDraft = null;
    ui.sheet = null;
    ui.lastFocused = null;
    ui.lastFocusedKey = null;
    renderSheet();
    if (!restoreFocus) return;
    if (key && restoreFocusKey(key)) return;
    if (prev && document.contains(prev) && prev !== document.body) {
      try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); }
      return;
    }
    // Sem um botão de origem (ex.: sheet de treino concluído aberto sozinho):
    // devolve o foco para a ação principal do cartão de conclusão.
    if (ui.tab === 'workout' && !restoreFocusKey('finish-go-calendar')) restoreFocusKey('session-toggle');
  }

  // -------------------------------------------------------------------------
  // Ações: sessão e cronômetro total
  // -------------------------------------------------------------------------
  function setTab(tab) {
    if (!['workout', 'calendar', 'settings'].includes(tab)) return;
    ui.sheet = null;
    ui.tab = tab;
    if (tab === 'calendar') {
      ui.selectedDate = dateKey();
      ui.weekOffset = 0;
    }
    if (state.session) syncHistory();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function toggleSessionTimer() {
    const s = state.session;
    if (!s || s.finished) return;
    const now = Date.now();
    if (!s.timer.running) {
      s.started = true;
      startTimer(s.timer, now);
    } else {
      pauseTimer(s.timer, now);
      // Pausar a sessão pausa também descansos e cardio que estiverem rodando
      pauseAllRestTimers(now);
      if (s.cardio) pauseTimer(s.cardio.timer, now);
    }
    syncHistory();
    saveState();
    updateWakeLock();
    render();
  }

  function requestResetSession() {
    const s = state.session;
    if (!s) return;
    const stats = sessionStats(s);
    const started = s.timer.accumulatedMs > 0 || s.timer.running || stats.hasProgress || s.finished;
    if (!started) { showToast('A sessão já está zerada.', 'reset'); return; }
    openSheet({
      type: 'confirm',
      icon: 'reset',
      title: 'Reiniciar a sessão de hoje?',
      message: `O tempo, as séries e o cardio do Treino ${s.workoutId} serão zerados. O registro de hoje no calendário também será apagado.`,
      confirmLabel: 'Zerar sessão',
      cancelLabel: 'Voltar',
      danger: true,
      action: { name: 'reset-session' }
    });
  }

  function requestChangeWorkout(workoutId) {
    const s = state.session;
    if (!s || workoutId === s.workoutId) { closeSheet(); return; }
    const stats = sessionStats(s);
    const hasSomething = stats.hasProgress || s.timer.accumulatedMs > 0 || s.timer.running || s.finished;
    if (!hasSomething) {
      startFreshSession(workoutId);
      closeSheet();
      render();
      showToast(`Treino ${workoutId} selecionado.`, 'dumbbell');
      return;
    }
    openSheet({
      type: 'confirm',
      icon: 'dumbbell',
      title: `Trocar para o Treino ${workoutId}?`,
      message: 'O progresso de hoje será reiniciado e o registro de hoje no calendário dará lugar ao novo treino.',
      confirmLabel: `Começar Treino ${workoutId}`,
      cancelLabel: 'Manter o atual',
      danger: true,
      action: { name: 'change-workout', workoutId }
    });
  }

  // -------------------------------------------------------------------------
  // Ações: exercícios, séries, repetições e descanso
  // -------------------------------------------------------------------------
  function toggleExercise(exId) {
    if (ui.expanded.has(exId)) ui.expanded.delete(exId);
    else ui.expanded.add(exId);
    render();
  }

  function openRepsSheet(exId, setIndex, thenComplete = false) {
    const s = state.session;
    if (!s || s.finished) return;
    const set = s.exercises[exId] && s.exercises[exId].sets[setIndex];
    if (!set) return;
    openSheet({ type: 'reps', exId, setIndex, thenComplete });
  }

  function chooseReps(value) {
    const sheet = ui.sheet;
    if (!sheet || sheet.type !== 'reps') return;
    const s = state.session;
    if (!s || s.finished) return;
    const exDef = getExerciseDef(sheet.exId);
    const set = s.exercises[sheet.exId] && s.exercises[sheet.exId].sets[sheet.setIndex];
    if (!exDef || !set) { closeSheet(); return; }
    const val = clamp(Number(value), REP_MIN, REP_MAX);
    set.reps = val;
    closeSheet();
    if (sheet.thenComplete && !set.done) {
      completeSet(sheet.exId, sheet.setIndex);
    } else {
      if (set.done) syncHistory();
      saveState();
      render();
    }
  }

  function clearReps() {
    const sheet = ui.sheet;
    if (!sheet || sheet.type !== 'reps') return;
    const s = state.session;
    if (!s || s.finished) return;
    const set = s.exercises[sheet.exId] && s.exercises[sheet.exId].sets[sheet.setIndex];
    if (set) set.reps = null;
    closeSheet();
    if (set && set.done) syncHistory();
    saveState();
    render();
  }

  function toggleSet(exId, setIndex) {
    const s = state.session;
    if (!s || s.finished) return;
    const set = s.exercises[exId] && s.exercises[exId].sets[setIndex];
    if (!set) return;
    if (set.done) {
      set.done = false;
      set.doneAt = null;
      pauseTimer(set.rest);
      syncHistory();
      saveState();
      render();
      return;
    }
    if (set.reps == null) {
      openRepsSheet(exId, setIndex, true);
      return;
    }
    completeSet(exId, setIndex);
  }

  function completeSet(exId, setIndex) {
    const s = state.session;
    if (!s || s.finished) return;
    const w = getWorkout();
    const exDef = w.exercises.find(e => e.id === exId);
    const st = s.exercises[exId];
    const set = st && st.sets[setIndex];
    if (!exDef || !set) return;
    const now = Date.now();
    stopAlarm();
    ensureSessionRunning(now);
    set.done = true;
    set.doneAt = now;
    pauseAllRestTimers(now);
    startTimer(set.rest, now);
    set.rest.alerted = false;

    const allDone = st.sets.every(x => x.done);
    if (allDone) {
      ui.expanded.delete(exId);
      const idx = w.exercises.findIndex(e => e.id === exId);
      const incomplete = ex => s.exercises[ex.id].sets.some(x => !x.done);
      const next = w.exercises.slice(idx + 1).find(incomplete) || w.exercises.find(incomplete);
      if (next) ui.expanded.add(next.id);
    }
    syncHistory();
    saveState();
    updateWakeLock();
    render();
    if (allDone) showToast('Exercício completo — próximo!', 'check');
  }

  function toggleRest(exId, setIndex) {
    const s = state.session;
    if (!s || s.finished) return;
    const set = s.exercises[exId] && s.exercises[exId].sets[setIndex];
    if (!set) return;
    const now = Date.now();
    stopAlarm();
    if (set.rest.running) {
      pauseTimer(set.rest, now);
    } else {
      const targetMs = getExerciseDef(exId).restSec * 1000;
      const elapsed = timerElapsed(set.rest, now);
      // O descanso termina na meta: não volta a contar depois de pronto.
      if (elapsed >= targetMs || set.rest.alerted) return;
      ensureSessionRunning(now);
      pauseAllRestTimers(now);
      startTimer(set.rest, now);
      set.rest.alerted = false;
    }
    syncHistory();
    saveState();
    updateWakeLock();
    render();
  }

  function resetRest(exId, setIndex) {
    const s = state.session;
    if (!s || s.finished) return;
    const set = s.exercises[exId] && s.exercises[exId].sets[setIndex];
    if (!set) return;
    stopAlarm();
    resetTimer(set.rest);
    saveState();
    render();
  }

  function chooseVariant(exId, variant) {
    const s = state.session;
    if (!s || s.finished) return;
    if (!s.swaps) s.swaps = {};
    if (variant === 'alt') s.swaps[exId] = 'alt';
    else delete s.swaps[exId];
    saveState();
    render();
  }

  // -------------------------------------------------------------------------
  // Ações: cardio e conclusão do treino
  // -------------------------------------------------------------------------
  function setCardioPreset(min) {
    const s = state.session;
    if (!s || s.finished) return;
    const c = s.cardio;
    if (c.completed || c.timer.running || timerElapsed(c.timer) > 0) return;
    if (!CARDIO_PRESETS.includes(min)) return;
    c.targetMin = min;
    saveState();
    render();
  }

  function toggleCardio() {
    const s = state.session;
    if (!s || s.finished) return;
    const c = s.cardio;
    if (c.completed) return;
    const now = Date.now();
    if (c.timer.running) {
      pauseTimer(c.timer, now);
    } else {
      ensureSessionRunning(now);
      pauseAllRestTimers(now);
      startTimer(c.timer, now);
    }
    syncHistory();
    saveState();
    updateWakeLock();
    render();
  }

  function finishCardioEarly() {
    const s = state.session;
    if (!s || s.finished) return;
    const c = s.cardio;
    if (c.completed || !c.timer.running && timerElapsed(c.timer) < 1000) return;
    const now = Date.now();
    pauseTimer(c.timer, now);
    if (c.timer.accumulatedMs < 1000) {
      resetTimer(c.timer);
      saveState();
      render();
      showToast('O cardio precisa de pelo menos 1 segundo.', 'timer');
      return;
    }
    c.completed = true;
    c.finishedAt = now;
    syncHistory();
    saveState();
    updateWakeLock();
    render();
    showToast(`Cardio concluído · ${fmtCardioStat(c.timer.accumulatedMs / 1000)}`, 'check');
  }

  function requestResetCardio() {
    const s = state.session;
    if (!s || s.finished) return;
    const c = s.cardio;
    const elapsed = timerElapsed(c.timer);
    if (!c.completed && elapsed <= 0) return;
    openSheet({
      type: 'confirm',
      icon: 'reset',
      title: 'Zerar o cardio de hoje?',
      message: 'O tempo e a conclusão do cardio serão apagados. Você poderá escolher outro tempo e começar de novo.',
      confirmLabel: 'Zerar cardio',
      cancelLabel: 'Voltar',
      danger: true,
      action: { name: 'reset-cardio' }
    });
  }

  function resetCardio() {
    const s = state.session;
    if (!s) return;
    stopAlarm();
    resetTimer(s.cardio.timer);
    s.cardio.completed = false;
    s.cardio.finishedAt = null;
    syncHistory();
    saveState();
    render();
  }

  function finishSession() {
    const s = state.session;
    if (!s || s.finished) return;
    const stats = sessionStats(s);
    if (!stats.hasProgress) {
      showToast('Marque pelo menos uma série ou faça o cardio antes de concluir.', 'info');
      return;
    }
    const now = Date.now();
    stopAlarm();
    pauseTimer(s.timer, now);
    pauseAllRestTimers(now);
    pauseTimer(s.cardio.timer, now);
    s.started = true;
    s.finished = true;
    s.finishedAt = now;
    ui.expanded = new Set();
    syncHistory();
    saveState();
    updateWakeLock();
    ui.sheet = { type: 'finished' };
    ui.lastFocused = null;
    render();
  }

  function runConfirm(action) {
    if (!action) { closeSheet(); return; }
    switch (action.name) {
      case 'reset-session': {
        const currentId = state.session ? state.session.workoutId : 'A';
        closeSheet({ restoreFocus: false });
        startFreshSession(currentId);
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
        showToast('Sessão reiniciada.', 'reset');
        break;
      }
      case 'change-workout': {
        closeSheet({ restoreFocus: false });
        startFreshSession(action.workoutId);
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
        showToast(`Treino ${action.workoutId} selecionado.`, 'dumbbell');
        break;
      }
      case 'reset-cardio': {
        closeSheet({ restoreFocus: false });
        resetCardio();
        showToast('Cardio zerado.', 'reset');
        break;
      }
      case 'delete-all': {
        hardResetAll();
        break;
      }
      case 'import-backup': {
        applyBackupImport(action.state);
        break;
      }
      case 'delete-entry': {
        if (action.date && state.history[action.date] && state.history[action.date].manual) {
          delete state.history[action.date];
          saveState();
        }
        ui.entryDraft = null;
        closeSheet({ restoreFocus: false });
        render();
        showToast('Registro manual removido.', 'trash');
        break;
      }
      default:
        closeSheet();
    }
  }

  function hardResetAll() {
    stopAlarm();
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignora */ }
    state = defaultState();
    closeSheet({ restoreFocus: false });
    ui.expanded = new Set();
    ui.tab = 'workout';
    ui.selectedDate = dateKey();
    ui.weekOffset = 0;
    ui.monthCursor = null;
    state.session = createSession(nextWorkoutId(), dateKey());
    ensureExpandedInitial();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast('Dados apagados. Começando de novo.', 'sparkles');
  }

  function toggleKeepAwake() {
    state.settings.keepAwake = !state.settings.keepAwake;
    saveState();
    updateWakeLock();
    render();
    showToast(state.settings.keepAwake ? 'Tela ligada durante o treino.' : 'A tela pode apagar normalmente.', 'phone');
  }

  function toggleSound() {
    const on = state.settings.sound === false;
    state.settings.sound = on;
    if (!on) { stopAlarm(); stopPreviewSound(); }
    saveState();
    if (on) {
      unlockAudio();
      previewAlarmSound();
    }
    render();
    showToast(on ? 'Alarme sonoro ligado.' : 'Alarme sonoro desligado.', on ? 'music' : 'xmark');
  }

  function testSound() {
    unlockAudio();
    previewAlarmSound();
    showToast('Alarme de teste: bipe de despertador, audível mesmo no modo silencioso do iPhone.', 'music');
  }

  // -------------------------------------------------------------------------
  // Backup: exporta/importa histórico, ajustes e sessão em um JSON local
  // -------------------------------------------------------------------------
  function exportBackup() {
    try {
      const payload = {
        app: 'lock-in-bitch',
        version: 1,
        exportedAt: new Date().toISOString(),
        state: JSON.parse(JSON.stringify(state))
      };
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lock-in-bitch-backup-${dateKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast('Backup exportado.', 'download');
    } catch (err) {
      showToast('Não foi possível exportar o backup.', 'info');
    }
  }

  async function importBackupFile(file) {
    if (!file) return;
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('Arquivo muito grande');
      const data = JSON.parse(await file.text());
      const raw = data && typeof data === 'object' && data.state && typeof data.state === 'object' ? data.state : data;
      if (!raw || typeof raw !== 'object' || Array.isArray(raw) || (!raw.history && !raw.session && !raw.settings)) {
        throw new Error('Formato não reconhecido');
      }
      const next = normalizeState(raw);
      const count = Object.keys(next.history || {}).length;
      openSheet({
        type: 'confirm',
        icon: 'upload',
        title: 'Importar backup?',
        message: `O arquivo tem ${plural(count, 'treino registrado', 'treinos registrados')}. Importar substitui o histórico, os ajustes e o treino de hoje deste aparelho.`,
        confirmLabel: 'Importar backup',
        cancelLabel: 'Cancelar',
        danger: true,
        action: { name: 'import-backup', state: next }
      });
    } catch (err) {
      showToast('Arquivo de backup inválido ou corrompido.', 'info');
    }
  }

  function applyBackupImport(raw) {
    const imported = normalizeState(raw);
    const todayK = dateKey();
    stopAlarm();
    state = imported;
    // Sessão de outro dia não é reexecutada: o histórico já guarda o treino.
    if (state.session && (!WORKOUT_MAP[state.session.workoutId] || state.session.date !== todayK)) state.session = null;
    if (!state.session) state.session = createSession(nextWorkoutId(), todayK);
    ui.tab = 'workout';
    ui.sheet = null;
    ui.entryDraft = null;
    ui.expanded = new Set();
    ui.selectedDate = todayK;
    ui.weekOffset = 0;
    ui.monthCursor = null;
    ui.lastFocused = null;
    ui.lastFocusedKey = null;
    ui.lastDayKey = todayK;
    ensureExpandedInitial();
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast(`Backup importado: ${plural(Object.keys(state.history || {}).length, 'treino', 'treinos')} no histórico.`, 'check');
  }

  function exerciseMetaText(ex, load) {
    return `${ex.sets} séries · ${ex.reps} reps · ${ex.restSec}s de descanso${load != null ? ` · ${fmtKg(load)}` : ''}`;
  }

  // Atualiza a carga sem redesenhar a tela (preserva foco, teclado e cursor)
  function setWeightFromInput(target) {
    const s = state.session;
    if (!s || s.finished) return;
    const exId = target.dataset.loadInput;
    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    const exDef = w.exercises.find(e => e.id === exId);
    if (!exDef) return;
    const res = parseWeightInput(target.value);
    target.classList.toggle('is-invalid', !!res.invalid);
    if (res.invalid) return;
    if (!s.weights || typeof s.weights !== 'object') s.weights = {};
    if (res.empty) delete s.weights[exId];
    else s.weights[exId] = res.value;
    syncHistory();
    const load = weightValue(s.weights, exId);
    const metaEl = document.querySelector(`[data-ex-meta="${exId}"]`);
    if (metaEl) metaEl.textContent = exerciseMetaText(exDef, load);
  }

  function handleInput(e) {
    const target = e.target;
    if (!target || !target.matches) return;
    if (target.matches('[data-load-input]')) {
      setWeightFromInput(target);
    } else if (target.matches('[data-entry-duration], [data-entry-cardio], [data-entry-weight], [data-entry-reps]')) {
      syncEntryDraftFromDOM();
    }
  }

  function handleChange(e) {
    const target = e.target;
    if (!target || !target.matches) return;
    if (target.matches('[data-backup-file]')) {
      const file = target.files && target.files[0];
      target.value = '';
      importBackupFile(file);
      return;
    }
    if (!target.matches('[data-load-input]')) return;
    const s = state.session;
    if (!s) return;
    const res = parseWeightInput(target.value);
    if (res.invalid) return;
    const exId = target.dataset.loadInput;
    const load = weightValue(s.weights, exId);
    target.value = load != null ? fmtKgNum(load) : '';
    target.classList.remove('is-invalid');
  }

  // -------------------------------------------------------------------------
  // Ações: calendário
  // -------------------------------------------------------------------------
  function selectDay(key, { scrollDetail = false } = {}) {
    if (!key) return;
    const d = parseDateKey(key);
    const today = dateKey();
    if (d > parseDateKey(today) && weekOffsetForDate(d) > 0) return;
    ui.selectedDate = key;
    ui.weekOffset = weekOffsetForDate(d);
    render();
    if (scrollDetail) {
      const el = $('.day-detail');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function stepWeek(dir) {
    const base = weekDatesForOffset(ui.weekOffset);
    const selected = ui.selectedDate ? parseDateKey(ui.selectedDate) : new Date();
    const dayIdx = clamp(selected.getDay(), 0, 6);
    let nextOffset = ui.weekOffset + dir;
    if (nextOffset > 0) nextOffset = 0;
    ui.weekOffset = nextOffset;
    const nextWeek = weekDatesForOffset(nextOffset);
    ui.selectedDate = dateKey(nextWeek[dayIdx]);
    render();
  }

  function goToday() {
    ui.weekOffset = 0;
    ui.selectedDate = dateKey();
    render();
  }

  function openMonthSheet() {
    const base = ui.selectedDate ? parseDateKey(ui.selectedDate) : new Date();
    ui.monthCursor = { year: base.getFullYear(), month: base.getMonth() };
    openSheet({ type: 'month', focusKey: 'month-close' });
  }

  function stepMonth(dir) {
    if (!ui.monthCursor) {
      const now = new Date();
      ui.monthCursor = { year: now.getFullYear(), month: now.getMonth() };
    }
    let y = ui.monthCursor.year;
    let m = ui.monthCursor.month + dir;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    const now = new Date();
    if (y > now.getFullYear() || (y === now.getFullYear() && m > now.getMonth())) return;
    ui.monthCursor = { year: y, month: m };
    renderSheet();
    const preferred = dir > 0 ? 'month-next' : 'month-prev';
    const fallback = dir > 0 ? 'month-prev' : 'month-next';
    if (!restoreFocusKey(preferred)) restoreFocusKey(fallback);
  }

  function monthSelectDay(key) {
    const d = parseDateKey(key);
    ui.selectedDate = key;
    ui.weekOffset = weekOffsetForDate(d);
    closeSheet({ restoreFocus: false });
    ui.tab = 'calendar';
    render();
    const el = $('.day-detail');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // -------------------------------------------------------------------------
  // Registro retroativo (manual) no calendário — só para dias anteriores a hoje
  // -------------------------------------------------------------------------
  const MANUAL_MIN_MAX = 600;

  function parseMinutesInput(raw, max = MANUAL_MIN_MAX) {
    const txt = String(raw == null ? '' : raw).trim().replace(',', '.');
    if (txt === '') return 0;
    if (!/^\d{1,3}(\.\d{0,2})?$/.test(txt)) return null;
    const n = Number(txt);
    if (!Number.isFinite(n)) return null;
    return Math.round(clamp(n, 0, max) * 100) / 100;
  }

  function entryDayLabel(key) {
    const d = parseDateKey(key);
    return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()}`;
  }

  function suggestedWorkoutForDate(key) {
    const prev = Object.values(state.history || {})
      .filter(e => e && e.date && e.date < key && entryHasProgress(e) && WORKOUT_MAP[e.workoutId])
      .sort((a, b) => a.date.localeCompare(b.date));
    const last = prev[prev.length - 1];
    if (!last) return WORKOUTS[0];
    const idx = WORKOUT_ORDER.indexOf(last.workoutId);
    return WORKOUTS[(idx + 1) % WORKOUT_ORDER.length];
  }

  function openEntryEditor(key) {
    const todayK = dateKey();
    if (!key || key >= todayK) {
      showToast('Só dá para editar dias anteriores a hoje.', 'info');
      return;
    }
    const raw = state.history[key];
    const existing = raw && entryHasProgress(raw) ? raw : null;
    const base = existing ? (WORKOUT_MAP[existing.workoutId] || WORKOUTS[0]) : suggestedWorkoutForDate(key);
    ui.entryDraft = {
      date: key,
      workoutId: base.id,
      durationMin: existing ? Math.round(((existing.durationSec || 0) / 60) * 100) / 100 : 45,
      cardioMin: existing ? Math.round(((existing.cardioSec || 0) / 60) * 100) / 100 : 0,
      weights: existing && existing.weights ? { ...cleanWeights(existing.weights) } : {},
      reps: existing ? cleanReps(existing.reps, base.id) : {},
      existed: !!existing,
      existedManual: !!(existing && existing.manual)
    };
    openSheet({ type: 'entry', date: key });
  }

  function chooseEntryWorkout(workoutId) {
    const d = ui.entryDraft;
    if (!d || !WORKOUT_MAP[workoutId]) return;
    syncEntryDraftFromDOM();
    d.workoutId = workoutId;
    renderSheet({ preserveFocusKey: `entry-workout-${workoutId}` });
  }

  function syncEntryDraftFromDOM() {
    const d = ui.entryDraft;
    if (!d || !ui.sheet || ui.sheet.type !== 'entry') return;
    const sheetEl = $('.sheet');
    if (!sheetEl) return;
    const dur = sheetEl.querySelector('[data-entry-duration]');
    if (dur) {
      const v = parseMinutesInput(dur.value);
      dur.classList.toggle('is-invalid', v == null);
      if (v != null) d.durationMin = v;
    }
    const car = sheetEl.querySelector('[data-entry-cardio]');
    if (car) {
      const v = parseMinutesInput(car.value);
      car.classList.toggle('is-invalid', v == null);
      if (v != null) d.cardioMin = v;
    }
    sheetEl.querySelectorAll('[data-entry-weight]').forEach(input => {
      const exId = input.dataset.entryWeight;
      const res = parseWeightInput(input.value);
      input.classList.toggle('is-invalid', !!res.invalid);
      if (res.invalid) return;
      if (res.empty) delete d.weights[exId];
      else d.weights[exId] = res.value;
    });
    if (!d.reps || typeof d.reps !== 'object') d.reps = {};
    sheetEl.querySelectorAll('[data-entry-reps]').forEach(input => {
      const exId = input.dataset.entryReps;
      const res = parseRepsInput(input.value);
      input.classList.toggle('is-invalid', !!res.invalid);
      if (res.invalid) return;
      if (res.empty) delete d.reps[exId];
      else d.reps[exId] = res.value;
    });
  }

  function saveEntryFromDraft() {
    const d = ui.entryDraft;
    if (!d) return;
    syncEntryDraftFromDOM();
    const sheetEl = $('.sheet');
    if (sheetEl && sheetEl.querySelector('.is-invalid')) {
      showToast('Confira os valores destacados (minutos, kg e repetições).', 'info');
      return;
    }
    const w = WORKOUT_MAP[d.workoutId] || WORKOUTS[0];
    const totalSets = w.exercises.reduce((a, ex) => a + ex.sets, 0);
    const weights = {};
    w.exercises.forEach(ex => {
      const val = weightValue(d.weights, ex.id);
      if (val != null) weights[ex.id] = val;
    });
    const reps = cleanReps(d.reps, w.id);
    const durationSec = Math.round(clamp(d.durationMin || 0, 0, MANUAL_MIN_MAX) * 60);
    const cardioSec = Math.round(clamp(d.cardioMin || 0, 0, MANUAL_MIN_MAX) * 60);
    if (!(durationSec > 0) && !(cardioSec > 0) && !Object.keys(weights).length && !Object.keys(reps).length) {
      showToast('Informe ao menos duração, cardio, carga ou repetições.', 'info');
      return;
    }
    stopAlarm();
    state.history[d.date] = {
      date: d.date,
      workoutId: w.id,
      durationSec,
      doneSets: totalSets,
      totalSets,
      cardioSec,
      cardioTargetMin: cardioSec > 0 ? clamp(Math.round(cardioSec / 60), 1, MANUAL_MIN_MAX) : CARDIO_DEFAULT,
      weights,
      reps,
      complete: true,
      finishedAt: new Date(`${d.date}T12:00:00`).getTime(),
      updatedAt: Date.now(),
      manual: true
    };
    saveState();
    const dateLabel = d.date.split('-').reverse().join('/');
    ui.entryDraft = null;
    closeSheet({ restoreFocus: false });
    render();
    showToast(`Treino ${w.id} salvo em ${dateLabel}.`, 'check');
  }

  function requestDeleteEntry() {
    const d = ui.entryDraft;
    if (!d) return;
    openSheet({
      type: 'confirm',
      icon: 'trash',
      title: 'Remover registro?',
      message: `O treino manual de ${entryDayLabel(d.date)} será apagado do calendário e do resumo.`,
      confirmLabel: 'Remover',
      cancelLabel: 'Manter',
      danger: true,
      action: { name: 'delete-entry', date: d.date }
    });
  }

  function entrySheetHTML() {
    const d = ui.entryDraft;
    if (!d) return null;
    const w = WORKOUT_MAP[d.workoutId] || WORKOUTS[0];
    const workoutBtns = WORKOUTS.map(x => `<button type="button" class="entry-workout ${x.id === w.id ? 'is-active' : ''}" data-action="entry-workout" data-workout="${x.id}" data-focus-key="entry-workout-${x.id}" aria-pressed="${x.id === w.id}" aria-label="Treino ${x.id}">${x.id}</button>`).join('');
    const weightRows = w.exercises.map(ex => {
      const val = weightValue(d.weights, ex.id);
      const repsVal = repsInputValue(d.reps && d.reps[ex.id]);
      return `<div class="entry-load-row">
        <span class="entry-load-name">${esc(ex.name)}</span>
        <span class="entry-load-fields">
          <label class="load-field entry-load-field entry-weight-field">
            <input type="text" class="load-input" inputmode="decimal" autocomplete="off" enterkeyhint="next" data-entry-weight="${ex.id}" value="${val != null ? fmtKgNum(val) : ''}" placeholder="0" aria-label="Carga em kg em ${esc(ex.name)}">
            <span class="load-unit" aria-hidden="true">kg</span>
          </label>
          <label class="load-field entry-load-field entry-reps-field">
            <input type="text" class="load-input" inputmode="numeric" autocomplete="off" enterkeyhint="next" data-entry-reps="${ex.id}" value="${esc(repsVal)}" placeholder="${ex.sets} reps" aria-label="Repetições por série em ${esc(ex.name)} (ex.: ${ex.sets} valores separados por vírgula)">
            <span class="load-unit" aria-hidden="true">reps</span>
          </label>
        </span>
      </div>`;
    }).join('');
    const replaceNote = d.existed && !d.existedManual
      ? `<p class="entry-warn">${ic('info')} Este dia já tem um registro do app. Salvar aqui substitui o dia por um registro editado à mão.</p>`
      : '';
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <p class="kicker">Registro retroativo</p>
          <h2 class="sheet-title" id="sheetTitle">${d.existed ? 'Editar treino' : 'Adicionar treino'}</h2>
        </div>
        ${closeButtonHTML()}
      </div>
      <p class="sheet-sub">${esc(cap(entryDayLabel(d.date)))} · preencha o que lembrar. O treino entra no calendário e no resumo como concluído.</p>
      ${replaceNote}
      <div class="entry-block">
        <p class="entry-label">Treino</p>
        <div class="entry-workouts" role="group" aria-label="Treino do dia">${workoutBtns}</div>
        <p class="entry-workout-name">${esc(w.name)} · ${plural(w.exercises.length, 'exercício', 'exercícios')} · ${w.exercises.reduce((a, ex) => a + ex.sets, 0)} séries</p>
      </div>
      <div class="entry-grid">
        <label class="entry-field"><span>Duração (min)</span><input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" data-entry-duration value="${fmtKgNum(d.durationMin)}" placeholder="45" aria-label="Duração do treino em minutos"><em>min</em></label>
        <label class="entry-field"><span>Cardio (min)</span><input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" data-entry-cardio value="${d.cardioMin > 0 ? fmtKgNum(d.cardioMin) : ''}" placeholder="0" aria-label="Cardio em minutos"><em>min</em></label>
      </div>
      <div class="entry-block">
        <p class="entry-label">Cargas e repetições <small>opcional · kg · reps por série</small></p>
        <div class="entry-loads">${weightRows}</div>
      </div>
      <div class="entry-actions">
        <button type="button" class="primary-btn" data-action="save-entry" data-focus-key="save-entry">${ic('check')} ${d.existed ? 'Salvar alterações' : 'Adicionar ao calendário'}</button>
        ${d.existedManual ? `<button type="button" class="ghost-btn" data-action="delete-entry" data-focus-key="delete-entry">${ic('trash')} Remover registro</button>` : ''}
        <button type="button" class="ghost-btn" data-action="close-sheet" data-focus-key="entry-cancel">Cancelar</button>
      </div>`;
  }

  // -------------------------------------------------------------------------
  // Renderização: topo, abas, mini dock
  // -------------------------------------------------------------------------
  const TABS = [
    { id: 'workout', label: 'Treino', icon: 'dumbbell' },
    { id: 'calendar', label: 'Calendário', icon: 'calendar' },
    { id: 'settings', label: 'Ajustes', icon: 'sliders' }
  ];

  function topbarHTML() {
    const now = new Date();
    return `<header class="topbar">
      <div class="brand-copy">
        <p class="eyebrow topbar-date" data-today-label>${esc(cap(longDate(now)))}</p>
        <h1 class="brand-title" aria-label="Lock in bitch. We're getting hot!">
          <span>Lock in bitch.</span>
          <em>We're getting hot!</em>
        </h1>
      </div>
      <button type="button" class="app-art-btn" data-action="open-about" aria-label="Sobre o app e como instalar na tela de início" data-focus-key="open-about">
        <img src="assets/art.webp" width="557" height="1174" alt="">
      </button>
    </header>`;
  }

  function renderTabbar() {
    const root = $('#tabbar');
    if (!root) return;
    root.innerHTML = TABS.map(tab => `<button type="button" class="tab-btn ${ui.tab === tab.id ? 'is-active' : ''}" data-action="set-tab" data-tab="${tab.id}" data-focus-key="tab-${tab.id}" ${ui.tab === tab.id ? 'aria-current="page"' : ''}>
      ${ic(tab.icon)}<span>${tab.label}</span>
    </button>`).join('');
  }

  function renderMiniDock() {
    const dock = $('#miniDock');
    if (!dock) return;
    const s = state.session;
    const eligible = s && !s.finished && ui.tab === 'workout' && (s.timer.running || s.timer.accumulatedMs > 0);
    if (!eligible) {
      dock.innerHTML = '';
      dock.classList.remove('is-visible');
      dock.setAttribute('aria-hidden', 'true');
      dock.inert = true;
      return;
    }
    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    const stats = sessionStats(s);
    dock.innerHTML = `<span class="mini-letter" aria-hidden="true">${w.id}</span>
      <div class="mini-copy"><span>Tempo de sessão</span><strong data-timer="session-mini">${fmtLongClock(stats.durationMs)}</strong></div>
      <div class="mini-progress"><strong>${stats.doneSets}/${stats.totalSets}</strong>séries</div>
      <button type="button" class="mini-toggle" data-action="toggle-session-timer" data-focus-key="mini-toggle" aria-label="${s.timer.running ? 'Pausar' : 'Continuar'} tempo da sessão">${ic(s.timer.running ? 'pause' : 'play')}</button>`;
    updateDockVisibility();
  }

  function updateDockVisibility() {
    const dock = $('#miniDock');
    if (!dock) return;
    const s = state.session;
    const hasContent = dock.innerHTML.trim().length > 0;
    const card = $('#sessionCard');
    let past = false;
    if (card) {
      const rect = card.getBoundingClientRect();
      past = rect.bottom < Math.max(64, window.innerHeight * 0.13);
    }
    const visible = !!(hasContent && s && !s.finished && ui.tab === 'workout' && !ui.sheet && past && (s.timer.running || s.timer.accumulatedMs > 0));
    dock.classList.toggle('is-visible', visible);
    dock.setAttribute('aria-hidden', visible ? 'false' : 'true');
    dock.inert = !visible;
    lastScrollDock = visible;
  }

  // -------------------------------------------------------------------------
  // Renderização: aba Treino
  // -------------------------------------------------------------------------
  function sessionCardHTML() {
    const s = state.session;
    const w = getWorkout();
    const stats = sessionStats(s);
    const doneSets = stats.doneSets;
    const totalSets = stats.totalSets;
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
    const started = s.timer.running || s.timer.accumulatedMs > 0 || s.started;
    let note;
    if (s.finished) {
      note = `Concluído às ${timeOfDay(s.finishedAt || Date.now())} · salvo no calendário`;
    } else if (s.timer.running) {
      note = doneSets >= totalSets && totalSets > 0 ? 'Séries completas — conclua quando quiser.' : 'Sessão em andamento. Foco!';
    } else if (started) {
      note = 'Sessão pausada. Toque no play para continuar.';
    } else {
      note = 'Toque no play para começar o tempo da sessão.';
    }
    return `<section class="card session-card ${s.finished ? 'is-finished' : ''}" id="sessionCard" aria-label="Resumo da sessão de hoje">
      <span class="session-glow" aria-hidden="true"></span>
      <div class="session-top">
        <div>
          <p class="kicker">Treino de hoje</p>
          <div class="session-title-row">
            <span class="letter-tile" aria-hidden="true">${w.id}</span>
            <div>
              <h2 class="session-title">${w.name} <span class="session-letter-word">· Treino ${w.id}</span></h2>
              <p class="session-meta">${plural(w.exercises.length, 'exercício', 'exercícios')} · ${totalSets} séries</p>
            </div>
          </div>
        </div>
        <button type="button" class="chip-btn" data-action="open-workout-picker" data-focus-key="open-picker" aria-label="Trocar o treino de hoje">Trocar ${ic('chevron-down')}</button>
      </div>
      <div class="session-timer-row">
        <div class="session-timer-copy">
          <p class="timer-caption">${ic('timer')} Tempo total da sessão</p>
          <div class="session-clock" data-timer="session">${fmtLongClock(stats.durationMs)}</div>
          <p class="timer-note">${esc(note)}</p>
        </div>
        ${s.finished
          ? `<div class="done-seal"><span class="seal-ring">${ic('check')}</span><span>Feito</span></div>`
          : `<div class="session-controls">
              ${started ? `<button type="button" class="round-btn ghost" data-action="reset-session" data-focus-key="reset-session" aria-label="Reiniciar sessão de hoje">${ic('reset')}</button>` : ''}
              <button type="button" class="round-btn primary ${s.timer.running ? 'is-playing' : ''}" data-action="toggle-session-timer" data-focus-key="session-toggle" aria-label="${s.timer.running ? 'Pausar' : started ? 'Continuar' : 'Iniciar'} tempo da sessão">${ic(s.timer.running ? 'pause' : 'play')}</button>
            </div>`}
      </div>
      <div class="session-progress">
        <div class="progress-head"><span>Progresso do treino</span><strong>${doneSets} de ${totalSets} séries</strong></div>
        <div class="progress-track" role="progressbar" aria-label="Séries concluídas" aria-valuemin="0" aria-valuemax="${totalSets}" aria-valuenow="${doneSets}">
          <span class="progress-fill" style="width:${pct}%" data-session-progress></span>
        </div>
      </div>
    </section>`;
  }

  function setHTML(ex, st, set, i) {
    const s = state.session;
    const locked = s.finished;
    const targetMs = ex.restSec * 1000;
    const now = Date.now();
    const elapsed = Math.min(timerElapsed(set.rest, now), targetMs);
    const ready = elapsed >= targetMs;
    const pct = Math.min(100, (elapsed / targetMs) * 100);
    const restState = ready ? 'ready' : set.rest.running ? 'running' : elapsed > 0 ? 'paused' : 'idle';
    const alarming = !!(ready && alarm && alarm.kind === 'rest' && alarm.exId === ex.id && alarm.setId === i);
    const stateLabel = ready ? (alarming ? 'Toque para parar' : 'Pronto') : set.rest.running ? 'Descansando' : elapsed > 0 ? 'Pausado' : `Meta ${ex.restSec}s`;
    const dis = locked ? 'disabled' : '';
    return `<div class="set-card ${set.done ? 'is-done' : ''} ${restState === 'running' ? 'is-resting' : ''} ${restState === 'ready' ? 'is-ready' : ''} ${alarming ? 'is-alarming' : ''}">
      <div class="set-main">
        <button type="button" class="set-check ${set.done ? 'done' : ''}" data-action="toggle-set" data-ex="${ex.id}" data-set="${i}" data-focus-key="set-${ex.id}-${i}" aria-pressed="${set.done}" aria-label="${set.done ? 'Desmarcar' : 'Concluir'} série ${i + 1}" ${dis}>${set.done ? ic('check') : i + 1}</button>
        <div class="set-info">
          <span class="set-name">Série ${i + 1}</span>
          <span class="set-sub">${set.done ? `Concluída${set.reps != null ? ` · ${set.reps} reps` : ''}` : set.reps != null ? `${set.reps} reps escolhidas` : 'Escolha as reps e conclua'}</span>
        </div>
        <button type="button" class="reps-btn ${set.reps == null ? 'is-empty' : ''}" data-action="open-reps" data-ex="${ex.id}" data-set="${i}" data-focus-key="reps-${ex.id}-${i}" aria-label="Selecionar repetições da série ${i + 1}${set.reps != null ? `, atualmente ${set.reps}` : ''}" ${dis}>
          <span class="reps-number" data-reps-num>${set.reps != null ? set.reps : '–'}</span><span class="reps-word">reps</span>${ic('chevron-down')}
        </button>
      </div>
      <div class="rest-strip ${alarming ? 'is-alarming' : ''}" data-rest-state="${restState}" data-ex="${ex.id}" data-set="${i}">
        <span class="rest-icon" aria-hidden="true">${ic('timer')}</span>
        <div class="rest-main">
          <div class="rest-line"><span class="rest-label">Descanso</span><span class="rest-state" data-rest-state-label>${stateLabel}</span></div>
          <div class="rest-track" role="progressbar" aria-label="Descanso da série ${i + 1}" aria-valuemin="0" aria-valuemax="${ex.restSec}" aria-valuenow="${Math.min(ex.restSec, Math.floor(elapsed / 1000))}" data-rest-track><span data-rest-bar style="width:${pct}%"></span></div>
        </div>
        <span class="rest-time" data-rest-time data-t="${fmtLongClock(elapsed)}">${fmtLongClock(elapsed)} <small>/ ${fmtClock(targetMs)}</small></span>
        <div class="rest-actions">
          ${elapsed > 0 ? `<button type="button" class="icon-action" data-action="reset-rest" data-ex="${ex.id}" data-set="${i}" data-focus-key="reset-rest-${ex.id}-${i}" aria-label="Zerar descanso da série ${i + 1}" ${dis}>${ic('reset')}</button>` : ''}
          <button type="button" class="rest-toggle" data-action="toggle-rest" data-ex="${ex.id}" data-set="${i}" data-focus-key="rest-${ex.id}-${i}" aria-label="${set.rest.running ? 'Pausar' : 'Iniciar'} descanso da série ${i + 1}" aria-pressed="${set.rest.running}" ${dis}>${ic(set.rest.running ? 'pause' : 'play')}</button>
        </div>
      </div>
    </div>`;
  }

  function exerciseHTML(ex) {
    const s = state.session;
    const st = s.exercises[ex.id];
    if (!st) return '';
    const disp = exerciseDisplay(ex);
    const doneCount = st.sets.filter(x => x.done).length;
    const allDone = doneCount === ex.sets;
    const expanded = ui.expanded.has(ex.id);
    const locked = s.finished;
    const dis = locked ? 'disabled' : '';
    const load = weightValue(s.weights, ex.id);
    const lastLoad = lastWeightFor(ex.id, s.date || dateKey());
    const loadHint = lastLoad != null ? `Última vez: ${fmtKg(lastLoad)}` : 'Sem registro anterior';
    const loadHTML = `<div class="load-row ${locked ? 'is-locked' : ''}">
        <div class="load-copy">
          <span class="load-label">${ic('dumbbell')} Carga de hoje</span>
          <span class="load-hint">${esc(loadHint)}</span>
        </div>
        <label class="load-field">
          <input type="text" class="load-input" inputmode="decimal" autocomplete="off" enterkeyhint="done" data-load-input="${ex.id}" value="${load != null ? fmtKgNum(load) : ''}" placeholder="0" aria-label="Carga em quilogramas no exercício ${esc(disp.name)}" ${dis}>
          <span class="load-unit" aria-hidden="true">kg</span>
        </label>
      </div>`;
    const swapHTML = ex.alt ? `<div class="swap-row">
        <span class="swap-label">Ou substitua por</span>
        <div class="swap-options" role="group" aria-label="Variação do exercício">
          <button type="button" class="swap-btn ${!disp.altActive ? 'is-active' : ''}" data-action="choose-variant" data-ex="${ex.id}" data-variant="main" data-focus-key="swap-main-${ex.id}" aria-pressed="${!disp.altActive}" ${dis}>${esc(ex.name)}</button>
          <button type="button" class="swap-btn ${disp.altActive ? 'is-active' : ''}" data-action="choose-variant" data-ex="${ex.id}" data-variant="alt" data-focus-key="swap-alt-${ex.id}" aria-pressed="${disp.altActive}" ${dis}>${esc(ex.alt.name)}</button>
        </div>
      </div>` : '';
    return `<article class="exercise card ${expanded ? 'is-open' : ''} ${allDone ? 'is-done' : ''}" data-card-ex="${ex.id}">
      <button type="button" class="ex-head" data-action="toggle-exercise" data-ex="${ex.id}" data-focus-key="ex-toggle-${ex.id}" aria-expanded="${expanded}" aria-controls="ex-body-${ex.id}">
        <img class="ex-thumb" src="${disp.image}" alt="" width="56" height="72" loading="lazy">
        <span class="ex-head-copy">
          <span class="ex-name">${esc(disp.name)}</span>
          <span class="ex-meta" data-ex-meta="${ex.id}">${esc(exerciseMetaText(ex, load))}</span>
          <span class="ex-progress-dots" aria-hidden="true">${st.sets.map(x => `<span class="dot ${x.done ? 'on' : ''}"></span>`).join('')}</span>
        </span>
        <span class="ex-side">
          <span class="ex-frac ${allDone ? 'done' : ''}">${allDone ? ic('check') : `${doneCount}/${ex.sets}`}</span>
          <span class="ex-chev">${ic('chevron-down')}</span>
        </span>
      </button>
      ${expanded ? `<div class="ex-body ${locked ? 'is-locked' : ''}" id="ex-body-${ex.id}">
        ${loadHTML}
        ${swapHTML}
        <div class="sets-list">${st.sets.map((set, i) => setHTML(ex, st, set, i)).join('')}</div>
        ${allDone ? `<p class="ex-complete-note">${ic('check')} Exercício completo — pode ir para o próximo.</p>` : ''}
      </div>` : ''}
    </article>`;
  }

  function cardioCardHTML() {
    const s = state.session;
    const c = s.cardio;
    const locked = s.finished;
    const now = Date.now();
    const targetMs = c.targetMin * 60000;
    const elapsed = Math.min(timerElapsed(c.timer, now), targetMs);
    const progress = clamp(elapsed / targetMs, 0, 1);
    const C = 2 * Math.PI * 52;
    const canChangePreset = !locked && !c.completed && !c.timer.running && timerElapsed(c.timer, now) <= 0;
    let caption;
    if (c.completed) caption = elapsed >= targetMs ? 'meta batida' : 'concluído';
    else if (elapsed <= 0) caption = `de ${fmtClock(targetMs)}`;
    else caption = `faltam ${fmtClock(targetMs - elapsed)}`;
    let status;
    if (c.completed) status = `<span class="cardio-status is-done">${ic('check')} Cardio concluído · ${fmtCardioStat(elapsed / 1000)}</span>`;
    else if (c.timer.running) status = `<p class="cardio-status">Stopwatch rodando · alvo de ${c.targetMin} min</p>`;
    else if (elapsed > 0) status = `<p class="cardio-status">Cardio pausado · alvo de ${c.targetMin} min</p>`;
    else status = `<p class="cardio-status">Escolha o tempo e comece depois da musculação.</p>`;
    const presets = CARDIO_PRESETS.map(min => `<button type="button" class="preset-chip ${c.targetMin === min ? 'is-active' : ''}" data-action="set-cardio-preset" data-min="${min}" data-focus-key="preset-${min}" aria-pressed="${c.targetMin === min}" ${canChangePreset ? '' : 'disabled'}>${min}<small>min</small></button>`).join('');
    return `<section class="card cardio-card ${locked ? 'is-locked' : ''} ${alarm && alarm.kind === 'cardio' ? 'is-alarming' : ''}" aria-label="Cardio depois da musculação">
      <div class="cardio-head">
        <span class="head-icon" aria-hidden="true">${ic('heart')}</span>
        <div class="cardio-head-copy">
          <p class="kicker">Cardio</p>
          <h2 class="cardio-title">Depois da musculação</h2>
        </div>
        <span class="cardio-tag">Stopwatch</span>
      </div>
      <div class="preset-row" role="group" aria-label="Tempo do cardio">${presets}</div>
      <div class="cardio-main">
        <div class="cardio-ring ${c.completed ? 'is-complete' : ''}">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id="cardioRingGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f29abf"/><stop offset="0.55" stop-color="#d4548b"/><stop offset="1" stop-color="#b9326d"/></linearGradient>
              <linearGradient id="cardioDoneGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8bd0ad"/><stop offset="1" stop-color="#2f8f63"/></linearGradient>
            </defs>
            <circle class="ring-bg" cx="60" cy="60" r="52"></circle>
            <circle class="ring-fill" cx="60" cy="60" r="52" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C * (1 - progress)).toFixed(2)}" data-cardio-ring></circle>
          </svg>
          <div class="ring-center">
            <span class="ring-time" data-cardio-time>${fmtClock(elapsed)}</span>
            <span class="ring-caption" data-cardio-remaining>${caption}</span>
          </div>
        </div>
        ${status}
      </div>
      <div class="cardio-controls">
        ${c.completed
          ? `<button type="button" class="primary-btn subtle" disabled>${ic('check')} Cardio concluído</button>`
          : `<button type="button" class="primary-btn subtle" data-action="toggle-cardio" data-focus-key="cardio-toggle" ${locked ? 'disabled' : ''}>${ic(c.timer.running ? 'pause' : 'play')} ${c.timer.running ? 'Pausar' : elapsed > 0 ? 'Continuar' : 'Iniciar cardio'}</button>`}
        ${(!c.completed) ? `<button type="button" class="ghost-btn" data-action="finish-cardio-early" data-focus-key="finish-cardio-early" ${(locked || elapsed < 1000) ? 'disabled' : ''}>Concluir</button>` : ''}
        <button type="button" class="icon-round-btn" data-action="reset-cardio" data-focus-key="reset-cardio" aria-label="Zerar cardio" ${(locked || (!c.completed && elapsed <= 0)) ? 'disabled' : ''}>${ic('reset')}</button>
      </div>
    </section>`;
  }

  function finishCardHTML(stats) {
    const s = state.session;
    const w = getWorkout();
    if (s.finished) {
      return `<section class="card finish-card is-done" id="finishCard" aria-label="Treino concluído">
        <span class="finish-spark" aria-hidden="true">${ic('sparkles')}</span>
        <div class="finish-row">
          <div class="finish-copy">
            <p class="kicker">Treino concluído</p>
            <h2 class="finish-title">Mandou bem.</h2>
            <p class="finish-sub">O Treino ${w.id} está salvo no calendário de hoje. Agora é só recuperar.</p>
            <div class="finish-stats">
              <span class="finish-stat">${ic('timer')} ${fmtLongClock(stats.durationMs)}</span>
              <span class="finish-stat">${ic('dumbbell')} ${stats.doneSets}/${stats.totalSets} séries</span>
              <span class="finish-stat">${ic('heart')} ${stats.cardioSec > 0 ? fmtCardioStat(stats.cardioSec) : 'sem cardio'}</span>
            </div>
          </div>
          <div class="finish-art"><img src="assets/art.webp" alt="" width="63" height="133"></div>
        </div>
        <div class="finish-actions">
          <button type="button" class="primary-btn" data-action="go-calendar" data-focus-key="finish-go-calendar">${ic('calendar')} Ver no calendário</button>
          <button type="button" class="ghost-btn" data-action="open-workout-picker" data-focus-key="finish-retry">${ic('reset')} Treinar novamente</button>
        </div>
      </section>`;
    }
    return `<section class="card finish-card" id="finishCard" aria-label="Concluir treino">
      <div class="finish-row">
        <div class="finish-copy">
          <p class="kicker">Fim do treino</p>
          <h2 class="finish-title">Fechou o treino?</h2>
          <p class="finish-sub">Conclua para salvar a duração, as séries e o cardio de hoje no calendário.</p>
        </div>
        <div class="finish-art"><img src="assets/art.webp" alt="" width="63" height="133"></div>
      </div>
      <div class="finish-actions">
        <button type="button" class="primary-btn" data-action="finish-session" data-focus-key="finish-session">${ic('check')} Concluir treino</button>
      </div>
    </section>`;
  }

  function workoutTabHTML() {
    const s = state.session;
    const w = getWorkout();
    const stats = sessionStats(s);
    const completedEx = w.exercises.filter(ex => s.exercises[ex.id] && s.exercises[ex.id].sets.every(x => x.done)).length;
    return `<div class="tab-workout">
      ${sessionCardHTML()}
      <div class="section-head">
        <div><p class="kicker">Musculação</p><h2 class="section-title">Seu treino</h2></div>
        <span class="count-pill">${completedEx} de ${w.exercises.length} feitos</span>
      </div>
      <div class="exercise-list">
        ${w.exercises.map(exerciseHTML).join('')}
      </div>
      ${cardioCardHTML()}
      ${finishCardHTML(stats)}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // Renderização: aba Calendário
  // -------------------------------------------------------------------------
  function weekStripHTML(week, selectedK, todayK) {
    return `<div class="week-days" role="group" aria-label="Dias da semana">
      ${week.map((d, idx) => {
        const k = dateKey(d);
        const entry = getDayEntry(k);
        const active = !!entry;
        const isToday = k === todayK;
        const isSelected = k === selectedK;
        const isFuture = k > todayK;
        const letter = active ? entry.workoutId : '';
        const aria = `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}${active ? `, treino ${letter} registrado` : ', sem treino registrado'}`;
        return `<button type="button" class="day-cell ${isSelected ? 'is-selected' : ''} ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''} ${active ? 'has-workout' : ''}" data-action="select-day" data-date="${k}" data-focus-key="day-${k}" aria-label="${esc(aria)}" aria-pressed="${isSelected}">
          <span class="day-name" aria-hidden="true">${WEEK_INITIALS[d.getDay()]}</span>
          <span class="day-number" aria-hidden="true">${d.getDate()}</span>
          <span class="day-marker" aria-hidden="true">${active ? `<span class="day-letter">${letter}</span>` : `<span class="day-dot"></span>`}</span>
        </button>`;
      }).join('')}
    </div>`;
  }

  function dayDetailHTML(key, todayK) {
    const d = parseDateKey(key);
    const label = cap(longDate(d));
    const entry = getDayEntry(key);
    if (entry) {
      const w = WORKOUT_MAP[entry.workoutId] || WORKOUTS[0];
      const isToday = key === todayK;
      const live = entry.live || (isToday && state.session && state.session.date === key && !state.session.finished);
      const status = entry.complete ? 'Concluído' : live ? 'Em andamento' : 'Parcial';
      const loads = entryWeightsList(entry);
      const repsList = entryRepsList(entry);
      const editable = key < todayK;
      return `<section class="card day-detail has-session" aria-label="Treino de ${esc(label)}">
        <div class="detail-head">
          <div class="detail-letter" aria-hidden="true">${entry.workoutId}</div>
          <div class="detail-title">
            <p class="kicker">${esc(label)}${entry.manual ? ` <span class="manual-tag">Manual</span>` : ''}</p>
            <h3>${w.name} · Treino ${entry.workoutId}</h3>
          </div>
          <span class="status-badge ${entry.complete ? 'done' : ''}">${entry.complete ? ic('check') : ''}${status}</span>
        </div>
        <div class="detail-stats">
          <div><span class="stat-label">Duração</span><strong>${fmtLongClock((entry.durationSec || 0) * 1000)}</strong></div>
          <div><span class="stat-label">Séries</span><strong>${entry.doneSets}<small>/${entry.totalSets}</small></strong></div>
          <div><span class="stat-label">Cardio</span><strong>${entry.cardioSec > 0 ? fmtCardioStat(entry.cardioSec) : '—'}</strong></div>
        </div>
        ${loads.length ? `<div class="detail-loads">
          <span class="stat-label">Cargas registradas</span>
          <div class="load-chips">${loads.map(l => `<span class="load-chip"><span>${esc(l.name)}</span><strong>${fmtKg(l.value)}</strong></span>`).join('')}</div>
        </div>` : ''}
        ${repsList.length ? `<div class="detail-loads detail-reps">
          <span class="stat-label">Repetições por série</span>
          <div class="load-chips">${repsList.map(r => `<span class="load-chip reps-chip"><span>${esc(r.name)}</span><strong>${r.sets.join(' · ')}</strong><small>reps</small></span>`).join('')}</div>
        </div>` : ''}
        <p class="detail-foot">${ic('dumbbell')} ${plural(w.exercises.length, 'exercício', 'exercícios')} no treino ${entry.workoutId}${entry.cardioSec > 0 ? ` · cardio ${fmtCardioStat(entry.cardioSec)}` : ''}</p>
        ${editable ? `<div class="detail-actions">
          <button type="button" class="soft-btn" data-action="open-entry-editor" data-date="${key}" data-focus-key="edit-entry-${key}">${ic('edit')} Editar registro</button>
        </div>` : ''}
      </section>`;
    }
    const isFuture = key > todayK;
    const isToday = key === todayK;
    const title = isFuture ? 'Ainda vem aí.' : isToday ? 'Hoje está em aberto.' : 'Dia sem registro.';
    const copy = isFuture
      ? 'Quando o dia chegar, seu treino e seu registro aparecem aqui.'
      : isToday
        ? 'Seu treino de hoje ainda não foi registrado. Bora começar?'
        : 'Sem treino registrado neste dia. Você pode adicionar um treino retroativo para completar seu histórico.';
    const action = isToday ? `<button type="button" class="soft-btn accent" data-action="go-workout" data-focus-key="empty-go-workout">${ic('play')} Ir para o treino</button>` : '';
    const pastAction = key < todayK ? `<button type="button" class="soft-btn accent" data-action="open-entry-editor" data-date="${key}" data-focus-key="add-entry-${key}">${ic('plus')} Adicionar treino</button>` : '';
    return `<section class="card day-detail is-empty" aria-label="${esc(label)}">
      <div class="empty-copy">
        <p class="kicker">${esc(label)}</p>
        <h3>${title}</h3>
        <p>${copy}</p>
        ${action}${pastAction}
      </div>
      <img class="empty-art" src="assets/art.webp" alt="" width="59" height="124" loading="lazy">
    </section>`;
  }

  function weekSessionsHTML(week, selectedK) {
    const rows = week.map(d => { const k = dateKey(d); const entry = getDayEntry(k); return entry ? { d, k, entry } : null; }).filter(Boolean);
    if (!rows.length) return '';
    const list = rows.map(({ d, k, entry }) => {
      const w = WORKOUT_MAP[entry.workoutId] || WORKOUTS[0];
      const bits = [fmtLongClock((entry.durationSec || 0) * 1000), `${entry.doneSets}/${entry.totalSets} séries`];
      if (entry.cardioSec > 0) bits.push(`cardio ${fmtCardioStat(entry.cardioSec)}`);
      return `<button type="button" class="session-row ${k === selectedK ? 'is-selected' : ''}" data-action="select-day" data-date="${k}" data-scroll-detail="1" data-focus-key="row-${k}" aria-label="Ver detalhes de ${esc(longDate(d))}, treino ${entry.workoutId}">
        <span class="row-date" aria-hidden="true"><span>${WEEKDAYS_SHORT[d.getDay()]}</span><strong>${d.getDate()}</strong></span>
        <span class="row-letter" aria-hidden="true">${entry.workoutId}</span>
        <span class="row-copy"><strong>Treino ${entry.workoutId} · ${w.name}</strong><span>${bits.join(' · ')}</span></span>
        <span class="row-status ${entry.complete ? 'done' : ''}" aria-hidden="true">${ic(entry.complete ? 'check' : 'timer')}</span>
      </button>`;
    }).join('');
    return `<section class="week-sessions" aria-label="Treinos da semana">
      <div class="section-head">
        <div><p class="kicker">Registros</p><h2 class="section-title small">Treinos da semana</h2></div>
        <span class="count-pill">${plural(rows.length, 'treino', 'treinos')}</span>
      </div>
      <div class="card session-list">${list}</div>
    </section>`;
  }

  // -------------------------------------------------------------------------
  // Resumo da aba Calendário (atualiza a cada treino/carga registrada)
  // -------------------------------------------------------------------------
  function weekShortRange(startDate) {
    const endDate = addDays(startDate, 6);
    const m1 = MONTHS[startDate.getMonth()].slice(0, 3);
    const m2 = MONTHS[endDate.getMonth()].slice(0, 3);
    if (startDate.getMonth() === endDate.getMonth()) {
      return `${startDate.getDate()}–${endDate.getDate()} ${m2}`;
    }
    return `${startDate.getDate()} ${m1}–${endDate.getDate()} ${m2}`;
  }

  function entryWeightsList(entry) {
    const w = WORKOUT_MAP[entry.workoutId] || WORKOUTS[0];
    const weights = entry.weights && typeof entry.weights === 'object' ? entry.weights : {};
    const list = [];
    w.exercises.forEach(ex => {
      const val = weightValue(weights, ex.id);
      if (val != null) list.push({ exId: ex.id, name: ex.name, value: val });
    });
    Object.keys(weights).forEach(exId => {
      if (list.some(x => x.exId === exId)) return;
      const val = weightValue(weights, exId);
      if (val != null) list.push({ exId, name: exerciseNameById(exId), value: val });
    });
    return list;
  }

  function historyEntriesUpTo(todayK) {
    const byDate = new Map();
    Object.keys(state.history || {}).forEach(k => {
      if (k > todayK) return;
      const e = getDayEntry(k);
      if (e && entryHasProgress(e)) byDate.set(k, e);
    });
    const todayEntry = getDayEntry(todayK);
    if (todayEntry && entryHasProgress(todayEntry)) byDate.set(todayK, todayEntry);
    else byDate.delete(todayK);
    return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  function computeTrainingSummary(todayK = dateKey()) {
    const today = parseDateKey(todayK);
    const entries = historyEntriesUpTo(todayK);
    const currentWeekStart = startOfWeek(today);
    const currentWeekStartK = dateKey(currentWeekStart);
    const firstWeekStart = entries.length ? startOfWeek(parseDateKey(entries[0].date)) : currentWeekStart;

    // Agrupa os treinos por semana (domingo a sábado)
    const weekMap = new Map();
    for (let ws = new Date(firstWeekStart); ws.getTime() <= currentWeekStart.getTime(); ws = addDays(ws, 7)) {
      weekMap.set(dateKey(ws), {
        startK: dateKey(ws),
        start: new Date(ws),
        entries: [],
        weightMax: {},
        repMax: {},
        totalDurationSec: 0,
        durationCount: 0
      });
    }
    entries.forEach(e => {
      const wsK = dateKey(startOfWeek(parseDateKey(e.date)));
      const wk = weekMap.get(wsK);
      if (!wk) return;
      wk.entries.push(e);
      const dur = Number(e.durationSec);
      // Tempo médio considera só treinos concluídos (parciais distorceriam a comparação)
      if (e.complete && Number.isFinite(dur) && dur > 0) {
        wk.totalDurationSec += dur;
        wk.durationCount += 1;
      }
      const wts = e.weights && typeof e.weights === 'object' ? e.weights : {};
      Object.keys(wts).forEach(exId => {
        const val = Number(wts[exId]);
        if (Number.isFinite(val) && val >= 0) {
          if (!(exId in wk.weightMax) || val > wk.weightMax[exId]) wk.weightMax[exId] = Math.round(val * 100) / 100;
        }
      });
      const reps = cleanReps(e.reps, e.workoutId);
      Object.keys(reps).forEach(exId => {
        const arr = reps[exId];
        if (!arr || !arr.length) return;
        const best = Math.max.apply(null, arr);
        if (!(exId in wk.repMax) || best > wk.repMax[exId]) wk.repMax[exId] = best;
      });
    });

    const weeks = Array.from(weekMap.values()).sort((a, b) => a.startK.localeCompare(b.startK));
    let faltas = 0;
    let closedWeeks = 0;
    const currentWeekEntryCount = entries.filter(e => dateKey(startOfWeek(parseDateKey(e.date))) === currentWeekStartK).length;
    weeks.forEach(wk => {
      if (wk.startK >= currentWeekStartK) return;
      closedWeeks += 1;
      faltas += Math.max(0, WEEKLY_GOAL - wk.entries.length);
    });

    // Melhorias: peso e repetições contra a melhor marca anterior do exercício;
    // tempo contra a média da semana imediatamente anterior (com treino).
    const bestBefore = {};
    const bestRepBefore = {};
    let prevAvgSec = null;
    const groups = [];
    weeks.forEach(wk => {
      const isCurrent = wk.startK === currentWeekStartK;
      const weightItems = [];
      Object.keys(wk.weightMax).sort().forEach(exId => {
        const val = wk.weightMax[exId];
        const prev = bestBefore[exId];
        if (prev != null && val > prev) {
          weightItems.push({
            exId,
            name: exerciseNameById(exId),
            from: prev,
            to: val,
            diff: Math.round((val - prev) * 100) / 100
          });
        }
        if (prev == null || val > prev) bestBefore[exId] = val;
      });
      const repItems = [];
      Object.keys(wk.repMax || {}).sort().forEach((exId, idx) => {
        const val = wk.repMax[exId];
        const prev = bestRepBefore[exId];
        if (prev != null && val > prev) {
          repItems.push({ exId, name: exerciseNameById(exId), from: prev, to: val, diff: val - prev, order: idx });
        }
        if (prev == null || val > prev) bestRepBefore[exId] = val;
      });
      repItems.sort((a, b) => (b.diff - a.diff) || (a.order - b.order));
      let timeItem = null;
      if (wk.durationCount > 0) {
        const avgSec = wk.totalDurationSec / wk.durationCount;
        if (prevAvgSec != null && avgSec < prevAvgSec) {
          timeItem = { fromSec: prevAvgSec, toSec: avgSec, diffSec: prevAvgSec - avgSec, sessions: wk.durationCount };
        }
        prevAvgSec = avgSec;
      } else {
        prevAvgSec = null;
      }
      if (weightItems.length || repItems.length || timeItem) {
        groups.push({
          startK: wk.startK,
          start: wk.start,
          isCurrent,
          weekCount: wk.entries.length,
          weightItems,
          repItems,
          timeItem
        });
      }
    });

    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const monthGoal = Math.round((WEEKLY_GOAL * daysInMonth) / 7);
    const monthPrefix = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}`;
    const monthDone = entries.filter(e => e.date.startsWith(monthPrefix)).length;

    return {
      total: entries.length,
      complete: entries.filter(e => e.complete).length,
      faltas,
      closedWeeks,
      currentWeekCount: currentWeekEntryCount,
      monthGoal,
      monthDone,
      monthRemaining: Math.max(0, monthGoal - monthDone),
      monthName: MONTHS[today.getMonth()],
      daysInMonth,
      groups: groups.slice().reverse(),
      firstDate: entries.length ? entries[0].date : null
    };
  }

  function summaryHTML() {
    const sum = computeTrainingSummary();
    const weekPips = Array.from({ length: WEEKLY_GOAL }, (_, i) => `<span class="sum-pip ${i < sum.currentWeekCount ? 'on' : ''}"></span>`).join('');
    let weekNote;
    if (sum.currentWeekCount >= WEEKLY_GOAL) {
      weekNote = sum.currentWeekCount === WEEKLY_GOAL
        ? 'Meta da semana batida!'
        : `Meta da semana batida — ${sum.currentWeekCount} treinos!`;
    } else {
      const left = WEEKLY_GOAL - sum.currentWeekCount;
      weekNote = `Faltam ${plural(left, 'treino', 'treinos')} para fechar a semana com ${WEEKLY_GOAL}.`;
    }
    const shownGroups = sum.groups.slice(0, SUMMARY_MAX_GROUPS);
    const hiddenGroups = Math.max(0, sum.groups.length - shownGroups.length);
    const groupsHTML = shownGroups.map(g => {
      const items = [];
      g.weightItems.forEach(it => {
        items.push(`<li class="imp-item">
          <span class="imp-tag weight">Peso</span>
          <span class="imp-copy"><strong>${esc(it.name)}</strong><span>${fmtKg(it.from)} → ${fmtKg(it.to)} <em>+${fmtKgNum(it.diff)} kg</em></span></span>
        </li>`);
      });
      (g.repItems || []).forEach(it => {
        items.push(`<li class="imp-item">
          <span class="imp-tag reps">Reps</span>
          <span class="imp-copy"><strong>${esc(it.name)}</strong><span>${it.from} → ${it.to} reps <em>+${plural(it.diff, 'rep', 'reps')}</em></span></span>
        </li>`);
      });
      if (g.timeItem) {
        const t = g.timeItem;
        items.push(`<li class="imp-item">
          <span class="imp-tag time">Tempo</span>
          <span class="imp-copy"><strong>Média das sessões</strong><span>${fmtLongClock(t.fromSec * 1000)} → ${fmtLongClock(t.toSec * 1000)} <em>−${fmtLongClock(t.diffSec * 1000)} mais rápido</em></span></span>
        </li>`);
      }
      const label = g.isCurrent ? 'Esta semana' : `Semana de ${weekShortRange(g.start)}`;
      return `<div class="imp-group ${g.isCurrent ? 'is-current' : ''}">
        <p class="imp-week"><strong>${esc(label)}</strong><span>${plural(g.weekCount, 'treino', 'treinos')}</span></p>
        <ul class="imp-list">${items.join('')}</ul>
      </div>`;
    }).join('');
    const emptyImprove = sum.groups.length === 0
      ? `<p class="imp-empty">${ic('sparkles')} ${sum.total === 0
          ? 'Seu resumo começa no primeiro treino. Registre carga (kg) e repetições nos exercícios para acompanhar melhorias de peso, reps e tempo.'
          : 'Ainda sem melhorias para comparar. Aumente a carga ou as repetições de um exercício, ou termine uma semana com média de tempo menor que a anterior.'}</p>`
      : '';
    const moreNote = hiddenGroups > 0
      ? `<p class="imp-more">+ ${plural(hiddenGroups, 'semana anterior com melhorias', 'semanas anteriores com melhorias')}</p>`
      : '';
    return `<section class="card summary-card" id="summaryCard" aria-label="Resumo dos seus treinos">
      <div class="summary-head">
        <span class="summary-icon" aria-hidden="true">${ic('bolt')}</span>
        <div>
          <p class="kicker">Resumo até agora</p>
          <h2 class="summary-title">Sua constância</h2>
        </div>
      </div>
      <div class="summary-stats">
        <div class="summary-stat">
          <span>Treinos feitos</span>
          <strong>${sum.total}</strong>
          <small>${sum.complete} concluídos</small>
        </div>
        <div class="summary-stat">
          <span>Faltas</span>
          <strong>${sum.faltas}</strong>
          <small>${sum.closedWeeks ? `em ${plural(sum.closedWeeks, 'semana fechada', 'semanas fechadas')}` : 'desde o 1º treino'}</small>
        </div>
        <div class="summary-stat">
          <span>Faltam no mês</span>
          <strong>${sum.monthRemaining}</strong>
          <small>${sum.monthDone} de ${sum.monthGoal} em ${sum.monthName}</small>
        </div>
      </div>
      <div class="summary-week">
        <div class="summary-week-head">
          <span>Esta semana</span>
          <strong>${sum.currentWeekCount}/${WEEKLY_GOAL} treinos</strong>
        </div>
        <div class="sum-pips" role="img" aria-label="${sum.currentWeekCount} de ${WEEKLY_GOAL} treinos nesta semana">${weekPips}</div>
        <p class="summary-week-note">${esc(weekNote)}</p>
      </div>
      <div class="summary-improve">
        <p class="summary-label">Melhorias por semana</p>
        ${groupsHTML}
        ${emptyImprove}
        ${moreNote}
      </div>
      <p class="summary-note">Metas: ${WEEKLY_GOAL} treinos por semana (domingo a sábado) e ${WEEKLY_GOAL} a cada 7 dias no mês (${sum.daysInMonth} dias ≈ ${sum.monthGoal}). Faltas = treinos abaixo de ${WEEKLY_GOAL} em semanas já encerradas. Peso e reps = melhor marca da semana acima da melhor marca anterior do exercício (maior carga em kg e maior nº de repetições numa série); tempo = média das sessões concluídas menor que a da semana anterior.</p>
    </section>`;
  }

  function calendarTabHTML() {
    const todayK = dateKey();
    let selectedK = ui.selectedDate || todayK;
    let week = weekDatesForOffset(ui.weekOffset);
    // Garante que o dia selecionado pertence à semana exibida
    if (!week.some(d => dateKey(d) === selectedK)) {
      selectedK = dateKey(week[clamp(parseDateKey(selectedK).getDay(), 0, 6)]);
      ui.selectedDate = selectedK;
    }
    const selectedDate = parseDateKey(selectedK);
    const weekEntries = week.map(d => getDayEntry(dateKey(d))).filter(Boolean);
    const isCurrentWeek = ui.weekOffset === 0;
    const atToday = isCurrentWeek && selectedK === todayK;
    return `<div class="tab-calendar">
      <div class="page-head">
        <div><p class="kicker">Sua constância</p><h2 class="page-title">Calendário</h2></div>
        <button type="button" class="month-icon-btn" data-action="open-month" data-focus-key="open-month" aria-haspopup="dialog" aria-label="Abrir calendário do mês de ${MONTHS[selectedDate.getMonth()]}" title="Ver calendário do mês">
          ${ic('calendar-month')}<span>Mês</span>
        </button>
      </div>
      ${summaryHTML()}
      <section class="card week-card" aria-label="Sua semana">
        <div class="week-top">
          <div>
            <p class="week-month">${monthYear(selectedDate)}</p>
            <p class="week-sub">${weekEntries.length === 0 ? 'Nenhum treino nesta semana' : `${plural(weekEntries.length, 'treino', 'treinos')} nesta semana`}</p>
          </div>
          <div class="week-nav">
            ${!atToday ? `<button type="button" class="today-btn" data-action="go-today" data-focus-key="go-today">Hoje</button>` : ''}
            <button type="button" class="icon-btn" data-action="week-prev" data-focus-key="week-prev" aria-label="Semana anterior">${ic('chevron-left')}</button>
            <button type="button" class="icon-btn" data-action="week-next" data-focus-key="week-next" aria-label="Próxima semana" ${isCurrentWeek ? 'disabled' : ''}>${ic('chevron-right')}</button>
          </div>
        </div>
        ${weekStripHTML(week, selectedK, todayK)}
        <div class="week-legend"><span><i class="legend-letter" aria-hidden="true">A</i> treino realizado</span><span><i class="legend-ring" aria-hidden="true"></i> hoje</span></div>
      </section>
      ${dayDetailHTML(selectedK, todayK)}
      ${weekSessionsHTML(week, selectedK)}
    </div>`;
  }

  // -------------------------------------------------------------------------
  // Renderização: aba Ajustes
  // -------------------------------------------------------------------------
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  function settingsTabHTML() {
    const installed = isStandalone();
    const keep = !!state.settings.keepAwake;
    const sound = state.settings.sound !== false;
    const installBody = installed
      ? `<div class="installed-badge">${ic('check')} Instalado no seu iPhone</div>
         <p class="fine-note">Você já está usando o app em tela cheia, direto da Tela de Início. Tudo funciona offline depois da primeira abertura.</p>`
      : `<ol class="install-steps">
          <li><span>1</span><div>Abra esta página no <strong>Safari</strong> do iPhone.</div></li>
          <li><span>2</span><div>Toque em <strong>Compartilhar</strong> ${ic('share')} na barra do Safari.</div></li>
          <li><span>3</span><div>Escolha <strong>Adicionar à Tela de Início</strong> e confirme em <strong>Adicionar</strong>.</div></li>
        </ol>
        <p class="fine-note">O ícone do app aparece junto aos seus outros apps. Ele abre em tela cheia, sem a barra do Safari, e funciona offline.</p>`;
    return `<div class="tab-settings">
      <div class="page-head">
        <div><p class="kicker">Ajustes</p><h2 class="page-title">Do seu jeito.</h2></div>
      </div>
      <div class="settings-stack">
        <section class="card settings-card">
          <div class="settings-head">
            <span class="settings-icon" aria-hidden="true">${ic('share')}</span>
            <div><h2>Colocar na tela de início</h2><p>Use como um app: ícone próprio, tela cheia e offline.</p></div>
          </div>
          ${installBody}
        </section>
        <section class="card settings-card">
          <div class="settings-head">
            <span class="settings-icon" aria-hidden="true">${ic('sparkles')}</span>
            <div><h2>Feito para não atrapalhar</h2><p>Seu treino e sua música no mesmo ritmo.</p></div>
          </div>
          <div class="settings-rows">
            <div class="settings-row" data-sound-row>
              <span class="row-ic" aria-hidden="true">${ic('music')}</span>
              <div class="settings-row-copy">
                <strong>Alarme no fim do descanso</strong>
                <p>Quando os 60s acabam, um alarme alto e repetitivo toca e a tela pulsa até você tocar em qualquer lugar para parar. O cronômetro para na meta (não conta tempo excedente). O alarme é sintetizado no próprio app e é audível mesmo com o iPhone no silencioso.</p>
                <button type="button" class="inline-test-btn" data-action="test-sound" data-focus-key="test-sound">${ic('play')} Testar som</button>
              </div>
              <button type="button" class="switch ${sound ? 'on' : ''}" role="switch" aria-checked="${sound}" aria-label="Alarme sonoro no fim do descanso" data-action="toggle-sound" data-focus-key="toggle-sound"><span></span></button>
            </div>
            <div class="settings-row">
              <span class="row-ic" aria-hidden="true">${ic('music')}</span>
              <div class="settings-row-copy"><strong>Audível no modo silencioso</strong><p>No iPhone, só enquanto o alarme toca o app usa o modo de reprodução — por isso o bipe sai mesmo com a chave Silencioso ligada. O app não pausa sua música, mas o iOS pode pausá-la ou abaixá-la durante o alarme; ao parar, o modo de mistura é restaurado.</p></div>
            </div>
            <div class="settings-row">
              <span class="row-ic" aria-hidden="true">${ic('moon')}</span>
              <div class="settings-row-copy"><strong>Funciona em segundo plano</strong><p>Os tempos usam o relógio real do iPhone. Se o iOS pausar o app, os cronômetros continuam certos quando você voltar e o alarme toca na hora em que o descanso terminar com o app aberto.</p></div>
            </div>
            <div class="settings-row">
              <span class="row-ic" aria-hidden="true">${ic('phone')}</span>
              <div class="settings-row-copy"><strong>Tela acesa no treino</strong><p>Mantém a tela ligada enquanto o tempo da sessão estiver rodando, quando o iPhone permitir.</p></div>
              <button type="button" class="switch ${keep ? 'on' : ''}" role="switch" aria-checked="${keep}" aria-label="Manter a tela ligada durante o treino" data-action="toggle-keepawake" data-focus-key="keepawake"><span></span></button>
            </div>
          </div>
        </section>
        <section class="card settings-card">
          <div class="settings-head">
            <span class="settings-icon" aria-hidden="true">${ic('lock')}</span>
            <div><h2>Seus dados</h2><p>Ficam salvos só neste aparelho, no armazenamento do navegador.</p></div>
          </div>
          <p class="fine-note">Use o backup em JSON para guardar ou levar histórico, cargas, repetições e ajustes para outro navegador/aparelho. Exporte antes de limpar os dados do navegador ou trocar de iPhone.</p>
          <div class="data-actions">
            <button type="button" class="soft-btn" data-action="export-backup" data-focus-key="export-backup">${ic('download')} Exportar backup</button>
            <button type="button" class="soft-btn" data-action="import-backup" data-focus-key="import-backup">${ic('upload')} Importar backup</button>
            <button type="button" class="soft-btn" data-action="open-routine" data-focus-key="open-routine">${ic('dumbbell')} Ver rotina completa</button>
            <button type="button" class="soft-btn danger" data-action="confirm-delete-all" data-focus-key="confirm-delete-all">${ic('trash')} Apagar todos os dados</button>
          </div>
          <input type="file" accept="application/json,.json" data-backup-file hidden aria-label="Escolher arquivo de backup JSON">
        </section>
        <div class="settings-footer">
          <p class="foot-title">Lock in bitch. We're getting hot!</p>
          <p class="foot-meta">Full Body · 5 dias · Hipertrofia · Intermediário</p>
        </div>
      </div>
    </div>`;
  }

  // -------------------------------------------------------------------------
  // Sheets (conteúdo)
  // -------------------------------------------------------------------------
  function closeButtonHTML(extra = '', autofocus = true) {
    return `<button type="button" class="sheet-close ${extra}" data-action="close-sheet" data-focus-key="sheet-close" aria-label="Fechar"${autofocus ? ' data-autofocus' : ''}>${ic('xmark')}</button>`;
  }

  function repsSheetHTML(sheet) {
    const s = state.session;
    const exDef = getExerciseDef(sheet.exId);
    const set = s && s.exercises[sheet.exId] && s.exercises[sheet.exId].sets[sheet.setIndex];
    if (!exDef || !set) return null;
    const disp = exerciseDisplay(exDef);
    const current = set.reps;
    const autoTarget = current != null ? current : 8;
    const choices = [];
    for (let n = REP_MIN; n <= REP_MAX; n++) {
      const selected = current === n;
      const inRange = n >= 8 && n <= 12;
      choices.push(`<button type="button" class="reps-choice ${inRange ? 'in-range' : ''} ${selected ? 'is-selected' : ''}" data-action="choose-reps" data-value="${n}" data-focus-key="rep-${n}" aria-label="${n} repetições${selected ? ', selecionado' : ''}" aria-pressed="${selected}"${n === autoTarget ? ' data-autofocus' : ''}>${n}</button>`);
    }
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <p class="kicker">${esc(disp.name)} · Série ${sheet.setIndex + 1}</p>
          <h2 class="sheet-title" id="sheetTitle">Quantas repetições?</h2>
        </div>
        ${closeButtonHTML('', false)}
      </div>
      <p class="sheet-sub">Selecione o que você conseguiu fazer nesta série, de 3 a 12 repetições.</p>
      <div class="reps-grid" role="group" aria-label="Repetições de 3 a 12">${choices.join('')}</div>
      <p class="reps-legend"><i aria-hidden="true"></i> Faixa do treino: 8–12 repetições</p>
      ${current != null ? `<p class="reps-current">Selecionado agora: <strong>${current} reps</strong> <button type="button" data-action="clear-reps" data-focus-key="clear-reps">Limpar</button></p>` : ''}`;
  }

  function workoutPickerHTML() {
    const s = state.session;
    const items = WORKOUTS.map(w => {
      const current = s.workoutId === w.id;
      const names = w.exercises.slice(0, 2).map(e => e.name.replace(' – Pegada Neutra (Serrote)', '')).join(', ');
      const more = w.exercises.length > 2 ? ` e +${w.exercises.length - 2}` : '';
      const totalSets = w.exercises.reduce((a, e) => a + e.sets, 0);
      return `<button type="button" class="picker-item ${current ? 'is-current' : ''}" data-action="choose-workout" data-workout="${w.id}" data-focus-key="pick-${w.id}" aria-pressed="${current}">
        <span class="picker-letter ${current ? 'solid' : ''}" aria-hidden="true">${w.id}</span>
        <span class="picker-copy"><strong>Treino ${w.id} · ${w.name}</strong><span>${plural(w.exercises.length, 'exercício', 'exercícios')} · ${totalSets} séries · ${esc(names)}${more}</span></span>
        <span class="picker-check" aria-hidden="true">${ic(current ? 'check' : 'arrow-right')}</span>
      </button>`;
    }).join('');
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <p class="kicker">Treino de hoje</p>
          <h2 class="sheet-title" id="sheetTitle">Qual treino vamos fazer?</h2>
        </div>
        ${closeButtonHTML()}
      </div>
      <p class="sheet-sub">A rotação sugerida segue A → B → C → D → E. Você pode escolher outro treino quando quiser.</p>
      <div class="picker-list">${items}</div>
      <p class="sheet-footnote">Trocar de treino reinicia o progresso de hoje após confirmação.</p>`;
  }

  function confirmSheetHTML(sheet) {
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div class="confirm-art" aria-hidden="true">${ic(sheet.icon || 'info')}</div>
        ${closeButtonHTML('', false)}
      </div>
      <h2 class="sheet-title" id="sheetTitle">${esc(sheet.title)}</h2>
      <p class="sheet-sub">${esc(sheet.message)}</p>
      <div class="confirm-actions">
        <button type="button" class="primary-btn ${sheet.danger ? 'danger' : ''}" data-action="confirm-action" data-focus-key="confirm-yes">${esc(sheet.confirmLabel || 'Confirmar')}</button>
        <button type="button" class="ghost-btn" data-action="close-sheet" data-focus-key="confirm-no" data-autofocus>${esc(sheet.cancelLabel || 'Cancelar')}</button>
      </div>`;
  }

  function monthSheetHTML() {
    const now = new Date();
    const todayK = dateKey(now);
    let cur = ui.monthCursor || { year: now.getFullYear(), month: now.getMonth() };
    if (cur.year > now.getFullYear() || (cur.year === now.getFullYear() && cur.month > now.getMonth())) {
      cur = { year: now.getFullYear(), month: now.getMonth() };
      ui.monthCursor = cur;
    }
    const { year, month } = cur;
    const first = new Date(year, month, 1, 12);
    const daysInMonth = new Date(year, month + 1, 0, 12).getDate();
    const startWeekday = first.getDay();
    const keys = Array.from({ length: daysInMonth }, (_, i) => dateKey(new Date(year, month, i + 1, 12)));
    const entries = keys.map(getDayEntry).filter(Boolean);
    const totalSets = entries.reduce((a, e) => a + (e.doneSets || 0), 0);
    const totalCardioSec = entries.reduce((a, e) => a + (e.cardioSec || 0), 0);
    const cells = [];
    for (let i = 0; i < startWeekday; i++) cells.push('<span class="month-cell is-blank" aria-hidden="true"></span>');
    keys.forEach((key, idx) => {
      const day = idx + 1;
      const d = new Date(year, month, day, 12);
      const entry = getDayEntry(key);
      const future = key > todayK;
      const isToday = key === todayK;
      const isSelected = ui.selectedDate === key;
      const aria = `${WEEKDAYS[d.getDay()]}, ${day} de ${MONTHS[month]}${entry ? `, treino ${entry.workoutId} registrado` : ', sem treino registrado'}`;
      cells.push(`<button type="button" class="month-cell ${entry ? 'has-workout' : ''} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${future ? 'is-future' : ''}" data-action="month-select-day" data-date="${key}" data-focus-key="mday-${key}" aria-label="${esc(aria)}" aria-pressed="${isSelected}" ${future ? 'disabled' : ''}>
        <span class="month-day-num">${day}</span>${entry ? `<span class="month-letter" aria-hidden="true">${entry.workoutId}</span>` : ''}
      </button>`);
    });
    while (cells.length % 7 !== 0) cells.push('<span class="month-cell is-blank" aria-hidden="true"></span>');
    const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <p class="kicker">Calendário do mês</p>
          <h2 class="sheet-title" id="sheetTitle">${cap(MONTHS[month])} ${year}</h2>
        </div>
        ${closeButtonHTML()}
      </div>
      <div class="month-stats">
        <div><span>Treinos</span><strong>${entries.length}</strong></div>
        <div><span>Séries</span><strong>${totalSets}</strong></div>
        <div><span>Cardio</span><strong>${totalCardioSec > 0 ? fmtCardioStat(totalCardioSec) : '—'}</strong></div>
      </div>
      <div class="month-nav">
        <button type="button" class="icon-btn" data-action="month-prev" data-focus-key="month-prev" aria-label="Mês anterior">${ic('chevron-left')}</button>
        <span class="month-nav-label">${MONTHS[month]} ${year}</span>
        <button type="button" class="icon-btn" data-action="month-next" data-focus-key="month-next" aria-label="Próximo mês" ${isCurrentMonth ? 'disabled' : ''}>${ic('chevron-right')}</button>
      </div>
      <div class="month-weekdays" aria-hidden="true">${WEEK_INITIALS.map(l => `<span>${l}</span>`).join('')}</div>
      <div class="month-grid" role="group" aria-label="Dias de ${MONTHS[month]} de ${year}">${cells.join('')}</div>
      <div class="month-legend"><span><i class="legend-letter" aria-hidden="true">A</i> treino realizado</span><span><i class="legend-dot" aria-hidden="true"></i> hoje</span></div>
      <p class="month-hint">${entries.length ? 'Toque em um dia para ver os detalhes. Em dias passados dá para adicionar ou editar o treino.' : 'Nenhum treino registrado ainda. Toque em um dia passado para adicionar um treino retroativo.'}</p>`;
  }

  function finishedSheetHTML() {
    const s = state.session;
    const stats = sessionStats(s);
    return `<div class="sheet-grab"></div>
      <div class="finished-sheet">
        <div class="finished-art"><img src="assets/art.webp" alt="Ilustração em preto e branco do seu app" width="84" height="177"></div>
        <p class="kicker">Treino de hoje concluído</p>
        <h2 class="finished-title" id="sheetTitle">Mandou bem.</h2>
        <p class="finished-sub">O Treino ${getWorkout().id} está salvo no calendário. Descanse, hidrate e volta forte.</p>
        <div class="finished-stats">
          <div><span>Duração</span><strong>${fmtLongClock(stats.durationMs)}</strong></div>
          <div><span>Séries</span><strong>${stats.doneSets}/${stats.totalSets}</strong></div>
          <div><span>Cardio</span><strong>${stats.cardioSec > 0 ? fmtCardioStat(stats.cardioSec) : '—'}</strong></div>
        </div>
        <div class="finished-actions">
          <button type="button" class="primary-btn" data-action="go-calendar" data-autofocus>${ic('calendar')} Ver no calendário</button>
          <button type="button" class="ghost-btn" data-action="close-sheet">Continuar aqui</button>
        </div>
      </div>`;
  }

  function aboutSheetHTML() {
    const installed = isStandalone();
    const installCopy = installed
      ? 'Este app já está instalado na sua Tela de Início e funciona offline.'
      : 'No Safari do iPhone, toque em Compartilhar e depois em “Adicionar à Tela de Início”. O app abre em tela cheia e funciona offline.';
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div class="about-hero">
          <div class="about-art"><img src="assets/art.webp" alt="Ilustração em preto e branco: figura musculosa com salto e bolsa" width="92" height="194"></div>
          <div class="about-copy">
            <p class="kicker">Seu app de treino</p>
            <h2 class="sheet-title" id="sheetTitle">Lock in bitch.<br><em>We're getting hot!</em></h2>
            <p class="sheet-sub">Full Body · 5 dias<br>Hipertrofia · Intermediário</p>
          </div>
        </div>
        ${closeButtonHTML()}
      </div>
      <div class="about-points">
        <p>${ic('check')} 5 treinos full body, com 29 exercícios na rotina e variação de supino</p>
        <p>${ic('check')} Tempo total da sessão, stopwatch de descanso em cada série e cardio de 15, 20, 30 ou 40 min</p>
        <p>${ic('check')} Repetições de 3 a 12 por série, carga em kg por exercício, resumo semanal e treinos retroativos no calendário</p>
        <p>${ic('check')} Alarme sonoro e visual no fim do descanso, audível mesmo no silencioso do iPhone: toque na tela para parar</p>
      </div>
      <div class="about-install">
        <strong>${ic('share')} Colocar na Tela de Início</strong>
        <p>${installCopy}</p>
      </div>
      <p class="credit-line">Ícone e ilustração: sua arte em preto e branco · Cor de destaque: rosa do seu papel de parede</p>
      <button type="button" class="primary-btn" data-action="close-sheet" data-focus-key="about-close">${ic('sparkles')} Fechar</button>`;
  }

  function routineSheetHTML() {
    const days = WORKOUTS.map(w => {
      const totalSets = w.exercises.reduce((a, e) => a + e.sets, 0);
      const rows = w.exercises.map(ex => `<div class="routine-ex"><span class="routine-ex-name">${esc(ex.name)}</span><span class="routine-ex-meta">${ex.sets}× ${ex.reps} · ${ex.restSec}s</span></div>`).join('');
      return `<div class="routine-day">
        <div class="routine-day-head"><span class="letter-tile" aria-hidden="true">${w.id}</span><strong>Treino ${w.id} · ${w.name}</strong><span>${totalSets} séries</span></div>
        ${rows}
        ${w.exercises.some(e => e.alt) ? `<p class="sheet-footnote" style="text-align:left;margin-top:7px">No supino inclinado, você pode trocar pelo Supino Inclinado com Halteres.</p>` : ''}
      </div>`;
    }).join('');
    return `<div class="sheet-grab"></div>
      <div class="sheet-head">
        <div>
          <p class="kicker">Rotina Full Body · 5 dias</p>
          <h2 class="sheet-title" id="sheetTitle">Seus 5 treinos</h2>
        </div>
        ${closeButtonHTML()}
      </div>
      <p class="sheet-sub">Hipertrofia · Intermediário · 60s de descanso entre séries. A rotação sugerida é A → B → C → D → E.</p>
      <div class="routine-list">${days}</div>
      <button type="button" class="primary-btn" data-action="close-sheet" data-focus-key="routine-close">${ic('check')} Fechar</button>`;
  }

  function sheetContentHTML(sheet) {
    switch (sheet.type) {
      case 'reps': return repsSheetHTML(sheet);
      case 'picker': return workoutPickerHTML();
      case 'confirm': return confirmSheetHTML(sheet);
      case 'month': return monthSheetHTML();
      case 'entry': return entrySheetHTML();
      case 'finished': return finishedSheetHTML();
      case 'about': return aboutSheetHTML();
      case 'routine': return routineSheetHTML();
      default: return null;
    }
  }

  function restoreFocusKey(key) {
    if (!key) return false;
    try {
      const el = document.querySelector(`[data-focus-key="${String(key).replace(/"/g, '\\"')}"]`);
      if (el && typeof el.focus === 'function' && !el.disabled) {
        el.focus({ preventScroll: true });
        return true;
      }
    } catch (e) { /* ignora */ }
    return false;
  }

  function focusSheetDefault() {
    const sheetEl = $('.sheet');
    if (!sheetEl) return;
    const target = sheetEl.querySelector('[data-autofocus]') || sheetEl.querySelector('button:not(:disabled)');
    if (target) {
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    }
  }

  function renderSheet({ focus = false, preserveFocusKey = null } = {}) {
    const root = $('#sheet-root');
    if (!root) return;
    const toggle = $('[data-action="open-month"]');
    if (!ui.sheet) {
      root.innerHTML = '';
      document.body.classList.remove('sheet-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      updateDockVisibility();
      return;
    }
    const html = sheetContentHTML(ui.sheet);
    if (html == null) {
      ui.sheet = null;
      root.innerHTML = '';
      document.body.classList.remove('sheet-open');
      updateDockVisibility();
      return;
    }
    root.innerHTML = `<div class="sheet-backdrop" data-action="close-sheet" aria-hidden="true"></div>
      <section class="sheet sheet-${ui.sheet.type}" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" tabindex="-1">${html}</section>`;
    document.body.classList.add('sheet-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    updateDockVisibility();
    if (focus) focusSheetDefault();
    else if (preserveFocusKey) restoreFocusKey(preserveFocusKey);
  }

  // -------------------------------------------------------------------------
  // Atualização dos cronômetros na tela (sem redesenhar tudo a cada tick)
  // -------------------------------------------------------------------------
  function updateRestStrip(el, rest, targetMs, elapsed) {
    const ready = elapsed >= targetMs;
    const stateKey = ready ? 'ready' : rest.running ? 'running' : elapsed > 0 ? 'paused' : 'idle';
    if (el.dataset.restState !== stateKey) {
      el.dataset.restState = stateKey;
      const lbl = el.querySelector('[data-rest-state-label]');
      if (lbl) lbl.textContent = ready ? 'Pronto' : rest.running ? 'Descansando' : elapsed > 0 ? 'Pausado' : `Meta ${Math.round(targetMs / 1000)}s`;
    }
    const timeEl = el.querySelector('[data-rest-time]');
    const txt = fmtLongClock(elapsed);
    if (timeEl && timeEl.dataset.t !== txt) {
      timeEl.dataset.t = txt;
      timeEl.innerHTML = `${txt} <small>/ ${fmtClock(targetMs)}</small>`;
    }
    const bar = el.querySelector('[data-rest-bar]');
    if (bar) {
      const width = `${clamp((elapsed / targetMs) * 100, 0, 100).toFixed(1)}%`;
      if (bar.style.width !== width) bar.style.width = width;
    }
    const track = el.querySelector('[data-rest-track]');
    if (track) {
      const val = String(Math.min(Math.round(targetMs / 1000), Math.floor(elapsed / 1000)));
      if (track.getAttribute('aria-valuenow') !== val) track.setAttribute('aria-valuenow', val);
    }
  }

  function paintDynamic(now = Date.now()) {
    const s = state.session;
    if (!s) return;
    const durText = fmtLongClock(timerElapsed(s.timer, now));
    const sessionEl = $('[data-timer="session"]');
    if (sessionEl && sessionEl.textContent !== durText) sessionEl.textContent = durText;
    const miniEl = $('[data-timer="session-mini"]');
    if (miniEl && miniEl.textContent !== durText) miniEl.textContent = durText;

    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    $$('.rest-strip').forEach(el => {
      const exId = el.dataset.ex;
      const idx = Number(el.dataset.set);
      const exDef = w.exercises.find(e => e.id === exId);
      const st = s.exercises[exId];
      const set = st && st.sets[idx];
      if (!exDef || !set) return;
      const targetMs = exDef.restSec * 1000;
      updateRestStrip(el, set.rest, targetMs, Math.min(timerElapsed(set.rest, now), targetMs));
    });

    const c = s.cardio;
    if (c) {
      const targetMs = c.targetMin * 60000;
      const elapsed = Math.min(timerElapsed(c.timer, now), targetMs);
      const timeEl = $('[data-cardio-time]');
      if (timeEl) {
        const t = fmtClock(elapsed);
        if (timeEl.textContent !== t) timeEl.textContent = t;
      }
      const capEl = $('[data-cardio-remaining]');
      if (capEl) {
        const caption = c.completed
          ? (elapsed >= targetMs ? 'meta batida' : 'concluído')
          : elapsed <= 0 ? `de ${fmtClock(targetMs)}` : `faltam ${fmtClock(targetMs - elapsed)}`;
        if (capEl.textContent !== caption) capEl.textContent = caption;
      }
      const ring = $('[data-cardio-ring]');
      if (ring) {
        const C = 2 * Math.PI * 52;
        const offset = (C * (1 - clamp(elapsed / targetMs, 0, 1))).toFixed(2);
        if (ring.getAttribute('stroke-dashoffset') !== offset) ring.setAttribute('stroke-dashoffset', offset);
      }
      // Botões do cardio que dependem do tempo decorrido (o tick não redesenha o card)
      const earlyBtn = $('[data-action="finish-cardio-early"]');
      if (earlyBtn) {
        const shouldDisable = !!s.finished || elapsed < 1000;
        if (earlyBtn.disabled !== shouldDisable) earlyBtn.disabled = shouldDisable;
      }
      const resetCardioBtn = $('.cardio-controls [data-action="reset-cardio"]');
      if (resetCardioBtn) {
        const shouldDisable = !!s.finished || (!c.completed && elapsed <= 0);
        if (resetCardioBtn.disabled !== shouldDisable) resetCardioBtn.disabled = shouldDisable;
      }
    }
  }

  function tick() {
    const now = Date.now();
    const s = state.session;
    if (!s) return;
    const todayNow = dateKey(new Date(now));
    if (todayNow !== ui.lastDayKey) {
      handleDayRollover(todayNow);
      return;
    }
    paintDynamic(now);
    if (s.finished) return;

    const w = WORKOUT_MAP[s.workoutId] || WORKOUTS[0];
    let restJustReady = null;
    let needsRender = false;
    w.exercises.forEach(ex => {
      const st = s.exercises[ex.id];
      if (!st) return;
      const targetMs = ex.restSec * 1000;
      st.sets.forEach((set, idx) => {
        if (set.rest.running && timerElapsed(set.rest, now) >= targetMs) {
          // Para o cronômetro exatamente na meta (sem contar tempo excedente).
          set.rest.accumulatedMs = targetMs;
          set.rest.running = false;
          set.rest.startedAt = null;
          if (!set.rest.alerted) {
            set.rest.alerted = true;
            restJustReady = { exId: ex.id, setId: idx };
            needsRender = true;
          }
        }
      });
    });

    let cardioJustDone = false;
    const c = s.cardio;
    if (c && c.timer.running && !c.completed) {
      const targetMs = c.targetMin * 60000;
      if (timerElapsed(c.timer, now) >= targetMs) {
        c.timer.accumulatedMs = targetMs;
        c.timer.running = false;
        c.timer.startedAt = null;
        c.timer.alerted = true;
        c.completed = true;
        c.finishedAt = now;
        cardioJustDone = true;
        needsRender = true;
      }
    }

    if (needsRender) {
      syncHistory();
      saveState();
      render();
      updateWakeLock();
      if (cardioJustDone) {
        startAlarm({ kind: 'cardio' });
        showToast(`Cardio concluído · ${c.targetMin} min — toque para parar o alarme`, 'check');
      } else if (restJustReady) {
        startAlarm({ kind: 'rest', exId: restJustReady.exId, setId: restJustReady.setId });
        showToast('Descanso pronto — toque para parar o alarme!', 'timer');
      }
    }
  }

  // O app ficou aberto durante a virada do dia: guarda o treino de ontem no
  // histórico (sem cobrar o tempo offline) e abre uma sessão nova para hoje.
  function handleDayRollover(todayK) {
    ui.lastDayKey = todayK;
    archiveStaleSession();
    state.session = createSession(nextWorkoutId(), todayK);
    ui.expanded = new Set();
    ensureExpandedInitial();
    ui.selectedDate = todayK;
    ui.weekOffset = 0;
    ui.monthCursor = null;
    if (ui.sheet && !['about', 'routine'].includes(ui.sheet.type)) ui.sheet = null;
    saveState();
    render();
    updateWakeLock();
  }

  // -------------------------------------------------------------------------
  // Tela sempre acesa (opcional) — não pausa nem interfere na mídia
  // -------------------------------------------------------------------------
  async function updateWakeLock() {
    const s = state.session;
    const should = !!(state.settings.keepAwake && s && !s.finished && s.timer.running && ui.tab === 'workout' && document.visibilityState === 'visible' && 'wakeLock' in navigator);
    try {
      if (should && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      } else if (!should && wakeLock) {
        const lock = wakeLock;
        wakeLock = null;
        await lock.release();
      }
    } catch (err) {
      wakeLock = null;
    }
  }

  // -------------------------------------------------------------------------
  // Navegação auxiliar
  // -------------------------------------------------------------------------
  function goCalendar() {
    ui.sheet = null;
    ui.tab = 'calendar';
    ui.selectedDate = dateKey();
    ui.weekOffset = 0;
    if (state.session) syncHistory();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function goWorkout() {
    ui.sheet = null;
    ui.tab = 'workout';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // -------------------------------------------------------------------------
  // Delegação de eventos
  // -------------------------------------------------------------------------
  function handleActionClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const el = target.closest('[data-action]');
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    // Guarda a origem para devolver o foco ao fechar um sheet, mesmo em
    // navegadores (como o Safari do iPhone) que não focam botões ao tocar.
    ui.actionFocusKey = el.getAttribute('data-focus-key');
    try {
      dispatchAction(action, el);
    } finally {
      ui.actionFocusKey = null;
    }
  }

  function dispatchAction(action, el) {
    switch (action) {
      case 'set-tab': setTab(el.dataset.tab); break;
      case 'open-about': openSheet({ type: 'about' }); break;
      case 'close-sheet': closeSheet(); break;
      case 'open-workout-picker': openSheet({ type: 'picker' }); break;
      case 'choose-workout': requestChangeWorkout(el.dataset.workout); break;
      case 'toggle-session-timer': toggleSessionTimer(); break;
      case 'reset-session': requestResetSession(); break;
      case 'toggle-exercise': toggleExercise(el.dataset.ex); break;
      case 'choose-variant': chooseVariant(el.dataset.ex, el.dataset.variant); break;
      case 'toggle-set': toggleSet(el.dataset.ex, Number(el.dataset.set)); break;
      case 'open-reps': openRepsSheet(el.dataset.ex, Number(el.dataset.set), false); break;
      case 'choose-reps': chooseReps(Number(el.dataset.value)); break;
      case 'clear-reps': clearReps(); break;
      case 'toggle-rest': toggleRest(el.dataset.ex, Number(el.dataset.set)); break;
      case 'reset-rest': resetRest(el.dataset.ex, Number(el.dataset.set)); break;
      case 'set-cardio-preset': setCardioPreset(Number(el.dataset.min)); break;
      case 'toggle-cardio': toggleCardio(); break;
      case 'finish-cardio-early': finishCardioEarly(); break;
      case 'reset-cardio': requestResetCardio(); break;
      case 'finish-session': finishSession(); break;
      case 'confirm-action': runConfirm(ui.sheet && ui.sheet.action); break;
      case 'go-calendar': goCalendar(); break;
      case 'go-workout': goWorkout(); break;
      case 'go-today': goToday(); break;
      case 'select-day': selectDay(el.dataset.date, { scrollDetail: el.dataset.scrollDetail === '1' }); break;
      case 'week-prev': stepWeek(-1); break;
      case 'week-next': stepWeek(1); break;
      case 'open-month': openMonthSheet(); break;
      case 'month-prev': stepMonth(-1); break;
      case 'month-next': stepMonth(1); break;
      case 'month-select-day': monthSelectDay(el.dataset.date); break;
      case 'open-entry-editor': openEntryEditor(el.dataset.date); break;
      case 'entry-workout': chooseEntryWorkout(el.dataset.workout); break;
      case 'save-entry': saveEntryFromDraft(); break;
      case 'delete-entry': requestDeleteEntry(); break;
      case 'toggle-keepawake': toggleKeepAwake(); break;
      case 'toggle-sound': toggleSound(); break;
      case 'test-sound': testSound(); break;
      case 'export-backup': exportBackup(); break;
      case 'import-backup': {
        const input = $('[data-backup-file]');
        if (input) { input.value = ''; input.click(); }
        break;
      }
      case 'stop-alarm': stopAlarm(); break;
      case 'open-routine': openSheet({ type: 'routine' }); break;
      case 'confirm-delete-all':
        openSheet({
          type: 'confirm',
          icon: 'trash',
          title: 'Apagar todos os dados?',
          message: 'Isso apaga o histórico do calendário, os ajustes e o treino de hoje deste aparelho. Não dá para desfazer.',
          confirmLabel: 'Apagar tudo',
          cancelLabel: 'Cancelar',
          danger: true,
          action: { name: 'delete-all' }
        });
        break;
      default: break;
    }
  }

  function handleKeydown(e) {
    if (!ui.sheet) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSheet();
      return;
    }
    if (e.key === 'Tab') {
      const sheetEl = $('.sheet');
      if (!sheetEl) return;
      const focusables = $$('button:not(:disabled), [href], input:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])', sheetEl).filter(x => x.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === sheetEl)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // -------------------------------------------------------------------------
  // Render principal
  // -------------------------------------------------------------------------
  function render() {
    const active = document.activeElement;
    const focusKey = active && active.getAttribute ? active.getAttribute('data-focus-key') : null;
    const app = $('#app');
    if (!app) return;
    const tabHTML = ui.tab === 'workout' ? workoutTabHTML() : ui.tab === 'calendar' ? calendarTabHTML() : settingsTabHTML();
    app.innerHTML = topbarHTML() + tabHTML;
    renderTabbar();
    renderMiniDock();
    const sheetFocus = !!(ui.sheet && ui.sheet.type === 'finished');
    renderSheet({ focus: sheetFocus, preserveFocusKey: (ui.sheet && !sheetFocus) ? focusKey : null });
    if (focusKey && !ui.sheet) restoreFocusKey(focusKey);
    paintDynamic(Date.now());
    updateDockVisibility();
    updateWakeLock();
  }

  // -------------------------------------------------------------------------
  // Inicialização
  // -------------------------------------------------------------------------
  function boot() {
    archiveStaleSession();
    if (!state.session) {
      state.session = createSession(nextWorkoutId(), dateKey());
      saveState();
    }
    // Coerência: o registro de hoje no calendário espelha a sessão ativa.
    // Se a sessão de hoje está zerada, qualquer sobra antiga de hoje é descartada.
    const bootStats = sessionStats(state.session);
    if (!bootStats.hasProgress && state.history[state.session.date]) {
      delete state.history[state.session.date];
      saveState();
    }
    ui.lastDayKey = dateKey();
    ui.selectedDate = dateKey();
    ui.weekOffset = 0;
    ensureExpandedInitial();
    // Persiste os padrões dos campos novos (som, cargas) sem tocar no que já existe.
    saveState();

    document.addEventListener('click', handleActionClick);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('input', handleInput);
    document.addEventListener('change', handleChange);
    // O iOS só libera áudio depois de um gesto: destrava/retoma o contexto em
    // qualquer toque, tecla ou clique (inclusive após interrupção).
    ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'].forEach(evt => {
      document.addEventListener(evt, unlockAudio, { capture: true, passive: true });
    });
    // O alarme do descanso/cardio só para quando o usuário toca na tela (ou tecla algo).
    const dismissAlarm = () => { if (alarm) stopAlarm(); };
    ['pointerdown', 'touchstart', 'keydown'].forEach(evt => {
      document.addEventListener(evt, dismissAlarm, { capture: true, passive: true });
    });

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => { scrollTicking = false; updateDockVisibility(); });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (state.session) syncHistory();
        unlockAudio();
        tick();
        updateWakeLock();
      }
    });
    window.addEventListener('focus', () => {
      unlockAudio();
      tick();
      updateWakeLock();
    });
    window.addEventListener('pagehide', () => {
      if (state.session) syncHistory();
    });

    render();
    setInterval(tick, 250);
    registerServiceWorker();
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    const register = () => navigator.serviceWorker.register('./sw.js').catch(() => {});
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }

  boot();
})();
