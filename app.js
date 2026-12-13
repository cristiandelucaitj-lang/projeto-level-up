/* =========================================================
   PROJETO LEVEL UP — CORE APPLICATION ENGINE
   100% LocalStorage • Offline-Ready PWA • Zero Tracking
========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'projeto_level_up_state_v1';
  const DEFAULT_PIN = '1234';
  const AVATARS = ['🚀', '🦁', '🦊', '🐼', '🦄', '🎮', '⚡', '🌟'];

  const TUTORIAL_STEPS = [
    {
      icon: '🚀',
      title: 'Missões Diárias sem Spoilers!',
      desc: 'Todo mundo da família aprende inglês junto, alguns minutinhos por dia — sem precisar criar conta ou senha em nenhum site.',
      items: [
        { icon: '🔒', html: '<strong>100% no seu celular:</strong> seu nome, sequência e progresso ficam salvos só neste aparelho.' },
        { icon: '🎁', html: '<strong>Surpresa garantida:</strong> você vê apenas as frases liberadas até o dia de hoje. Os próximos dias ficam escondidos!' },
        { icon: '📅', html: '<strong>Lembrete na agenda:</strong> toque no seu nome no topo quando quiser baixar o alarme diário <code>.ics</code>.' }
      ],
      tip: '💡 Dica: cada pessoa da família abre o mesmo link no próprio celular e tem seu progresso individual!'
    },
    {
      icon: '🔊',
      title: 'Ouça, Fale e Descubra',
      desc: 'Em cada cartão, tente ler ou lembrar o que a frase significa antes de revelar a resposta.',
      items: [
        { icon: '🔊', html: '<strong>Ouvir Normal:</strong> pronúncia nativa em inglês americano (<code>en-US</code>) em velocidade normal.' },
        { icon: '🐢', html: '<strong>Modo Tartaruga:</strong> fala bem devagarinho para pegar cada sílaba com calma.' },
        { icon: '👀', html: '<strong>Revelar Dica e Tradução:</strong> mostra como se pronuncia lendo em português + a tradução.' }
      ],
      tip: '🗣️ Tente falar a frase em voz alta depois de ouvir — ajuda muito a destravar!'
    },
    {
      icon: '🧠',
      title: 'Memória Inteligente (Repetição Espaçada)',
      desc: 'Depois de revelar a tradução, diga com sinceridade como foi. O app calcula sozinho quando a frase deve voltar:',
      items: [
        { icon: '😅', html: '<strong>Deu branco:</strong> volta para o final da fila de HOJE mesmo para tentar de novo em seguida.' },
        { icon: '🤔', html: '<strong>Deu uma travada:</strong> volta AMANHÃ (+1 dia) para reforçar.' },
        { icon: '😎', html: '<strong>Moleza!:</strong> volta em 2, 4, 7 e depois 15 dias — virando frase <strong>Dominada ⭐</strong>!' }
      ],
      tip: '🏆 Quando zerar os cartões de hoje, você completa a missão e mantém sua chama 🔥 acesa!'
    },
    {
      icon: '📱',
      title: 'Instale como Aplicativo no Celular',
      desc: 'Você pode colocar o Projeto Level Up na tela inicial do celular igual a um app da loja — sem ocupar espaço!',
      items: [
        { icon: '🤖', html: '<strong>Android (Google Chrome):</strong> toque nos <strong>3 pontinhos (⋮)</strong> no canto superior direito → <strong>"Adicionar à tela inicial"</strong> ou <strong>"Instalar aplicativo"</strong>.' },
        { icon: '🍎', html: '<strong>iPhone / iPad (Safari):</strong> toque no botão <strong>Compartilhar (⬆️)</strong> na barra de baixo → role e toque em <strong>"Adicionar à Tela de Início"</strong>.' }
      ],
      tip: '✈️ Depois de abrir a primeira vez, o app funciona até sem internet!'
    },
    {
      icon: '🔑',
      title: 'Área do Mestre (🔒) e PIN Padrão',
      desc: 'O ícone de cadeado (🔒) no topo abre a Área do Mestre para adicionar frases, gerenciar dias e mandar novas missões no WhatsApp.',
      items: [
        { icon: '🔢', html: '<strong>PIN padrão inicial:</strong> começa como <strong>1234</strong>. Dentro da Área do Mestre, toque em <strong>🔑 PIN</strong> para trocar por um código seu se quiser evitar spoilers das crianças.' },
        { icon: '💬', html: '<strong>Enviar no WhatsApp:</strong> ao compartilhar o link da missão, toda a família recebe as novas frases sem perder o progresso salvo.' },
        { icon: '🔓', html: '<strong>Esqueceu o PIN?</strong> Na tela do cadeado, toque em <em>"Esqueceu o PIN?"</em> para redefinir de volta para <strong>1234</strong> com segurança e sem apagar nada!' }
      ],
      tip: '❓ Você pode rever este guia quando quiser tocando no botão ❓ no topo da tela.'
    }
  ];

  // Dados iniciais pré-carregados (Missão 1)
  const DEFAULT_CARDS = [
    {
      id: 'm1-1',
      en: "It's okay to eat fish.",
      pron: 'Its ou-kei tu it fix',
      pt: 'Não tem problema comer peixe.',
      day: 1
    },
    {
      id: 'm1-2',
      en: 'Underneath the bridge.',
      pron: 'Ânder-níf dê brídj',
      pt: 'Debaixo da ponte.',
      day: 1
    },
    {
      id: 'm1-3',
      en: 'Something in the way.',
      pron: 'Sâm-fin in dê uêi',
      pt: 'Algo no caminho.',
      day: 2
    },
    {
      id: 'm1-4',
      en: "And the animals I've trapped.",
      pron: 'Énd dê é-ni-mols aiv trépt',
      pt: 'E os animais que eu capturei.',
      day: 2
    },
    {
      id: 'm1-5',
      en: "And I'm living off of grass.",
      pron: 'Énd aim lí-vin óf óv gréss',
      pt: 'E eu estou vivendo de grama.',
      day: 3
    },
    {
      id: 'm1-6',
      en: 'Have all become my pets.',
      pron: 'Rév ól bi-câm mai péts',
      pt: 'Viraram todos meus bichos de estimação.',
      day: 3
    },
    {
      id: 'm1-7',
      en: 'Tarp has sprung a leak.',
      pron: 'Tárp réz sprâng a lík',
      pt: 'A lona começou a vazar.',
      day: 4
    },
    {
      id: 'm1-8',
      en: "'Cause they don't have any feelings.",
      pron: 'Cóz dei dôunt rév é-ni fí-lins',
      pt: 'Porque eles não têm sentimentos.',
      day: 4
    },
    {
      id: 'm1-9',
      en: 'And the drippings from my ceiling.',
      pron: 'Énd dê drí-pins frôm mai sí-lin',
      pt: 'E das gotas do meu teto.',
      day: 4
    }
  ];

  /* =========================================================
     DATE UTILITIES (Local Calendar Days — No Timezone Bugs)
  ========================================================= */
  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseISOParts(iso) {
    const [y, m, d] = String(iso || getTodayISO()).split('-').map(Number);
    return { y, m, d };
  }

  function addDaysISO(iso, days) {
    const { y, m, d } = parseISOParts(iso);
    const dt = new Date(y, m - 1, d + days);
    const ny = dt.getFullYear();
    const nm = String(dt.getMonth() + 1).padStart(2, '0');
    const nd = String(dt.getDate()).padStart(2, '0');
    return `${ny}-${nm}-${nd}`;
  }

  function diffDays(startIso, endIso) {
    const a = parseISOParts(startIso);
    const b = parseISOParts(endIso);
    const utcA = Date.UTC(a.y, a.m - 1, a.d);
    const utcB = Date.UTC(b.y, b.m - 1, b.d);
    return Math.floor((utcB - utcA) / 86400000);
  }

  function formatDateBR(iso) {
    const { y, m, d } = parseISOParts(iso);
    return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
  }

  /* =========================================================
     STATE MANAGEMENT (100% LocalStorage)
  ========================================================= */
  function createInitialState() {
    return {
      profile: {
        name: '',
        avatar: '🚀',
        reminderTime: '19:30',
        sfxEnabled: true,
        tutorialSeen: false
      },
      missionStartDate: getTodayISO(),
      adminPin: DEFAULT_PIN,
      cards: DEFAULT_CARDS.map((c) => ({ ...c })),
      progress: {},
      stats: {
        streak: 0,
        lastActiveDate: null,
        reviewedTodayDate: getTodayISO(),
        reviewedTodayCount: 0,
        completedCardsToday: []
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const merged = {
        profile: { ...base.profile, ...(parsed.profile || {}) },
        missionStartDate: parsed.missionStartDate || base.missionStartDate,
        adminPin: typeof parsed.adminPin === 'string' && /^\d{4}$/.test(parsed.adminPin)
          ? parsed.adminPin
          : DEFAULT_PIN,
        cards: Array.isArray(parsed.cards) && parsed.cards.length > 0
          ? parsed.cards.map(sanitizeCard).filter(Boolean)
          : base.cards,
        progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
        stats: { ...base.stats, ...(parsed.stats || {}) }
      };
      if (merged.cards.length === 0) {
        merged.cards = base.cards;
      }
      return merged;
    } catch {
      return createInitialState();
    }
  }

  function sanitizeCard(c) {
    if (!c || typeof c !== 'object') return null;
    const en = String(c.en || '').trim();
    const pron = String(c.pron || '').trim();
    const pt = String(c.pt || '').trim();
    const day = Math.max(1, Math.min(365, parseInt(c.day, 10) || 1));
    if (!en || !pt) return null;
    return {
      id: String(c.id || generateId()),
      en,
      pron: pron || '—',
      pt,
      day
    };
  }

  function generateId() {
    return 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Não foi possível salvar localmente (armazenamento cheio).', 'warn');
    }
  }

  function getCardProgress(cardId) {
    if (!state.progress[cardId]) {
      state.progress[cardId] = {
        level: 0,
        nextReviewDate: null,
        mastered: false,
        lastReviewedDate: null
      };
    }
    return state.progress[cardId];
  }

  function getCurrentMissionDay() {
    const today = getTodayISO();
    return Math.max(1, diffDays(state.missionStartDate, today) + 1);
  }

  function ensureTodayStats() {
    const today = getTodayISO();
    if (state.stats.reviewedTodayDate !== today) {
      state.stats.reviewedTodayDate = today;
      state.stats.reviewedTodayCount = 0;
      state.stats.completedCardsToday = [];
      saveState();
    }
  }

  /* =========================================================
     SPACED REPETITION ENGINE (SRS)
  ========================================================= */
  function isCardDueToday(card) {
    const today = getTodayISO();
    const currentDay = getCurrentMissionDay();
    // Anti-spoiler: nunca mostrar frases de dias futuros!
    if (card.day > currentDay) return false;

    const prog = state.progress[card.id];
    if (!prog || !prog.nextReviewDate) return true;
    return prog.nextReviewDate <= today;
  }

  function getEasyIntervalDays(currentLevel) {
    if (currentLevel <= 0) return 2;
    if (currentLevel === 1) return 4;
    if (currentLevel === 2) return 7;
    return 15; // Nível 3+ -> 15 dias (Dominado ⭐)
  }

  function buildDueQueue() {
    const dueIds = state.cards
      .filter(isCardDueToday)
      .sort((a, b) => a.day - b.day)
      .map((c) => c.id);

    // Keep current session order for still-due cards (so "Deu branco" stays at the end)
    const dueSet = new Set(dueIds);
    const preserved = sessionQueue.filter((id) => dueSet.has(id));
    const preservedSet = new Set(preserved);
    const added = dueIds.filter((id) => !preservedSet.has(id));
    sessionQueue = [...preserved, ...added];
  }

  function recordDailyActivity() {
    const today = getTodayISO();
    const yesterday = addDaysISO(today, -1);

    if (state.stats.lastActiveDate !== today) {
      if (state.stats.lastActiveDate === yesterday) {
        state.stats.streak = (state.stats.streak || 0) + 1;
      } else {
        state.stats.streak = 1;
      }
      state.stats.lastActiveDate = today;
    }

    ensureTodayStats();
    state.stats.reviewedTodayCount += 1;
  }

  function applyCardFeedback(cardId, rating) {
    const today = getTodayISO();
    const prog = getCardProgress(cardId);
    prog.lastReviewedDate = today;

    let feedbackMessage = '';
    let toastType = 'info';

    if (rating === 'blank') {
      // Botão 1: "Deu branco 😅" -> reseta nível para 0 e volta para o fim da fila de HOJE
      prog.level = 0;
      prog.mastered = false;
      prog.nextReviewDate = today;

      // Move current card to end of today's queue
      sessionQueue = sessionQueue.filter((id) => id !== cardId);
      sessionQueue.push(cardId);

      feedbackMessage = 'Sem problemas! Essa frase volta no fim da fila de hoje 💪';
      toastType = 'warn';
      playSound('blank');
    } else if (rating === 'stuck') {
      // Botão 2: "Deu uma travada 🤔" -> mantém nível atual (ou sobe para 1) e volta AMANHÃ (+1 dia)
      prog.level = prog.level === 0 ? 1 : prog.level;
      prog.mastered = false;
      prog.nextReviewDate = addDaysISO(today, 1);

      sessionQueue = sessionQueue.filter((id) => id !== cardId);
      recordDailyActivity();
      if (!state.stats.completedCardsToday.includes(cardId)) {
        state.stats.completedCardsToday.push(cardId);
      }

      feedbackMessage = 'Boa tentativa! Ela volta amanhã para fixar bem 🧠';
      toastType = 'info';
      playSound('stuck');
    } else if (rating === 'easy') {
      // Botão 3: "Moleza! 😎" -> aumenta nível e aplica intervalos crescentes (2, 4, 7, 15 dias)
      const prevLevel = prog.level || 0;
      const interval = getEasyIntervalDays(prevLevel);
      prog.level = prevLevel + 1;
      prog.mastered = prevLevel >= 3;
      prog.nextReviewDate = addDaysISO(today, interval);

      sessionQueue = sessionQueue.filter((id) => id !== cardId);
      recordDailyActivity();
      if (!state.stats.completedCardsToday.includes(cardId)) {
        state.stats.completedCardsToday.push(cardId);
      }

      feedbackMessage = prog.mastered
        ? 'Dominado ⭐! Volta só daqui a 15 dias!'
        : `Moleza! 😎 Volta em ${interval} dias!`;
      toastType = 'success';
      playSound('easy');
      launchConfetti({ count: 38, originY: 0.65 });
    }

    saveState();
    showToast(feedbackMessage, toastType);
  }

  /* =========================================================
     URL SHARE ENCODING & AUTOMATIC IMPORT (WHATSAPP)
  ========================================================= */
  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64) {
    let norm = b64.replace(/-/g, '+').replace(/_/g, '/');
    while (norm.length % 4 !== 0) norm += '=';
    const binary = atob(norm);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function buildMissionShareUrl() {
    const compactPayload = {
      v: 1,
      c: state.cards.map((c) => [c.id, c.en, c.pron, c.pt, c.day])
    };
    const encoded = toBase64Url(JSON.stringify(compactPayload));
    const baseUrl = window.location.origin === 'null'
      ? window.location.href.split('?')[0].split('#')[0]
      : `${window.location.origin}${window.location.pathname}`;
    return `${baseUrl}?missao=${encoded}`;
  }

  function checkAndImportSharedMission() {
    const params = new URLSearchParams(window.location.search);
    let encoded = params.get('missao');
    if (!encoded && window.location.hash.includes('missao=')) {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      encoded = hashParams.get('missao');
    }
    if (!encoded) return null;

    try {
      const jsonStr = fromBase64Url(encoded);
      const payload = JSON.parse(jsonStr);
      if (!payload || !Array.isArray(payload.c) || payload.c.length === 0) {
        return null;
      }

      const importedCards = payload.c
        .map((item) => {
          if (Array.isArray(item)) {
            return sanitizeCard({
              id: item[0],
              en: item[1],
              pron: item[2],
              pt: item[3],
              day: item[4]
            });
          }
          return sanitizeCard(item);
        })
        .filter(Boolean);

      if (importedCards.length === 0) return null;

      // Preserve existing individual progress by matching ID or normalized English text
      const oldByNormEn = new Map();
      state.cards.forEach((oldCard) => {
        const key = oldCard.en.trim().toLowerCase();
        if (state.progress[oldCard.id]) {
          oldByNormEn.set(key, state.progress[oldCard.id]);
        }
      });

      importedCards.forEach((newCard) => {
        if (!state.progress[newCard.id]) {
          const normKey = newCard.en.trim().toLowerCase();
          if (oldByNormEn.has(normKey)) {
            state.progress[newCard.id] = { ...oldByNormEn.get(normKey) };
          }
        }
      });

      state.cards = importedCards;
      saveState();

      // Clean URL parameter without reloading page
      try {
        const cleanUrl = `${window.location.pathname}${window.location.hash.includes('missao=') ? '' : window.location.hash}`;
        window.history.replaceState({}, document.title, cleanUrl);
      } catch {
        // Ignore on file:// origins where replaceState may be restricted
      }

      return importedCards.length;
    } catch {
      return null;
    }
  }

  /* =========================================================
     CALENDAR .ICS GENERATOR (Daily Recurring Reminder)
  ========================================================= */
  function escapeICS(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function downloadReminderICS(userName, timeStr) {
    const cleanName = (userName || state.profile.name || 'Família').trim();
    const [hStr, mStr] = (timeStr || state.profile.reminderTime || '19:30').split(':');
    const hour = Math.max(0, Math.min(23, parseInt(hStr, 10) || 19));
    const minute = Math.max(0, Math.min(59, parseInt(mStr, 10) || 30));

    const start = new Date();
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start.getTime() + 15 * 60000);

    const fmtLocal = (dt) => {
      const y = dt.getFullYear();
      const mo = String(dt.getMonth() + 1).padStart(2, '0');
      const d = String(dt.getDate()).padStart(2, '0');
      const hh = String(dt.getHours()).padStart(2, '0');
      const mm = String(dt.getMinutes()).padStart(2, '0');
      return `${y}${mo}${d}T${hh}${mm}00`;
    };

    const nowUtc = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

    const appLink = window.location.protocol.startsWith('http')
      ? `\nAbra o app aqui: ${window.location.origin}${window.location.pathname}`
      : '';

    const description = `Olá, ${cleanName}! Hora da sua missão diária de inglês no Projeto Level Up. Leva só 3 minutinhos! 🚀${appLink}`;

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Projeto Level Up//Familia Ingles//PT-BR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:levelup-${Date.now()}@projeto-level-up.local`,
      `DTSTAMP:${nowUtc}`,
      `DTSTART:${fmtLocal(start)}`,
      `DTEND:${fmtLocal(end)}`,
      'RRULE:FREQ=DAILY',
      `SUMMARY:${escapeICS('🚀 Projeto Level Up — Missão de Inglês')}`,
      `DESCRIPTION:${escapeICS(description)}`,
      'BEGIN:VALARM',
      'TRIGGER:PT0M',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeICS(`Hora da missão de inglês do Projeto Level Up, ${cleanName}!`)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projeto-level-up-lembrete.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);

    showToast(`📅 Lembrete das ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} baixado! Abra o arquivo para salvar na agenda.`, 'success');
  }

  /* =========================================================
     WEB SPEECH API (en-US Normal 1.0 & Turtle 0.6)
  ========================================================= */
  let cachedVoices = [];

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickEnglishUSVoice() {
    if (!cachedVoices.length && 'speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
    const enUS = cachedVoices.filter((v) => /^en[-_]US$/i.test(v.lang));
    if (enUS.length > 0) {
      // Prefer high-quality natural voices when available
      const preferred = enUS.find((v) =>
        /google|samantha|aria|jenny|natural|enhanced|alex/i.test(v.name)
      );
      return preferred || enUS[0];
    }
    return cachedVoices.find((v) => /^en/i.test(v.lang)) || null;
  }

  function clearSpeakingButtons() {
    el.btnSpeakNormal.classList.remove('is-speaking');
    el.btnSpeakSlow.classList.remove('is-speaking');
  }

  function speakPhrase(text, rate, buttonEl) {
    if (!('speechSynthesis' in window)) {
      showToast('Seu navegador não suporta leitura de áudio nativa.', 'warn');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      clearSpeakingButtons();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const voice = pickEnglishUSVoice();
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        clearSpeakingButtons();
        if (buttonEl) buttonEl.classList.add('is-speaking');
      };
      utterance.onend = clearSpeakingButtons;
      utterance.onerror = clearSpeakingButtons;

      if (buttonEl) buttonEl.classList.add('is-speaking');
      window.speechSynthesis.speak(utterance);
    } catch {
      clearSpeakingButtons();
      showToast('Não foi possível reproduzir o áudio agora.', 'warn');
    }
  }

  /* =========================================================
     MICRO SOUND EFFECTS (Web Audio API — Zero External Files)
  ========================================================= */
  let audioCtx = null;

  function playTone(freq, duration, delay = 0, type = 'sine', volume = 0.08) {
    if (!state.profile.sfxEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Audio playback blocked or unsupported
    }
  }

  function playSound(kind) {
    if (kind === 'easy') {
      playTone(523.25, 0.14, 0, 'triangle', 0.09);
      playTone(659.25, 0.14, 0.08, 'triangle', 0.09);
      playTone(783.99, 0.22, 0.16, 'triangle', 0.1);
    } else if (kind === 'stuck') {
      playTone(440, 0.15, 0, 'sine', 0.07);
      playTone(493.88, 0.18, 0.09, 'sine', 0.07);
    } else if (kind === 'blank') {
      playTone(330, 0.16, 0, 'sine', 0.06);
      playTone(293.66, 0.2, 0.1, 'sine', 0.06);
    } else if (kind === 'complete') {
      playTone(523.25, 0.16, 0, 'triangle', 0.1);
      playTone(659.25, 0.16, 0.1, 'triangle', 0.1);
      playTone(783.99, 0.16, 0.2, 'triangle', 0.1);
      playTone(1046.5, 0.42, 0.3, 'triangle', 0.12);
    }
  }

  /* =========================================================
     CONFETTI ENGINE (HTML5 Canvas)
  ========================================================= */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchConfetti({ count = 90, originY = 0.45 } = {}) {
    const colors = ['#7C3AED', '#14B8A6', '#F97316', '#FACC15', '#EC4899', '#06B6D4'];
    const w = confettiCanvas.width;
    const h = confettiCanvas.height;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = 4 + Math.random() * 9;
      confettiPieces.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * originY,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - 3,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.22 + Math.random() * 0.08,
        alpha: 1,
        shape: Math.random() > 0.4 ? 'rect' : 'circle'
      });
    }

    if (!confettiAnimId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.03 && p.y < confettiCanvas.height + 40);

    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      if (p.y > confettiCanvas.height * 0.72) {
        p.alpha -= 0.02;
      }

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;

      if (p.shape === 'rect') {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      } else {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
        confettiCtx.fill();
      }
      confettiCtx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
    }
  }

  /* =========================================================
     TOAST UI
  ========================================================= */
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 3400);
  }

  /* =========================================================
     DOM REFERENCES
  ========================================================= */
  const el = {
    viewOnboarding: document.getElementById('view-onboarding'),
    viewApp: document.getElementById('view-app'),

    // Onboarding
    onboardingForm: document.getElementById('onboarding-form'),
    onboardingAvatars: document.getElementById('onboarding-avatars'),
    onboardingName: document.getElementById('onboarding-name'),
    onboardingTime: document.getElementById('onboarding-time'),
    btnOnboardingIcs: document.getElementById('btn-onboarding-ics'),
    btnOnboardingTutorial: document.getElementById('btn-onboarding-tutorial'),

    // Header & Mission Strip
    btnOpenProfile: document.getElementById('btn-open-profile'),
    headerAvatar: document.getElementById('header-avatar'),
    headerName: document.getElementById('header-name'),
    headerStreak: document.getElementById('header-streak'),
    btnOpenTutorial: document.getElementById('btn-open-tutorial'),
    btnToggleSfx: document.getElementById('btn-toggle-sfx'),
    btnOpenAdmin: document.getElementById('btn-open-admin'),

    missionDayBadge: document.getElementById('mission-day-badge'),
    masteredBadge: document.getElementById('mastered-badge'),
    progressBarTrack: document.getElementById('progress-bar-track'),
    progressBarFill: document.getElementById('progress-bar-fill'),
    progressLabel: document.getElementById('progress-label'),

    // Flashcard
    missionArena: document.getElementById('mission-arena'),
    flashcard: document.getElementById('flashcard'),
    cardCounter: document.getElementById('card-counter'),
    cardLevelBadge: document.getElementById('card-level-badge'),
    cardEnglish: document.getElementById('card-english'),
    btnSpeakNormal: document.getElementById('btn-speak-normal'),
    btnSpeakSlow: document.getElementById('btn-speak-slow'),
    revealArea: document.getElementById('reveal-area'),
    btnReveal: document.getElementById('btn-reveal'),
    cardAnswer: document.getElementById('card-answer'),
    cardPronunciation: document.getElementById('card-pronunciation'),
    cardTranslation: document.getElementById('card-translation'),
    srsEasySub: document.getElementById('srs-easy-sub'),

    // Celebration
    missionComplete: document.getElementById('mission-complete'),
    completeSubtitle: document.getElementById('complete-subtitle'),
    completeStreak: document.getElementById('complete-streak'),
    completeReviewed: document.getElementById('complete-reviewed'),
    completeMastered: document.getElementById('complete-mastered'),
    completeReminderTime: document.getElementById('complete-reminder-time'),
    btnCompleteIcs: document.getElementById('btn-complete-ics'),

    // Profile Modal
    modalProfile: document.getElementById('modal-profile'),
    profileForm: document.getElementById('profile-form'),
    profileAvatars: document.getElementById('profile-avatars'),
    profileName: document.getElementById('profile-name'),
    profileTime: document.getElementById('profile-time'),
    btnProfileIcs: document.getElementById('btn-profile-ics'),

    // PIN Modal
    modalPin: document.getElementById('modal-pin'),
    pinTitle: document.getElementById('pin-title'),
    pinSubtitle: document.getElementById('pin-subtitle'),
    pinDots: document.getElementById('pin-dots'),
    pinError: document.getElementById('pin-error'),
    btnForgotPin: document.getElementById('btn-forgot-pin'),
    pinRecoveryBox: document.getElementById('pin-recovery-box'),
    recoveryWord: document.getElementById('recovery-word'),
    recoveryMathQuestion: document.getElementById('recovery-math-question'),
    recoveryMath: document.getElementById('recovery-math'),
    recoveryError: document.getElementById('recovery-error'),
    btnCancelRecovery: document.getElementById('btn-cancel-recovery'),

    // Admin Modal
    modalAdmin: document.getElementById('modal-admin'),
    adminDefaultPinAlert: document.getElementById('admin-default-pin-alert'),
    btnBannerChangePin: document.getElementById('btn-banner-change-pin'),
    btnChangePin: document.getElementById('btn-change-pin'),
    btnShareWhatsapp: document.getElementById('btn-share-whatsapp'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    adminCurrentDay: document.getElementById('admin-current-day'),
    adminStartDate: document.getElementById('admin-start-date'),
    adminDayNumber: document.getElementById('admin-day-number'),
    btnDayPrev: document.getElementById('btn-day-prev'),
    btnDayNext: document.getElementById('btn-day-next'),

    phraseFormTitle: document.getElementById('phrase-form-title'),
    phraseForm: document.getElementById('phrase-form'),
    phraseEditId: document.getElementById('phrase-edit-id'),
    phraseEn: document.getElementById('phrase-en'),
    phrasePron: document.getElementById('phrase-pron'),
    phrasePt: document.getElementById('phrase-pt'),
    phraseDay: document.getElementById('phrase-day'),
    btnCancelEdit: document.getElementById('btn-cancel-edit'),
    btnSavePhrase: document.getElementById('btn-save-phrase'),

    adminPhraseCount: document.getElementById('admin-phrase-count'),
    adminDayFilters: document.getElementById('admin-day-filters'),
    adminPhraseList: document.getElementById('admin-phrase-list'),
    btnResetMission: document.getElementById('btn-reset-mission'),

    // Tutorial Modal
    modalTutorial: document.getElementById('modal-tutorial'),
    tutorialStepCounter: document.getElementById('tutorial-step-counter'),
    tutorialDots: document.getElementById('tutorial-dots'),
    tutorialSlideContent: document.getElementById('tutorial-slide-content'),
    btnTutorialPrev: document.getElementById('btn-tutorial-prev'),
    btnTutorialNext: document.getElementById('btn-tutorial-next')
  };

  /* =========================================================
     APP RUNTIME VARIABLES
  ========================================================= */
  let state = loadState();
  let sessionQueue = [];
  let selectedOnboardingAvatar = state.profile.avatar || '🚀';
  let selectedProfileAvatar = state.profile.avatar || '🚀';
  let celebrationFired = false;
  let adminDayFilter = 'all';

  // PIN modal state machine
  let pinMode = 'verify'; // 'verify' | 'change_first' | 'change_confirm'
  let pinBuffer = '';
  let pinFirstEntry = '';
  let recoveryExpectedAnswer = 56;

  // Tutorial modal state
  let tutorialStepIndex = 0;

  /* =========================================================
     AVATAR PICKER RENDERER
  ========================================================= */
  function renderAvatarPicker(container, selected, onSelect) {
    container.innerHTML = '';
    AVATARS.forEach((emoji) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `avatar-option${emoji === selected ? ' selected' : ''}`;
      btn.textContent = emoji;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', emoji === selected ? 'true' : 'false');
      btn.addEventListener('click', () => {
        onSelect(emoji);
        renderAvatarPicker(container, emoji, onSelect);
      });
      container.appendChild(btn);
    });
  }

  /* =========================================================
     MAIN UI RENDERING
  ========================================================= */
  function getMasteredCount() {
    const validIds = new Set(state.cards.map((c) => c.id));
    let count = 0;
    Object.entries(state.progress).forEach(([id, prog]) => {
      if (validIds.has(id) && prog && prog.mastered) count += 1;
    });
    return count;
  }

  function getLevelLabel(prog) {
    if (!prog || prog.level === 0) return { text: 'Novo ✨', cls: '' };
    if (prog.mastered || prog.level >= 4) return { text: 'Dominado ⭐', cls: 'level-mastered' };
    if (prog.level === 1) return { text: 'Nível 1 🌱', cls: 'level-rising' };
    if (prog.level === 2) return { text: 'Nível 2 🔥', cls: 'level-rising' };
    return { text: 'Nível 3 ⚡', cls: 'level-rising' };
  }

  function renderView() {
    if (!state.profile.name) {
      el.viewOnboarding.classList.remove('hidden');
      el.viewApp.classList.add('hidden');
      renderAvatarPicker(el.onboardingAvatars, selectedOnboardingAvatar, (emoji) => {
        selectedOnboardingAvatar = emoji;
      });
      el.onboardingTime.value = state.profile.reminderTime || '19:30';
      return;
    }

    el.viewOnboarding.classList.add('hidden');
    el.viewApp.classList.remove('hidden');

    ensureTodayStats();
    buildDueQueue();
    renderHeaderAndStrip();
    renderMissionArea();
  }

  function renderHeaderAndStrip() {
    const currentDay = getCurrentMissionDay();
    const masteredCount = getMasteredCount();

    el.headerAvatar.textContent = state.profile.avatar || '🚀';
    el.headerName.textContent = state.profile.name;
    el.headerStreak.textContent = String(state.stats.streak || 0);
    el.btnToggleSfx.textContent = state.profile.sfxEnabled ? '🔔' : '🔕';

    el.missionDayBadge.textContent = `🎯 Dia ${currentDay} da Missão`;
    el.masteredBadge.textContent = `⭐ ${masteredCount} ${masteredCount === 1 ? 'dominado' : 'dominados'}`;

    // Progress bar for today's mission
    const validIds = new Set(state.cards.map((c) => c.id));
    const doneToday = (state.stats.completedCardsToday || []).filter((id) => validIds.has(id)).length;
    const remaining = sessionQueue.length;
    const totalToday = doneToday + remaining;
    const pct = totalToday === 0 ? 100 : Math.round((doneToday / totalToday) * 100);

    el.progressBarFill.style.width = `${pct}%`;
    el.progressBarTrack.setAttribute('aria-valuenow', String(pct));
    el.progressLabel.textContent = totalToday === 0
      ? 'Tudo pronto hoje!'
      : `${doneToday} de ${totalToday} hoje`;
  }

  function renderMissionArea() {
    if (sessionQueue.length === 0) {
      el.missionArena.classList.add('hidden');
      el.missionComplete.classList.remove('hidden');

      const masteredCount = getMasteredCount();
      el.completeSubtitle.textContent = `Parabéns, ${state.profile.name}! Você garantiu seu treino de inglês de hoje. Amanhã tem mais novidades te esperando!`;
      el.completeStreak.textContent = String(state.stats.streak || 0);
      el.completeReviewed.textContent = String(state.stats.reviewedTodayCount || 0);
      el.completeMastered.textContent = String(masteredCount);
      el.completeReminderTime.textContent = state.profile.reminderTime || '19:30';

      if (!celebrationFired) {
        celebrationFired = true;
        playSound('complete');
        setTimeout(() => launchConfetti({ count: 110, originY: 0.35 }), 120);
        setTimeout(() => launchConfetti({ count: 65, originY: 0.55 }), 550);
      }
      return;
    }

    celebrationFired = false;
    el.missionComplete.classList.add('hidden');
    el.missionArena.classList.remove('hidden');

    const currentCardId = sessionQueue[0];
    const card = state.cards.find((c) => c.id === currentCardId);
    if (!card) {
      sessionQueue.shift();
      renderMissionArea();
      return;
    }

    const prog = getCardProgress(card.id);
    const levelInfo = getLevelLabel(prog);

    const validIds = new Set(state.cards.map((c) => c.id));
    const doneToday = (state.stats.completedCardsToday || []).filter((id) => validIds.has(id)).length;
    const totalToday = doneToday + sessionQueue.length;
    const currentIndex = Math.min(doneToday + 1, totalToday);

    el.cardCounter.textContent = `Cartão ${currentIndex} de ${totalToday}`;
    el.cardLevelBadge.textContent = levelInfo.text;
    el.cardLevelBadge.className = `level-badge ${levelInfo.cls}`.trim();

    el.cardEnglish.textContent = card.en;
    el.cardPronunciation.textContent = card.pron;
    el.cardTranslation.textContent = card.pt;

    const nextEasyDays = getEasyIntervalDays(prog.level || 0);
    el.srsEasySub.textContent = nextEasyDays === 15
      ? '15 dias (Dominado ⭐)'
      : `Volta em ${nextEasyDays} dias`;

    // Reset reveal state
    el.revealArea.classList.remove('hidden');
    el.cardAnswer.classList.add('hidden');

    // Trigger card enter animation
    el.flashcard.classList.remove('anim-enter', 'anim-pop', 'anim-wobble');
    void el.flashcard.offsetWidth;
    el.flashcard.classList.add('anim-enter');
  }

  /* =========================================================
     MODAL HELPERS
  ========================================================= */
  function openModal(modalEl) {
    modalEl.classList.remove('hidden');
  }

  function closeModal(modalEl) {
    modalEl.classList.add('hidden');
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      const target = document.getElementById(targetId);
      if (target) closeModal(target);
    });
  });

  // Close modal when clicking backdrop
  [el.modalProfile, el.modalPin, el.modalAdmin, el.modalTutorial].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  /* =========================================================
     GUIDED INTERACTIVE TUTORIAL LOGIC
  ========================================================= */
  function openTutorialModal(startAt = 0) {
    tutorialStepIndex = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, startAt));
    renderTutorialStep();
    openModal(el.modalTutorial);
  }

  function renderTutorialStep() {
    const step = TUTORIAL_STEPS[tutorialStepIndex];
    const total = TUTORIAL_STEPS.length;

    el.tutorialStepCounter.textContent = `Passo ${tutorialStepIndex + 1} de ${total}`;

    el.tutorialDots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = `tutorial-dot${i === tutorialStepIndex ? ' active' : ''}`;
      el.tutorialDots.appendChild(dot);
    }

    const itemsHtml = step.items
      .map(
        (it) => `
        <div class="tutorial-item">
          <span class="tutorial-item-icon" aria-hidden="true">${it.icon}</span>
          <span>${it.html}</span>
        </div>`
      )
      .join('');

    el.tutorialSlideContent.innerHTML = `
      <div class="tutorial-icon" aria-hidden="true">${step.icon}</div>
      <h3>${step.title}</h3>
      <p>${step.desc}</p>
      <div class="tutorial-list">${itemsHtml}</div>
      <div class="tutorial-tip">${step.tip}</div>
    `;

    el.btnTutorialPrev.disabled = tutorialStepIndex === 0;
    el.btnTutorialPrev.style.visibility = tutorialStepIndex === 0 ? 'hidden' : 'visible';
    el.btnTutorialNext.textContent = tutorialStepIndex === total - 1
      ? 'Entendi, vamos lá! 🚀'
      : 'Próximo →';
  }

  /* =========================================================
     PIN MODAL LOGIC (Anti-Spoiler Admin Protection + Recovery)
  ========================================================= */
  function hidePinRecovery() {
    el.pinRecoveryBox.classList.add('hidden');
    el.recoveryError.textContent = '';
    el.recoveryWord.value = '';
    el.recoveryMath.value = '';
  }

  function showPinRecovery() {
    const pairs = [
      [6, 7],
      [7, 8],
      [8, 6],
      [9, 7],
      [8, 9],
      [6, 9]
    ];
    const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
    recoveryExpectedAnswer = a * b;
    el.recoveryMathQuestion.textContent = `${a} × ${b}`;
    el.recoveryError.textContent = '';
    el.recoveryWord.value = '';
    el.recoveryMath.value = '';
    el.pinRecoveryBox.classList.remove('hidden');
    el.recoveryWord.focus();
  }

  function openPinModal(mode) {
    pinMode = mode;
    pinBuffer = '';
    pinFirstEntry = '';
    el.pinError.textContent = '';
    hidePinRecovery();
    el.btnForgotPin.classList.toggle('hidden', mode !== 'verify');
    updatePinUI();
    openModal(el.modalPin);
  }

  function updatePinUI() {
    if (pinMode === 'verify') {
      el.pinTitle.textContent = 'Área do Mestre 🔒';
      el.pinSubtitle.textContent = 'Digite o PIN de 4 dígitos do administrador.';
    } else if (pinMode === 'change_first') {
      el.pinTitle.textContent = 'Novo PIN do Mestre 🔑';
      el.pinSubtitle.textContent = 'Digite o novo PIN de 4 dígitos que deseja usar.';
    } else if (pinMode === 'change_confirm') {
      el.pinTitle.textContent = 'Confirmar Novo PIN 🔑';
      el.pinSubtitle.textContent = 'Repita o novo PIN de 4 dígitos para salvar.';
    }

    const dots = el.pinDots.querySelectorAll('.pin-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < pinBuffer.length);
    });
  }

  function shakePinError(msg) {
    el.pinError.textContent = msg;
    el.pinDots.classList.remove('shake');
    void el.pinDots.offsetWidth;
    el.pinDots.classList.add('shake');
    pinBuffer = '';
    setTimeout(updatePinUI, 240);
  }

  function handlePinKey(key) {
    el.pinError.textContent = '';
    if (key === 'clear') {
      pinBuffer = '';
      updatePinUI();
      return;
    }
    if (key === 'back') {
      pinBuffer = pinBuffer.slice(0, -1);
      updatePinUI();
      return;
    }
    if (!/^\d$/.test(key) || pinBuffer.length >= 4) return;

    pinBuffer += key;
    updatePinUI();

    if (pinBuffer.length === 4) {
      setTimeout(processCompletePin, 120);
    }
  }

  function processCompletePin() {
    if (pinMode === 'change_first') {
      pinFirstEntry = pinBuffer;
      pinBuffer = '';
      pinMode = 'change_confirm';
      updatePinUI();
      return;
    }

    if (pinMode === 'change_confirm') {
      if (pinBuffer !== pinFirstEntry) {
        pinMode = 'change_first';
        pinFirstEntry = '';
        shakePinError('Os PINs não coincidem. Tente novamente.');
        return;
      }
      state.adminPin = pinBuffer;
      saveState();
      closeModal(el.modalPin);
      renderAdminPanel();
      showToast('🔑 PIN alterado com sucesso!', 'success');
      return;
    }

    if (pinMode === 'verify') {
      if (pinBuffer === (state.adminPin || DEFAULT_PIN)) {
        closeModal(el.modalPin);
        openAdminModal();
      } else {
        shakePinError('PIN incorreto. Tente novamente.');
      }
    }
  }

  document.querySelectorAll('.key-btn').forEach((btn) => {
    btn.addEventListener('click', () => handlePinKey(btn.getAttribute('data-key')));
  });

  el.btnForgotPin.addEventListener('click', () => {
    if (el.pinRecoveryBox.classList.contains('hidden')) {
      showPinRecovery();
    } else {
      hidePinRecovery();
    }
  });

  el.btnCancelRecovery.addEventListener('click', hidePinRecovery);

  el.pinRecoveryBox.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = el.recoveryWord.value.trim().toUpperCase();
    const answer = parseInt(el.recoveryMath.value.trim(), 10);

    if (word !== 'MESTRE') {
      el.recoveryError.textContent = 'Digite exatamente a palavra MESTRE no campo 1.';
      el.recoveryWord.focus();
      return;
    }
    if (answer !== recoveryExpectedAnswer) {
      el.recoveryError.textContent = 'Resultado da conta incorreto. Tente novamente.';
      el.recoveryMath.focus();
      return;
    }

    state.adminPin = DEFAULT_PIN;
    saveState();
    hidePinRecovery();
    closeModal(el.modalPin);
    openAdminModal();
    showToast('🔓 PIN redefinido para 1234! Todo o seu progresso foi mantido.', 'success');
  });

  document.addEventListener('keydown', (e) => {
    if (!el.modalPin.classList.contains('hidden')) {
      // Do not intercept typing when filling out the adult PIN recovery inputs
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
        if (e.key === 'Escape') closeModal(el.modalPin);
        return;
      }
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        handlePinKey(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handlePinKey('back');
      } else if (e.key === 'Escape') {
        closeModal(el.modalPin);
      }
    } else if (e.key === 'Escape') {
      closeModal(el.modalProfile);
      closeModal(el.modalAdmin);
      closeModal(el.modalTutorial);
    }
  });

  /* =========================================================
     MASTER ADMIN MODAL (CRUD, DAY CONTROL, WHATSAPP SHARE)
  ========================================================= */
  function openAdminModal() {
    resetPhraseForm();
    renderAdminPanel();
    openModal(el.modalAdmin);
  }

  function resetPhraseForm() {
    el.phraseEditId.value = '';
    el.phraseEn.value = '';
    el.phrasePron.value = '';
    el.phrasePt.value = '';
    const maxDay = state.cards.reduce((max, c) => Math.max(max, c.day), 1);
    el.phraseDay.value = String(maxDay);
    el.phraseFormTitle.textContent = '➕ Adicionar Nova Frase';
    el.btnSavePhrase.textContent = 'Adicionar Frase';
    el.btnCancelEdit.classList.add('hidden');
  }

  function renderAdminPanel() {
    const currentDay = getCurrentMissionDay();
    el.adminDefaultPinAlert.classList.toggle('hidden', state.adminPin !== DEFAULT_PIN);
    el.adminCurrentDay.textContent = `Dia ${currentDay}`;
    el.adminDayNumber.textContent = String(currentDay);
    el.adminStartDate.textContent = formatDateBR(state.missionStartDate);
    el.btnDayPrev.disabled = currentDay <= 1;

    el.adminPhraseCount.textContent = String(state.cards.length);

    // Day filters
    const uniqueDays = [...new Set(state.cards.map((c) => c.day))].sort((a, b) => a - b);
    if (adminDayFilter !== 'all' && !uniqueDays.includes(Number(adminDayFilter))) {
      adminDayFilter = 'all';
    }

    el.adminDayFilters.innerHTML = '';
    const allPill = document.createElement('button');
    allPill.type = 'button';
    allPill.className = `filter-pill${adminDayFilter === 'all' ? ' active' : ''}`;
    allPill.textContent = `Todos (${state.cards.length})`;
    allPill.addEventListener('click', () => {
      adminDayFilter = 'all';
      renderAdminPanel();
    });
    el.adminDayFilters.appendChild(allPill);

    uniqueDays.forEach((day) => {
      const count = state.cards.filter((c) => c.day === day).length;
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `filter-pill${String(adminDayFilter) === String(day) ? ' active' : ''}`;
      pill.textContent = `Dia ${day} (${count})`;
      pill.addEventListener('click', () => {
        adminDayFilter = String(day);
        renderAdminPanel();
      });
      el.adminDayFilters.appendChild(pill);
    });

    // Phrase list
    const filtered = state.cards
      .filter((c) => adminDayFilter === 'all' || String(c.day) === String(adminDayFilter))
      .sort((a, b) => a.day - b.day);

    el.adminPhraseList.innerHTML = '';
    if (filtered.length === 0) {
      el.adminPhraseList.innerHTML = '<div class="empty-list">Nenhuma frase cadastrada neste filtro ainda.</div>';
      return;
    }

    filtered.forEach((card) => {
      const isFuture = card.day > currentDay;
      const item = document.createElement('div');
      item.className = 'phrase-item';

      item.innerHTML = `
        <div class="phrase-item-top">
          <div class="phrase-item-en"></div>
          <span class="phrase-item-day${isFuture ? ' future-day' : ''}">
            Dia ${card.day}${isFuture ? ' 🔒' : ' ✅'}
          </span>
        </div>
        <div class="phrase-item-meta">
          <span><strong>Pronúncia:</strong> <span class="meta-pron"></span></span>
          <span><strong>Tradução:</strong> <span class="meta-pt"></span></span>
        </div>
        <div class="phrase-item-actions">
          <button type="button" class="mini-action-btn mini-edit">✏️ Editar</button>
          <button type="button" class="mini-action-btn mini-delete">🗑️ Excluir</button>
        </div>
      `;

      item.querySelector('.phrase-item-en').textContent = card.en;
      item.querySelector('.meta-pron').textContent = card.pron;
      item.querySelector('.meta-pt').textContent = card.pt;

      item.querySelector('.mini-edit').addEventListener('click', () => {
        el.phraseEditId.value = card.id;
        el.phraseEn.value = card.en;
        el.phrasePron.value = card.pron;
        el.phrasePt.value = card.pt;
        el.phraseDay.value = String(card.day);
        el.phraseFormTitle.textContent = '✏️ Editar Frase';
        el.btnSavePhrase.textContent = 'Salvar Alterações';
        el.btnCancelEdit.classList.remove('hidden');
        el.phraseEn.focus();
        el.phraseForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });

      item.querySelector('.mini-delete').addEventListener('click', () => {
        if (!window.confirm(`Excluir a frase "${card.en}"?`)) return;
        state.cards = state.cards.filter((c) => c.id !== card.id);
        delete state.progress[card.id];
        sessionQueue = sessionQueue.filter((id) => id !== card.id);
        saveState();
        renderAdminPanel();
        renderView();
        showToast('Frase excluída.', 'info');
      });

      el.adminPhraseList.appendChild(item);
    });
  }

  /* =========================================================
     EVENT LISTENERS
  ========================================================= */

  // Onboarding: Save Reminder (.ics) & Open Tutorial
  el.btnOnboardingIcs.addEventListener('click', () => {
    downloadReminderICS(el.onboardingName.value.trim(), el.onboardingTime.value);
  });

  el.btnOnboardingTutorial.addEventListener('click', () => {
    openTutorialModal(0);
  });

  // Onboarding: Submit
  el.onboardingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.onboardingName.value.trim();
    if (!name) {
      el.onboardingName.focus();
      showToast('Digite seu nome para começar! 😊', 'warn');
      return;
    }
    state.profile.name = name;
    state.profile.avatar = selectedOnboardingAvatar;
    state.profile.reminderTime = el.onboardingTime.value || '19:30';
    if (!state.missionStartDate) {
      state.missionStartDate = getTodayISO();
    }
    const shouldShowTutorial = !state.profile.tutorialSeen;
    state.profile.tutorialSeen = true;
    saveState();
    renderView();
    showToast(`Bem-vindo(a), ${name}! Vamos subir de nível! 🚀`, 'success');
    if (shouldShowTutorial) {
      setTimeout(() => openTutorialModal(0), 320);
    }
  });

  // Tutorial Navigation
  el.btnOpenTutorial.addEventListener('click', () => {
    openTutorialModal(0);
  });

  el.btnTutorialPrev.addEventListener('click', () => {
    if (tutorialStepIndex > 0) {
      tutorialStepIndex -= 1;
      renderTutorialStep();
    }
  });

  el.btnTutorialNext.addEventListener('click', () => {
    if (tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
      tutorialStepIndex += 1;
      renderTutorialStep();
    } else {
      state.profile.tutorialSeen = true;
      saveState();
      closeModal(el.modalTutorial);
    }
  });

  // Header: Profile Modal
  el.btnOpenProfile.addEventListener('click', () => {
    selectedProfileAvatar = state.profile.avatar || '🚀';
    renderAvatarPicker(el.profileAvatars, selectedProfileAvatar, (emoji) => {
      selectedProfileAvatar = emoji;
    });
    el.profileName.value = state.profile.name;
    el.profileTime.value = state.profile.reminderTime || '19:30';
    openModal(el.modalProfile);
  });

  el.btnProfileIcs.addEventListener('click', () => {
    downloadReminderICS(el.profileName.value.trim(), el.profileTime.value);
  });

  el.profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.profileName.value.trim();
    if (!name) {
      el.profileName.focus();
      showToast('O nome não pode ficar vazio.', 'warn');
      return;
    }
    state.profile.name = name;
    state.profile.avatar = selectedProfileAvatar;
    state.profile.reminderTime = el.profileTime.value || '19:30';
    saveState();
    closeModal(el.modalProfile);
    renderView();
    showToast('Perfil atualizado! ✨', 'success');
  });

  // Header: Toggle Sound Effects
  el.btnToggleSfx.addEventListener('click', () => {
    state.profile.sfxEnabled = !state.profile.sfxEnabled;
    saveState();
    renderHeaderAndStrip();
    showToast(state.profile.sfxEnabled ? '🔔 Efeitos sonoros ativados' : '🔕 Efeitos sonoros silenciados', 'info');
  });

  // Header: Open Master Admin (PIN Protected — default 1234)
  el.btnOpenAdmin.addEventListener('click', () => {
    openPinModal('verify');
  });

  // Celebration: Download Reminder (.ics)
  el.btnCompleteIcs.addEventListener('click', () => {
    downloadReminderICS(state.profile.name, state.profile.reminderTime);
  });

  // Flashcard: Audio Buttons (en-US Normal & Turtle)
  el.btnSpeakNormal.addEventListener('click', () => {
    const text = el.cardEnglish.textContent;
    speakPhrase(text, 1.0, el.btnSpeakNormal);
  });

  el.btnSpeakSlow.addEventListener('click', () => {
    const text = el.cardEnglish.textContent;
    speakPhrase(text, 0.6, el.btnSpeakSlow);
  });

  // Flashcard: Reveal Hint & Translation
  el.btnReveal.addEventListener('click', () => {
    el.revealArea.classList.add('hidden');
    el.cardAnswer.classList.remove('hidden');
  });

  // Flashcard: Spaced Repetition Rating Buttons
  document.querySelectorAll('.srs-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (sessionQueue.length === 0) return;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      clearSpeakingButtons();

      const rating = btn.getAttribute('data-rating');
      const cardId = sessionQueue[0];

      el.flashcard.classList.remove('anim-enter', 'anim-pop', 'anim-wobble');
      void el.flashcard.offsetWidth;
      el.flashcard.classList.add(rating === 'blank' ? 'anim-wobble' : 'anim-pop');

      setTimeout(() => {
        applyCardFeedback(cardId, rating);
        renderHeaderAndStrip();
        renderMissionArea();
      }, 210);
    });
  });

  // Admin: Change PIN
  el.btnChangePin.addEventListener('click', () => {
    openPinModal('change_first');
  });

  el.btnBannerChangePin.addEventListener('click', () => {
    openPinModal('change_first');
  });

  // Admin: Day Stepper
  el.btnDayPrev.addEventListener('click', () => {
    const currentDay = getCurrentMissionDay();
    if (currentDay <= 1) return;
    state.missionStartDate = addDaysISO(state.missionStartDate, 1);
    saveState();
    sessionQueue = [];
    renderAdminPanel();
    renderView();
  });

  el.btnDayNext.addEventListener('click', () => {
    state.missionStartDate = addDaysISO(state.missionStartDate, -1);
    saveState();
    sessionQueue = [];
    celebrationFired = false;
    renderAdminPanel();
    renderView();
    showToast(`🎯 Liberado até o Dia ${getCurrentMissionDay()} da Missão!`, 'info');
  });

  // Admin: Add / Edit Phrase Form
  el.btnCancelEdit.addEventListener('click', resetPhraseForm);

  el.phraseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = el.phraseEditId.value.trim();
    const en = el.phraseEn.value.trim();
    const pron = el.phrasePron.value.trim();
    const pt = el.phrasePt.value.trim();
    const day = Math.max(1, Math.min(365, parseInt(el.phraseDay.value, 10) || 1));

    if (!en || !pron || !pt) {
      showToast('Preencha todos os campos da frase.', 'warn');
      return;
    }

    if (editId) {
      const idx = state.cards.findIndex((c) => c.id === editId);
      if (idx !== -1) {
        state.cards[idx] = { ...state.cards[idx], en, pron, pt, day };
        showToast('Frase atualizada com sucesso! ✏️', 'success');
      }
    } else {
      state.cards.push({
        id: generateId(),
        en,
        pron,
        pt,
        day
      });
      showToast(`Frase adicionada ao Dia ${day}! 🎉`, 'success');
    }

    saveState();
    resetPhraseForm();
    renderAdminPanel();
    renderView();
  });

  // Admin: Share Mission on WhatsApp
  el.btnShareWhatsapp.addEventListener('click', () => {
    const shareUrl = buildMissionShareUrl();
    const text =
      `🚀 *Projeto Level Up — Missão de Inglês da Família!*\n\n` +
      `Toque no link abaixo para receber as ${state.cards.length} frases atualizadas no seu app (seu progresso individual será mantido!):\n\n` +
      `${shareUrl}`;

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Abrindo WhatsApp com o link da missão! 💬', 'success');
  });

  // Admin: Copy Share Link
  el.btnCopyLink.addEventListener('click', async () => {
    const shareUrl = buildMissionShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('🔗 Link da missão copiado! Agora é só colar no grupo.', 'success');
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      window.prompt('Copie o link abaixo para enviar à família:', shareUrl);
    }
  });

  // Admin: Reset Default Mission 1
  el.btnResetMission.addEventListener('click', () => {
    if (!window.confirm('Deseja restaurar as 9 frases originais da Missão 1? Seu progresso nas frases compatíveis será mantido.')) {
      return;
    }
    state.cards = DEFAULT_CARDS.map((c) => ({ ...c }));
    saveState();
    sessionQueue = [];
    resetPhraseForm();
    renderAdminPanel();
    renderView();
    showToast('Missão 1 padrão restaurada! 🔄', 'success');
  });

  /* =========================================================
     BOOT & PWA SERVICE WORKER REGISTRATION
  ========================================================= */
  function boot() {
    const importedCount = checkAndImportSharedMission();
    renderView();

    if (importedCount) {
      showToast(
        `🎉 Nova Missão importada! ${importedCount} frases sincronizadas mantendo seu progresso!`,
        'success'
      );
    }

    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  boot();
})();
