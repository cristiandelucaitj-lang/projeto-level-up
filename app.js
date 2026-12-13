/* =========================================================
   PROJETO LEVEL UP: CORE APPLICATION ENGINE
   100% LocalStorage • Offline-Ready PWA • Zero Tracking
========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'projeto_level_up_state_v1';
  const DEFAULT_PIN = '1234';
  const APP_VERSION = 'v2.3';
  const TUTORIAL_VERSION = 13;
  const AVATARS = ['🚀', '🦁', '🦊', '🐼', '🦄', '🎮', '⚡', '🌟', '🐯', '🦋', '🎧', '⚽'];
  const WEEKDAYS = [
    { idx: 0, short: 'D', name: 'Dom', ics: 'SU' },
    { idx: 1, short: 'S', name: 'Seg', ics: 'MO' },
    { idx: 2, short: 'T', name: 'Ter', ics: 'TU' },
    { idx: 3, short: 'Q', name: 'Qua', ics: 'WE' },
    { idx: 4, short: 'Q', name: 'Qui', ics: 'TH' },
    { idx: 5, short: 'S', name: 'Sex', ics: 'FR' },
    { idx: 6, short: 'S', name: 'Sáb', ics: 'SA' }
  ];
  const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

  const TUTORIAL_WHATS_NEW = [
    {
      icon: '🗺️',
      title: 'Missões Organizadas na Jornada',
      text: 'Toque na chama 🔥 para ver cada missão, clicar no nome para abrir as etapas e até desbloquear uma etapa por ali mesmo!'
    },
    {
      icon: '🚀',
      title: 'Pronto para Novas Missões',
      text: 'Agora o Mestre pode criar Missão 2, Missão 3 e muito mais direto pelo app e compartilhar com a família.'
    }
  ];

  const DEFAULT_MISSIONS = [
    {
      id: 'm1',
      order: 1,
      title: 'Missão 1: Debaixo da Ponte',
      subtitle: 'Frases clássicas para destravar o ouvido',
      emoji: '🎸'
    }
  ];

  // Mapa de áudios neurais reproduzidos sob demanda online (com fallback offline automático)
  const NEURAL_AUDIO_MAP = {
    "it's okay to eat fish.": { normal: 'audio/m1-1.mp3', slow: 'audio/m1-1-slow.mp3' },
    'underneath the bridge.': { normal: 'audio/m1-2.mp3', slow: 'audio/m1-2-slow.mp3' },
    'something in the way.': { normal: 'audio/m1-3.mp3', slow: 'audio/m1-3-slow.mp3' },
    "and the animals i've trapped.": { normal: 'audio/m1-4.mp3', slow: 'audio/m1-4-slow.mp3' },
    "and i'm living off of grass.": { normal: 'audio/m1-5.mp3', slow: 'audio/m1-5-slow.mp3' },
    'have all become my pets.': { normal: 'audio/m1-6.mp3', slow: 'audio/m1-6-slow.mp3' },
    'tarp has sprung a leak.': { normal: 'audio/m1-7.mp3', slow: 'audio/m1-7-slow.mp3' },
    "'cause they don't have any feelings.": { normal: 'audio/m1-8.mp3', slow: 'audio/m1-8-slow.mp3' },
    'and the drippings from my ceiling.': { normal: 'audio/m1-9.mp3', slow: 'audio/m1-9-slow.mp3' }
  };

  const TUTORIAL_STEPS = [
    {
      icon: '🚀',
      title: '5 Minutos por Dia',
      desc: 'Aprenda inglês em família sem conta, sem login e sem spoilers.',
      items: [
        { icon: '🔒', html: '<strong>100% no seu celular:</strong> tudo fica salvo só aqui.' },
        { icon: '🔓', html: '<strong>No seu ritmo:</strong> recomendamos 2 frases novas por dia, mas você pode liberar extras.' }
      ],
      tip: '💡 Um pouquinho todo dia fixa muito melhor do que estudar horas de uma vez!'
    },
    {
      icon: '🔊',
      title: 'Ouça e Pratique',
      desc: 'Escute a frase, fale em voz alta e só depois abra a resposta.',
      items: [
        { icon: '🔊', html: '<strong>Normal e Tartaruga 🐢:</strong> voz natural online e modo offline automático se a internet cair.' },
        { icon: '👀', html: '<strong>Dica e Tradução:</strong> mostra como falar lendo em português.' }
      ],
      tip: '🗣️ Falar em voz alta destrava muito mais rápido!'
    },
    {
      icon: '🧠',
      title: 'Memória Inteligente',
      desc: 'Responda com sinceridade e o app agenda a próxima revisão:',
      items: [
        { icon: '😅', html: '<strong>Deu branco:</strong> volta hoje no fim da fila.' },
        { icon: '🤔', html: '<strong>Travou:</strong> volta amanhã.' },
        { icon: '😎', html: '<strong>Moleza!:</strong> volta em 2, 4, 7 e 15 dias (<strong>Dominado ⭐</strong>).' }
      ],
      tip: '🔁 Ao terminar, você ainda pode repetir as lições de hoje!'
    },
    {
      icon: '📱',
      title: 'Coloque na Tela Inicial',
      desc: 'Use o Level Up como um aplicativo direto na tela do celular.',
      items: [
        { icon: '🌐', html: '<strong>Saia do WhatsApp antes:</strong> toque nos 3 pontinhos e abra no <strong>Chrome</strong> ou <strong>Safari</strong>.' },
        { icon: '🤖', html: '<strong>Android:</strong> menu <strong>⋮</strong> → <em>Instalar</em>, <em>Criar atalho</em> ou <em>Adicionar à tela inicial</em>.' },
        { icon: '🍎', html: '<strong>iPhone (Safari):</strong> Compartilhar <strong>⬆️</strong> → <em>Adicionar à Tela de Início</em>.' }
      ],
      tip: '🔄 Atualizações chegam sozinhas sempre que abrir com internet.'
    },
    {
      icon: '☰',
      title: 'Jornada, Placar e Menu',
      desc: 'Tudo organizado no topo: chama (🔥), troféu (🏆) e menu (☰).',
      items: [
        { icon: '🔥', html: '<strong>Minha Jornada:</strong> toque na chama para ver sua semana e etapas.' },
        { icon: '🏆', html: '<strong>Placar da Família:</strong> mande seu link no WhatsApp e dispute o ranking!' },
        { icon: '⚙️', html: '<strong>Configurações e Mestre (☰):</strong> ajuste frases por dia, tema e cadastre frases (PIN padrão <strong>1234</strong>).' }
      ],
      tip: '✨ Quando aparecer ! no botão ❓, toque para ver as novidades!'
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
        playerId: generateId(),
        name: '',
        avatar: '🚀',
        reminderTime: '19:30',
        reminders: [
          { id: 'rem-default', time: '19:30', label: 'Em família 🌙', days: [...ALL_DAYS] }
        ],
        sfxEnabled: true,
        theme: 'auto', // 'auto' | 'light' | 'dark'
        dailyNewGoal: 2, // 2 (recomendado), 3 ou 4
        tutorialSeen: false,
        lastSeenTutorialVersion: 0
      },
      missionStartDate: getTodayISO(),
      adminPin: DEFAULT_PIN,
      missions: DEFAULT_MISSIONS.map((m) => ({ ...m })),
      cards: DEFAULT_CARDS.map((c) => ({ ...c, missionId: 'm1' })),
      unlockedExtraIds: [],
      progress: {},
      friends: [],
      stats: {
        streak: 0,
        bestStreak: 0,
        activeDates: [],
        lastActiveDate: null,
        reviewedTodayDate: getTodayISO(),
        reviewedTodayCount: 0,
        extraUnlockedToday: 0,
        totalReviews: 0,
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
      const mergedProfile = { ...base.profile, ...(parsed.profile || {}) };
      if (!mergedProfile.playerId) {
        mergedProfile.playerId = generateId();
      }
      if (!Array.isArray(parsed.profile && parsed.profile.reminders)) {
        const legacyTime = mergedProfile.reminderTime || '19:30';
        mergedProfile.reminders = [
          { id: 'rem-default', time: legacyTime, label: 'Lembrete diário ⏰', days: [...ALL_DAYS] }
        ];
      } else {
        mergedProfile.reminders = parsed.profile.reminders
          .map(sanitizeReminder)
          .filter(Boolean);
        if (mergedProfile.reminders.length === 0) {
          mergedProfile.reminders = [
            { id: 'rem-default', time: mergedProfile.reminderTime || '19:30', label: 'Em família 🌙', days: [...ALL_DAYS] }
          ];
        }
      }

      if (!['auto', 'light', 'dark'].includes(mergedProfile.theme)) {
        mergedProfile.theme = 'auto';
      }
      const parsedGoal = parseInt(mergedProfile.dailyNewGoal, 10);
      mergedProfile.dailyNewGoal = (parsedGoal >= 1 && parsedGoal <= 10) ? parsedGoal : 2;

      const mergedStats = { ...base.stats, ...(parsed.stats || {}) };
      if (typeof mergedStats.totalReviews !== 'number' || mergedStats.totalReviews < (mergedStats.reviewedTodayCount || 0)) {
        mergedStats.totalReviews = mergedStats.reviewedTodayCount || 0;
      }
      if (typeof mergedStats.bestStreak !== 'number' || mergedStats.bestStreak < (mergedStats.streak || 0)) {
        mergedStats.bestStreak = mergedStats.streak || 0;
      }
      if (!Array.isArray(mergedStats.activeDates)) {
        mergedStats.activeDates = mergedStats.lastActiveDate ? [mergedStats.lastActiveDate] : [];
      }

      const mergedMissions = Array.isArray(parsed.missions) && parsed.missions.length > 0
        ? parsed.missions.map(sanitizeMission).filter(Boolean)
        : base.missions;

      const merged = {
        profile: mergedProfile,
        missionStartDate: parsed.missionStartDate || base.missionStartDate,
        adminPin: typeof parsed.adminPin === 'string' && /^\d{4}$/.test(parsed.adminPin)
          ? parsed.adminPin
          : DEFAULT_PIN,
        missions: mergedMissions.length > 0 ? mergedMissions : base.missions,
        cards: Array.isArray(parsed.cards) && parsed.cards.length > 0
          ? parsed.cards.map(sanitizeCard).filter(Boolean)
          : base.cards,
        unlockedExtraIds: Array.isArray(parsed.unlockedExtraIds) ? parsed.unlockedExtraIds.map(String) : [],
        progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
        friends: Array.isArray(parsed.friends)
          ? parsed.friends.map(sanitizeFriend).filter(Boolean)
          : [],
        stats: mergedStats
      };
      if (merged.cards.length === 0) {
        merged.cards = base.cards;
      }
      return merged;
    } catch {
      return createInitialState();
    }
  }

  function sanitizeFriend(f) {
    if (!f || typeof f !== 'object') return null;
    const name = String(f.name || '').trim().slice(0, 28);
    if (!name) return null;
    return {
      id: String(f.id || name.toLowerCase()),
      name,
      avatar: String(f.avatar || '🚀').slice(0, 4),
      xp: Math.max(0, parseInt(f.xp, 10) || 0),
      streak: Math.max(0, parseInt(f.streak, 10) || 0),
      mastered: Math.max(0, parseInt(f.mastered, 10) || 0),
      totalReviews: Math.max(0, parseInt(f.totalReviews, 10) || 0),
      updatedAt: String(f.updatedAt || getTodayISO())
    };
  }

  function sanitizeDays(days) {
    if (!Array.isArray(days)) return [...ALL_DAYS];
    const clean = [...new Set(days.map((d) => parseInt(d, 10)).filter((d) => d >= 0 && d <= 6))].sort((a, b) => a - b);
    return clean.length > 0 ? clean : [...ALL_DAYS];
  }

  function formatReminderDays(days) {
    const clean = sanitizeDays(days);
    if (clean.length === 7) return 'Todos os dias';
    if (clean.length === 5 && clean.join(',') === '1,2,3,4,5') return 'Seg a Sex';
    if (clean.length === 2 && clean.join(',') === '0,6') return 'Fim de semana';
    return clean.map((idx) => WEEKDAYS[idx].name).join(', ');
  }

  function sanitizeReminder(r) {
    if (!r || typeof r !== 'object') return null;
    const time = /^\d{2}:\d{2}$/.test(String(r.time || '')) ? String(r.time) : '19:30';
    const label = String(r.label || '').trim() || 'Hora do inglês 🚀';
    return {
      id: String(r.id || generateId()),
      time,
      label,
      days: sanitizeDays(r.days)
    };
  }

  function sanitizeMission(m, idx = 0) {
    if (!m || typeof m !== 'object') return null;
    const title = String(m.title || '').trim().slice(0, 48);
    if (!title) return null;
    return {
      id: String(m.id || generateId()),
      order: Math.max(1, parseInt(m.order, 10) || (idx + 1)),
      title,
      subtitle: String(m.subtitle || '').trim().slice(0, 74),
      emoji: String(m.emoji || '🚀').trim().slice(0, 4) || '🚀'
    };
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
      missionId: String(c.missionId || 'm1'),
      en,
      pron: pron || '-',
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
      state.stats.extraUnlockedToday = 0;
      state.stats.completedCardsToday = [];
      saveState();
    }
  }

  /* =========================================================
     SPACED REPETITION ENGINE (SRS + HEALTHY DAILY PACE)
  ========================================================= */
  function isCardUnlocked(card) {
    const currentDay = getCurrentMissionDay();
    if (card.day <= currentDay) return true;
    return Array.isArray(state.unlockedExtraIds) && state.unlockedExtraIds.includes(card.id);
  }

  function ensureDailyGoalUnlocked() {
    const goal = Number(state.profile.dailyNewGoal) || 2;
    if (goal <= 2) return;
    const unlockedCount = state.cards.filter(isCardUnlocked).length;
    const minTarget = getCurrentMissionDay() * goal;
    if (unlockedCount >= minTarget) return;

    const locked = state.cards
      .filter((c) => !isCardUnlocked(c))
      .sort((a, b) => a.day - b.day);
    const needed = Math.min(minTarget - unlockedCount, locked.length);
    if (needed > 0) {
      if (!Array.isArray(state.unlockedExtraIds)) state.unlockedExtraIds = [];
      for (let i = 0; i < needed; i++) {
        state.unlockedExtraIds.push(locked[i].id);
      }
      saveState();
    }
  }

  function isCardDueToday(card) {
    const today = getTodayISO();
    // Anti-spoiler: mostra apenas frases liberadas até o dia atual ou desbloqueadas pelo usuário
    if (!isCardUnlocked(card)) return false;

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

    state.stats.bestStreak = Math.max(state.stats.bestStreak || 0, state.stats.streak || 0);
    if (!Array.isArray(state.stats.activeDates)) state.stats.activeDates = [];
    if (!state.stats.activeDates.includes(today)) {
      state.stats.activeDates.push(today);
      if (state.stats.activeDates.length > 45) {
        state.stats.activeDates = state.stats.activeDates.slice(-45);
      }
    }

    ensureTodayStats();
    state.stats.reviewedTodayCount += 1;
    state.stats.totalReviews = (state.stats.totalReviews || 0) + 1;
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
      v: 2,
      m: (state.missions || DEFAULT_MISSIONS).map((m) => [m.id, m.order, m.title, m.subtitle, m.emoji]),
      c: state.cards.map((c) => [c.id, c.en, c.pron, c.pt, c.day, c.missionId || 'm1'])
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

      if (Array.isArray(payload.m) && payload.m.length > 0) {
        const importedMissions = payload.m
          .map((item, idx) => Array.isArray(item)
            ? sanitizeMission({ id: item[0], order: item[1], title: item[2], subtitle: item[3], emoji: item[4] }, idx)
            : sanitizeMission(item, idx))
          .filter(Boolean);
        if (importedMissions.length > 0) {
          state.missions = importedMissions;
        }
      }

      const importedCards = payload.c
        .map((item) => {
          if (Array.isArray(item)) {
            return sanitizeCard({
              id: item[0],
              en: item[1],
              pron: item[2],
              pt: item[3],
              day: item[4],
              missionId: item[5] || 'm1'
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
     FAMILY LEADERBOARD (XP, SHARE LINK & AUTO-IMPORT)
  ========================================================= */
  function computeMyXP() {
    const streak = state.stats.streak || 0;
    const totalReviews = state.stats.totalReviews || 0;
    const mastered = getMasteredCount();
    return (streak * 20) + (totalReviews * 10) + (mastered * 35);
  }

  function getRankTitle(xp) {
    if (xp >= 700) return 'Lenda do Level Up 👑';
    if (xp >= 350) return 'Mestre das Frases ⚡';
    if (xp >= 150) return 'Fera do Inglês 🔥';
    if (xp >= 50) return 'Explorador 🚀';
    return 'Iniciante 🌱';
  }

  function buildScoreShareUrl() {
    const payload = {
      v: 1,
      id: state.profile.playerId || generateId(),
      n: state.profile.name || 'Jogador',
      a: state.profile.avatar || '🚀',
      x: computeMyXP(),
      s: state.stats.streak || 0,
      m: getMasteredCount(),
      r: state.stats.totalReviews || 0,
      d: getTodayISO()
    };
    const encoded = toBase64Url(JSON.stringify(payload));
    const baseUrl = window.location.origin === 'null'
      ? window.location.href.split('?')[0].split('#')[0]
      : `${window.location.origin}${window.location.pathname}`;
    return `${baseUrl}?placar=${encoded}`;
  }

  function checkAndImportSharedScore() {
    const params = new URLSearchParams(window.location.search);
    let encoded = params.get('placar');
    if (!encoded && window.location.hash.includes('placar=')) {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      encoded = hashParams.get('placar');
    }
    if (!encoded) return null;

    try {
      const data = JSON.parse(fromBase64Url(encoded));
      const friend = sanitizeFriend({
        id: data.id,
        name: data.n,
        avatar: data.a,
        xp: data.x,
        streak: data.s,
        mastered: data.m,
        totalReviews: data.r,
        updatedAt: data.d
      });
      if (!friend) return null;

      // Ignore if the user opened their own score link
      if (friend.id !== state.profile.playerId) {
        if (!Array.isArray(state.friends)) state.friends = [];
        const existingIdx = state.friends.findIndex(
          (f) => f.id === friend.id || f.name.toLowerCase() === friend.name.toLowerCase()
        );
        if (existingIdx !== -1) {
          state.friends[existingIdx] = friend;
        } else {
          state.friends.push(friend);
        }
        saveState();
      }

      try {
        const cleanUrl = `${window.location.pathname}${window.location.hash.includes('placar=') ? '' : window.location.hash}`;
        window.history.replaceState({}, document.title, cleanUrl);
      } catch {
        // Ignore on file:// origins
      }

      return friend;
    } catch {
      return null;
    }
  }

  /* =========================================================
     CALENDAR .ICS GENERATOR (Supports Multiple Daily Reminders)
  ========================================================= */
  function escapeICS(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function formatRemindersSummary(reminders) {
    if (!Array.isArray(reminders) || reminders.length === 0) {
      return 'Nenhum horário configurado';
    }
    return [...reminders]
      .sort((a, b) => a.time.localeCompare(b.time))
      .map((r) => r.time)
      .join(' • ');
  }

  function downloadRemindersICS(userName, remindersList) {
    const cleanName = (userName || state.profile.name || 'Família').trim();
    const list = Array.isArray(remindersList) && remindersList.length > 0
      ? remindersList
      : [{ id: 'rem-fallback', time: state.profile.reminderTime || '19:30', label: 'Missão de Inglês' }];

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

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Projeto Level Up//Familia Ingles//PT-BR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    list.forEach((rem, idx) => {
      const [hStr, mStr] = (rem.time || '19:30').split(':');
      const hour = Math.max(0, Math.min(23, parseInt(hStr, 10) || 19));
      const minute = Math.max(0, Math.min(59, parseInt(mStr, 10) || 30));

      const start = new Date();
      start.setHours(hour, minute, 0, 0);
      const end = new Date(start.getTime() + 10 * 60000);

      const labelPart = rem.label ? ` (${rem.label})` : '';
      const days = sanitizeDays(rem.days);
      const rrule = days.length === 7
        ? 'RRULE:FREQ=DAILY'
        : `RRULE:FREQ=WEEKLY;BYDAY=${days.map((idx) => WEEKDAYS[idx].ics).join(',')}`;
      const description = `Olá, ${cleanName}! Só 5 minutinhos para sua missão de inglês no Projeto Level Up${labelPart}. Repetição espaçada é o segredo da fluência! 🚀${appLink}`;

      icsLines.push(
        'BEGIN:VEVENT',
        `UID:levelup-${Date.now()}-${idx}@projeto-level-up.local`,
        `DTSTAMP:${nowUtc}`,
        `DTSTART:${fmtLocal(start)}`,
        `DTEND:${fmtLocal(end)}`,
        rrule,
        `SUMMARY:${escapeICS(`🚀 Projeto Level Up${labelPart}`)}`,
        `DESCRIPTION:${escapeICS(description)}`,
        'BEGIN:VALARM',
        'TRIGGER:PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeICS(`Hora dos seus 5 minutos de inglês, ${cleanName}!`)}`,
        'END:VALARM',
        'END:VEVENT'
      );
    });

    icsLines.push('END:VCALENDAR');

    const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = list.length === 1
      ? `projeto-level-up-${list[0].time.replace(':', 'h')}.ics`
      : 'projeto-level-up-lembretes.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);

    const msg = list.length === 1
      ? `📅 Lembrete das ${list[0].time} baixado! Abra o arquivo para salvar na agenda.`
      : `📅 ${list.length} lembretes (${formatRemindersSummary(list)}) baixados em um único arquivo .ics!`;
    showToast(msg, 'success');
  }

  /* =========================================================
     HYBRID AUDIO ENGINE (Neural MP3 Offline + Web Speech Fallback)
  ========================================================= */
  let cachedVoices = [];
  let activeAudio = null;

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

  function scoreEnglishVoice(voice) {
    let score = 0;
    const name = (voice.name || '').toLowerCase();
    const lang = (voice.lang || '').toLowerCase();

    if (lang === 'en-us' || lang === 'en_us') score += 50;
    else if (lang.startsWith('en')) score += 15;
    else return -1;

    // Prioritize natural/neural/network voices over robotic local fallbacks
    if (/natural|neural|online|premium|enhanced/i.test(name)) score += 45;
    if (/aria|ava|andrew|jenny|guy|emma|brian/i.test(name)) score += 35;
    if (/google us english/i.test(name)) score += 32;
    if (/network/i.test(name)) score += 28;
    if (/samantha|alex|allison|nicky|aaron/i.test(name)) score += 22;
    if (!voice.localService) score += 12;
    if (/compact|espeak/i.test(name)) score -= 30;

    return score;
  }

  function pickEnglishUSVoice() {
    if (!cachedVoices.length && 'speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
    if (!cachedVoices.length) return null;

    let bestVoice = null;
    let bestScore = -1;
    for (const v of cachedVoices) {
      const s = scoreEnglishVoice(v);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }
    return bestVoice;
  }

  function clearSpeakingButtons() {
    el.btnSpeakNormal.classList.remove('is-speaking');
    el.btnSpeakSlow.classList.remove('is-speaking');
  }

  function stopAllAudio() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch {
        // Ignore pause errors
      }
      activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    clearSpeakingButtons();
  }

  function speakWithWebSpeech(text, rate, buttonEl) {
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

  function speakPhrase(text, rate, buttonEl) {
    stopAllAudio();
    const isSlow = rate < 0.85;
    const normKey = String(text || '').trim().toLowerCase();
    const neuralEntry = NEURAL_AUDIO_MAP[normKey];
    const isOnline = typeof navigator.onLine === 'boolean' ? navigator.onLine : true;

    if (neuralEntry && isOnline) {
      const src = isSlow ? neuralEntry.slow : neuralEntry.normal;
      try {
        const audio = new Audio(src);
        activeAudio = audio;
        let fellBack = false;

        const fallbackToSpeech = () => {
          if (fellBack) return;
          fellBack = true;
          if (activeAudio === audio) activeAudio = null;
          speakWithWebSpeech(text, rate, buttonEl);
        };

        audio.onended = () => {
          if (activeAudio === audio) {
            activeAudio = null;
            clearSpeakingButtons();
          }
        };
        audio.onerror = fallbackToSpeech;

        if (buttonEl) buttonEl.classList.add('is-speaking');
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(fallbackToSpeech);
        }
        return;
      } catch {
        // Fall through to Web Speech API
      }
    }

    speakWithWebSpeech(text, rate, buttonEl);
  }

  /* =========================================================
     MICRO SOUND EFFECTS (Web Audio API — Mobile Gesture Unlocked)
  ========================================================= */
  let audioCtx = null;

  function ensureAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    return audioCtx;
  }

  function unlockAudioContext() {
    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      // Play a 1-sample silent buffer inside user gesture to unlock iOS Safari & Android WebViews
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore unlock errors
    }
  }

  ['pointerdown', 'touchstart', 'click'].forEach((evtName) => {
    document.addEventListener(evtName, unlockAudioContext, { passive: true, once: true });
  });

  function playTone(freq, duration, delay = 0, type = 'sine', volume = 0.18) {
    if (!state.profile.sfxEnabled) return;

    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;

      // Never queue delayed sounds while AudioContext is suspended (avoids phantom sound on later clicks)
      if (ctx.state !== 'running') return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.025);
    } catch {
      // Audio playback blocked or unsupported
    }
  }

  function playSound(kind) {
    if (kind === 'easy') {
      playTone(523.25, 0.14, 0, 'triangle', 0.18);
      playTone(659.25, 0.14, 0.08, 'triangle', 0.18);
      playTone(783.99, 0.24, 0.16, 'triangle', 0.2);
    } else if (kind === 'stuck') {
      playTone(440, 0.15, 0, 'sine', 0.15);
      playTone(493.88, 0.18, 0.09, 'sine', 0.15);
    } else if (kind === 'blank') {
      playTone(330, 0.16, 0, 'sine', 0.14);
      playTone(293.66, 0.2, 0.1, 'sine', 0.14);
    } else if (kind === 'complete') {
      playTone(523.25, 0.16, 0, 'triangle', 0.18);
      playTone(659.25, 0.16, 0.1, 'triangle', 0.18);
      playTone(783.99, 0.16, 0.2, 'triangle', 0.18);
      playTone(1046.5, 0.42, 0.3, 'triangle', 0.22);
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
    viewMission: document.getElementById('view-mission'),
    viewProfile: document.getElementById('view-profile'),
    viewLeaderboard: document.getElementById('view-leaderboard'),
    viewFeedback: document.getElementById('view-feedback'),
    viewSettings: document.getElementById('view-settings'),
    viewJourney: document.getElementById('view-journey'),
    viewApp: document.getElementById('view-app'),
    appScrollBody: document.getElementById('app-scroll-body'),
    appVersionLabel: document.getElementById('app-version-label'),

    // Onboarding
    onboardingForm: document.getElementById('onboarding-form'),
    onboardingAvatars: document.getElementById('onboarding-avatars'),
    onboardingName: document.getElementById('onboarding-name'),
    onboardingTime: document.getElementById('onboarding-time'),
    onboardingReminderEditId: document.getElementById('onboarding-reminder-edit-id'),
    onboardingReminderLabel: document.getElementById('onboarding-reminder-label'),
    onboardingWeekdays: document.getElementById('onboarding-weekdays'),
    btnOnboardingCancelRem: document.getElementById('btn-onboarding-cancel-rem'),
    btnOnboardingSaveRem: document.getElementById('btn-onboarding-save-rem'),
    onboardingRemindersList: document.getElementById('onboarding-reminders-list'),
    btnOnboardingIcs: document.getElementById('btn-onboarding-ics'),
    btnOnboardingTutorial: document.getElementById('btn-onboarding-tutorial'),

    // Header & Mission Strip
    btnOpenProfile: document.getElementById('btn-open-profile'),
    headerAvatar: document.getElementById('header-avatar'),
    headerName: document.getElementById('header-name'),
    btnOpenJourney: document.getElementById('btn-open-journey'),
    headerStreak: document.getElementById('header-streak'),
    btnOpenLeaderboardTop: document.getElementById('btn-open-leaderboard-top'),
    btnOpenTutorial: document.getElementById('btn-open-tutorial'),
    tutorialBadge: document.getElementById('tutorial-badge'),
    btnOpenMenu: document.getElementById('btn-open-menu'),

    // Hamburger Menu Drawer
    modalMenu: document.getElementById('modal-menu'),
    menuVersionLabel: document.getElementById('menu-version-label'),
    menuItemMission: document.getElementById('menu-item-mission'),
    menuItemJourney: document.getElementById('menu-item-journey'),
    menuItemProfile: document.getElementById('menu-item-profile'),
    menuItemLeaderboard: document.getElementById('menu-item-leaderboard'),
    menuItemTutorial: document.getElementById('menu-item-tutorial'),
    menuItemSettings: document.getElementById('menu-item-settings'),
    menuItemFeedback: document.getElementById('menu-item-feedback'),
    menuItemAdmin: document.getElementById('menu-item-admin'),

    // Settings Sub-View
    btnCloseSettings: document.getElementById('btn-close-settings'),
    btnPaceMinus: document.getElementById('btn-pace-minus'),
    btnPacePlus: document.getElementById('btn-pace-plus'),
    settingsPaceValue: document.getElementById('settings-pace-value'),
    settingsPaceFeedback: document.getElementById('settings-pace-feedback'),
    btnSettingsSfx: document.getElementById('btn-settings-sfx'),
    settingsSfxDesc: document.getElementById('settings-sfx-desc'),
    btnSettingsGoProfile: document.getElementById('btn-settings-go-profile'),

    // Journey Sub-View
    btnCloseJourney: document.getElementById('btn-close-journey'),
    journeyRankTitle: document.getElementById('journey-rank-title'),
    journeyNextRank: document.getElementById('journey-next-rank'),
    journeyXp: document.getElementById('journey-xp'),
    journeyXpBar: document.getElementById('journey-xp-bar'),
    journeyWeekDots: document.getElementById('journey-week-dots'),
    journeyStreak: document.getElementById('journey-streak'),
    journeyBestStreak: document.getElementById('journey-best-streak'),
    journeyTotalReviews: document.getElementById('journey-total-reviews'),
    journeyMastered: document.getElementById('journey-mastered'),
    journeyStagesProgress: document.getElementById('journey-stages-progress'),
    journeyStagesList: document.getElementById('journey-stages-list'),
    btnJourneyAddMission: document.getElementById('btn-journey-add-mission'),

    // Leaderboard Sub-View
    btnCloseLeaderboard: document.getElementById('btn-close-leaderboard'),
    lbMyAvatar: document.getElementById('lb-my-avatar'),
    lbMyName: document.getElementById('lb-my-name'),
    lbMyRankTitle: document.getElementById('lb-my-rank-title'),
    lbMyXp: document.getElementById('lb-my-xp'),
    btnShareScoreWa: document.getElementById('btn-share-score-wa'),
    btnCopyScoreLink: document.getElementById('btn-copy-score-link'),
    lbCount: document.getElementById('lb-count'),
    lbRankingList: document.getElementById('lb-ranking-list'),

    // Feedback Sub-View
    btnCloseFeedback: document.getElementById('btn-close-feedback'),
    feedbackForm: document.getElementById('feedback-form'),
    feedbackMessage: document.getElementById('feedback-message'),
    btnCopyFeedback: document.getElementById('btn-copy-feedback'),

    missionDayBadge: document.getElementById('mission-day-badge'),
    masteredBadge: document.getElementById('mastered-badge'),
    progressBarTrack: document.getElementById('progress-bar-track'),
    progressBarFill: document.getElementById('progress-bar-fill'),
    progressLabel: document.getElementById('progress-label'),

    // Flashcard & Practice Banner
    practiceBanner: document.getElementById('practice-banner'),
    btnExitPractice: document.getElementById('btn-exit-practice'),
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

    // Celebration & Progress
    missionComplete: document.getElementById('mission-complete'),
    completeSubtitle: document.getElementById('complete-subtitle'),
    completeStreak: document.getElementById('complete-streak'),
    completeReviewed: document.getElementById('complete-reviewed'),
    completeMastered: document.getElementById('complete-mastered'),
    completeDayNum: document.getElementById('complete-day-num'),
    completeUnlockedRatio: document.getElementById('complete-unlocked-ratio'),
    statLearningCount: document.getElementById('stat-learning-count'),
    statStrongCount: document.getElementById('stat-strong-count'),
    statMasteredCount: document.getElementById('stat-mastered-count'),
    completePhrasesList: document.getElementById('complete-phrases-list'),
    btnUnlockExtra: document.getElementById('btn-unlock-extra'),
    extraPaceNote: document.getElementById('extra-pace-note'),
    btnRepeatToday: document.getElementById('btn-repeat-today'),
    btnViewReminders: document.getElementById('btn-view-reminders'),
    completeReminderCount: document.getElementById('complete-reminder-count'),

    // Profile Sub-View
    btnCloseProfileView: document.getElementById('btn-close-profile-view'),
    profileForm: document.getElementById('profile-form'),
    profileAvatars: document.getElementById('profile-avatars'),
    profileName: document.getElementById('profile-name'),
    profileRemindersSection: document.getElementById('profile-reminders-section'),
    profileTime: document.getElementById('profile-time'),
    profileReminderEditId: document.getElementById('profile-reminder-edit-id'),
    profileReminderLabel: document.getElementById('profile-reminder-label'),
    profileWeekdays: document.getElementById('profile-weekdays'),
    btnProfileCancelRem: document.getElementById('btn-profile-cancel-rem'),
    btnProfileSaveRem: document.getElementById('btn-profile-save-rem'),
    profileRemindersList: document.getElementById('profile-reminders-list'),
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
    adminMissionSelect: document.getElementById('admin-mission-select'),
    btnToggleNewMission: document.getElementById('btn-toggle-new-mission'),
    btnEditCurrentMission: document.getElementById('btn-edit-current-mission'),
    missionMetaForm: document.getElementById('mission-meta-form'),
    missionMetaEditId: document.getElementById('mission-meta-edit-id'),
    missionMetaEmoji: document.getElementById('mission-meta-emoji'),
    missionMetaTitle: document.getElementById('mission-meta-title'),
    missionMetaSub: document.getElementById('mission-meta-sub'),
    btnCancelMissionMeta: document.getElementById('btn-cancel-mission-meta'),
    btnSaveMissionMeta: document.getElementById('btn-save-mission-meta'),
    adminTabCount: document.getElementById('admin-tab-count'),
    adminPaneAdd: document.getElementById('admin-pane-add'),
    adminPaneBatch: document.getElementById('admin-pane-batch'),
    adminPaneList: document.getElementById('admin-pane-list'),
    adminPaneShare: document.getElementById('admin-pane-share'),
    btnTestPhraseAudio: document.getElementById('btn-test-phrase-audio'),
    phraseDayHint: document.getElementById('phrase-day-hint'),
    adminQuickDays: document.getElementById('admin-quick-days'),
    btnBatchExample: document.getElementById('btn-batch-example'),
    batchPreviewCount: document.getElementById('batch-preview-count'),
    batchInput: document.getElementById('batch-input'),
    btnBatchImport: document.getElementById('btn-batch-import'),
    btnExportBatch: document.getElementById('btn-export-batch'),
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

    // News Modal (Stories 1-by-1 style)
    modalNews: document.getElementById('modal-news'),
    newsStepCounter: document.getElementById('news-step-counter'),
    newsProgressBars: document.getElementById('news-progress-bars'),
    newsSlideCard: document.getElementById('news-slide-card'),
    btnNewsPrev: document.getElementById('btn-news-prev'),
    btnNewsNext: document.getElementById('btn-news-next'),
    btnNewsOpenTutorial: document.getElementById('btn-news-open-tutorial'),

    // Theme meta tag
    metaThemeColor: document.getElementById('meta-theme-color'),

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
  let isPracticeMode = false;
  let hasAnsweredInThisSession = false;
  let activeSubView = 'mission'; // 'mission' | 'profile' | 'leaderboard' | 'feedback' | 'settings' | 'journey'
  let activeAdminTab = 'add'; // 'add' | 'batch' | 'list' | 'share'
  let selectedAdminMissionId = (state.missions && state.missions[0] ? state.missions[0].id : 'm1');
  let openJourneyMissionIds = new Set([(state.missions && state.missions[0] ? state.missions[0].id : 'm1')]);
  let openNewMissionAfterPin = false;
  let selectedFeedbackCategory = 'Nova ideia ✨';
  let practiceCompletedCount = 0;
  let practiceTotalCount = 0;
  let selectedOnboardingAvatar = state.profile.avatar || '🚀';
  let selectedProfileAvatar = state.profile.avatar || '🚀';
  let editorSelectedDays = {
    onboarding: [...ALL_DAYS],
    profile: [...ALL_DAYS]
  };
  let celebrationFired = false;
  let adminDayFilter = 'all';

  // PIN modal state machine
  let pinMode = 'verify'; // 'verify' | 'change_first' | 'change_confirm'
  let pinBuffer = '';
  let pinFirstEntry = '';
  let recoveryExpectedAnswer = 56;

  // Tutorial & News Stories modal state
  let tutorialStepIndex = 0;
  let newsStepIndex = 0;

  /* =========================================================
     THEME ENGINE (AUTO / LIGHT / DARK)
  ========================================================= */
  const systemDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme() {
    const pref = state.profile.theme || 'auto';
    const isSystemDark = systemDarkQuery ? systemDarkQuery.matches : false;
    const resolved = pref === 'auto' ? (isSystemDark ? 'dark' : 'light') : pref;

    document.documentElement.setAttribute('data-theme', resolved);
    if (el.metaThemeColor) {
      el.metaThemeColor.setAttribute('content', resolved === 'dark' ? '#110C22' : '#6C3CE9');
    }

    document.querySelectorAll('.theme-chip').forEach((chip) => {
      chip.classList.toggle('selected', chip.getAttribute('data-theme-val') === pref);
    });
  }

  function renderSettingsView() {
    const pace = Number(state.profile.dailyNewGoal) || 2;
    el.settingsPaceValue.textContent = String(pace);
    el.btnPaceMinus.disabled = pace <= 1;
    el.btnPacePlus.disabled = pace >= 10;

    document.querySelectorAll('.pace-mini-chip').forEach((chip) => {
      chip.classList.toggle('selected', parseInt(chip.getAttribute('data-pace'), 10) === pace);
    });

    let msg = '';
    let isWarn = false;
    if (pace === 1) {
      msg = '🌱 Super leve: ideal para dias bem corridos sem perder a sequência.';
    } else if (pace === 2) {
      msg = '✅ Ritmo recomendado! O ponto ideal da repetição espaçada para fixar sem acumular revisões.';
    } else if (pace === 3) {
      msg = '⚡ Ritmo animado: ótimo para quem já criou o hábito diário.';
    } else if (pace <= 5) {
      msg = '🔥 Ritmo intenso: exige um pouco mais de tempo nas revisões dos próximos dias.';
      isWarn = true;
    } else {
      msg = '⚠️ Ritmo muito alto: cuidado para não acumular muitas revisões e acabar cansando!';
      isWarn = true;
    }

    el.settingsPaceFeedback.textContent = msg;
    el.settingsPaceFeedback.classList.toggle('pace-warn', isWarn);

    updateSfxSettingsUI();
    applyTheme();
  }

  function setDailyPace(newPace) {
    const clamped = Math.max(1, Math.min(10, parseInt(newPace, 10) || 2));
    state.profile.dailyNewGoal = clamped;
    saveState();
    ensureDailyGoalUnlocked();
    renderSettingsView();
  }

  if (systemDarkQuery && typeof systemDarkQuery.addEventListener === 'function') {
    systemDarkQuery.addEventListener('change', () => {
      if ((state.profile.theme || 'auto') === 'auto') applyTheme();
    });
  }

  /* =========================================================
     AVATAR PICKER RENDERER (WhatsApp Single-Row Style, DOM-reusing)
  ========================================================= */
  function renderAvatarPicker(container, selected, onSelect) {
    const existingButtons = container.querySelectorAll('.avatar-option');
    if (existingButtons.length === AVATARS.length) {
      existingButtons.forEach((btn) => {
        const isSel = btn.textContent === selected;
        btn.classList.toggle('selected', isSel);
        btn.setAttribute('aria-checked', isSel ? 'true' : 'false');
      });
      return;
    }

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
        if (btn.scrollIntoView) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
      container.appendChild(btn);
    });
  }

  /* =========================================================
     MULTI-REMINDER MANAGER (Onboarding & Profile Sync)
  ========================================================= */
  function getReminderRefs(scope) {
    if (scope === 'onboarding') {
      return {
        editId: el.onboardingReminderEditId,
        time: el.onboardingTime,
        label: el.onboardingReminderLabel,
        weekdays: el.onboardingWeekdays,
        cancelBtn: el.btnOnboardingCancelRem,
        saveBtn: el.btnOnboardingSaveRem,
        list: el.onboardingRemindersList,
        nameInput: el.onboardingName
      };
    }
    return {
      editId: el.profileReminderEditId,
      time: el.profileTime,
      label: el.profileReminderLabel,
      weekdays: el.profileWeekdays,
      cancelBtn: el.btnProfileCancelRem,
      saveBtn: el.btnProfileSaveRem,
      list: el.profileRemindersList,
      nameInput: el.profileName
    };
  }

  function renderWeekdayPicker(scope) {
    const refs = getReminderRefs(scope);
    if (!refs.weekdays) return;
    const selected = editorSelectedDays[scope] || [...ALL_DAYS];
    refs.weekdays.innerHTML = '';

    WEEKDAYS.forEach((day) => {
      const isSelected = selected.includes(day.idx);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `weekday-btn${isSelected ? ' selected' : ''}`;
      btn.textContent = day.short;
      btn.title = day.name;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.setAttribute('aria-label', day.name);
      btn.addEventListener('click', () => {
        const cur = editorSelectedDays[scope] || [...ALL_DAYS];
        if (cur.includes(day.idx)) {
          if (cur.length <= 1) {
            showToast('Selecione pelo menos 1 dia da semana! 📅', 'warn');
            return;
          }
          editorSelectedDays[scope] = cur.filter((d) => d !== day.idx);
        } else {
          editorSelectedDays[scope] = [...cur, day.idx].sort((a, b) => a - b);
        }
        renderWeekdayPicker(scope);
      });
      refs.weekdays.appendChild(btn);
    });
  }

  function resetReminderEditor(scope) {
    const refs = getReminderRefs(scope);
    refs.editId.value = '';
    refs.time.value = '19:30';
    refs.label.value = '';
    editorSelectedDays[scope] = [...ALL_DAYS];
    renderWeekdayPicker(scope);
    refs.saveBtn.textContent = '+ Salvar Lembrete';
    refs.cancelBtn.classList.add('hidden');
  }

  function syncLegacyReminderTime() {
    const sorted = [...(state.profile.reminders || [])].sort((a, b) => a.time.localeCompare(b.time));
    state.profile.reminders = sorted;
    state.profile.reminderTime = sorted.length > 0 ? sorted[0].time : '19:30';
  }

  function renderRemindersList(scope) {
    const refs = getReminderRefs(scope);
    const list = state.profile.reminders || [];
    refs.list.innerHTML = '';

    if (list.length === 0) {
      refs.list.innerHTML = '<div class="reminders-empty">Adicione pelo menos 1 lembrete obrigatório acima! ⏰</div>';
      return;
    }

    const isLastReminder = list.length <= 1;

    list.forEach((rem) => {
      const row = document.createElement('div');
      row.className = 'reminder-item';
      row.innerHTML = `
        <div class="reminder-item-info">
          <span class="reminder-time-badge"></span>
          <div class="reminder-item-meta">
            <span class="reminder-label-text"></span>
            <span class="reminder-days-text"></span>
          </div>
        </div>
        <div class="reminder-item-actions">
          <button type="button" class="rem-icon-btn rem-ics-btn" title="Baixar este lembrete (.ics)" aria-label="Baixar lembrete na agenda">📅</button>
          <button type="button" class="rem-icon-btn rem-edit-btn" title="Editar lembrete" aria-label="Editar lembrete">✏️</button>
          <button type="button" class="rem-icon-btn rem-del-btn" title="${isLastReminder ? 'Pelo menos 1 lembrete é obrigatório' : 'Excluir lembrete'}" aria-label="Excluir lembrete">🗑️</button>
        </div>
      `;

      row.querySelector('.reminder-time-badge').textContent = rem.time;
      row.querySelector('.reminder-label-text').textContent = rem.label;
      row.querySelector('.reminder-days-text').textContent = formatReminderDays(rem.days);

      const delBtn = row.querySelector('.rem-del-btn');
      if (isLastReminder) {
        delBtn.style.opacity = '0.4';
      }

      row.querySelector('.rem-ics-btn').addEventListener('click', () => {
        downloadRemindersICS(refs.nameInput.value.trim(), [rem]);
      });

      row.querySelector('.rem-edit-btn').addEventListener('click', () => {
        refs.editId.value = rem.id;
        refs.time.value = rem.time;
        refs.label.value = rem.label;
        editorSelectedDays[scope] = sanitizeDays(rem.days);
        renderWeekdayPicker(scope);
        refs.saveBtn.textContent = 'Salvar Edição';
        refs.cancelBtn.classList.remove('hidden');
        refs.time.focus();
      });

      delBtn.addEventListener('click', () => {
        if (state.profile.reminders.length <= 1) {
          showToast('Pelo menos 1 lembrete é obrigatório! Toque em ✏️ para alterar o horário ou os dias.', 'warn');
          return;
        }
        state.profile.reminders = state.profile.reminders.filter((item) => item.id !== rem.id);
        syncLegacyReminderTime();
        saveState();
        if (refs.editId.value === rem.id) resetReminderEditor(scope);
        renderRemindersList('onboarding');
        renderRemindersList('profile');
        updateReminderCountUI();
        showToast('Lembrete removido.', 'info');
      });

      refs.list.appendChild(row);
    });
  }

  function saveReminderFromEditor(scope) {
    const refs = getReminderRefs(scope);
    const time = refs.time.value;
    if (!time) {
      refs.time.focus();
      showToast('Escolha um horário para o lembrete! ⏰', 'warn');
      return;
    }
    const days = sanitizeDays(editorSelectedDays[scope]);
    if (days.length === 0) {
      showToast('Selecione pelo menos 1 dia da semana! 📅', 'warn');
      return;
    }
    const label = refs.label.value.trim() || 'Hora do inglês 🚀';
    const editId = refs.editId.value.trim();

    if (!Array.isArray(state.profile.reminders)) {
      state.profile.reminders = [];
    }

    if (editId) {
      const idx = state.profile.reminders.findIndex((r) => r.id === editId);
      if (idx !== -1) {
        state.profile.reminders[idx] = { ...state.profile.reminders[idx], time, label, days };
        showToast(`Lembrete das ${time} (${formatReminderDays(days)}) atualizado! ✏️`, 'success');
      }
    } else {
      const duplicate = state.profile.reminders.find((r) => r.time === time);
      if (duplicate) {
        duplicate.label = label;
        duplicate.days = days;
        showToast(`Lembrete das ${time} atualizado! ⏰`, 'info');
      } else {
        state.profile.reminders.push({ id: generateId(), time, label, days });
        showToast(`Lembrete das ${time} (${formatReminderDays(days)}) salvo! 🎉`, 'success');
      }
    }

    syncLegacyReminderTime();
    saveState();
    resetReminderEditor(scope);
    renderRemindersList('onboarding');
    renderRemindersList('profile');
    updateReminderCountUI();
  }

  function addPresetReminder(scope, time, label) {
    if (!Array.isArray(state.profile.reminders)) {
      state.profile.reminders = [];
    }
    const exists = state.profile.reminders.some((r) => r.time === time);
    if (exists) {
      showToast(`O lembrete das ${time} já está na sua lista! ⏰`, 'info');
      return;
    }
    state.profile.reminders.push({ id: generateId(), time, label });
    syncLegacyReminderTime();
    saveState();
    renderRemindersList('onboarding');
    renderRemindersList('profile');
    updateReminderCountUI();
    showToast(`Lembrete "${label}" (${time}) adicionado! ⏰`, 'success');
  }

  function updateReminderCountUI() {
    if (el.completeReminderCount) {
      el.completeReminderCount.textContent = String((state.profile.reminders || []).length);
    }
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

  function updateSfxSettingsUI() {
    if (!el.btnSettingsSfx) return;
    if (state.profile.sfxEnabled) {
      el.btnSettingsSfx.textContent = '🔔 Ativados';
      el.btnSettingsSfx.className = 'btn btn-teal btn-sm';
      el.settingsSfxDesc.textContent = 'Sons leves ao acertar ou concluir';
    } else {
      el.btnSettingsSfx.textContent = '🔕 Silenciados';
      el.btnSettingsSfx.className = 'btn btn-ghost btn-sm';
      el.settingsSfxDesc.textContent = 'Efeitos sonoros desligados';
    }
  }

  function navigateToSubView(viewName) {
    activeSubView = viewName;
    renderView();
    if (el.appScrollBody) {
      el.appScrollBody.scrollTop = 0;
    }
  }

  function renderLeaderboardView() {
    const myXP = computeMyXP();
    const myMastered = getMasteredCount();
    const myStreak = state.stats.streak || 0;

    el.lbMyAvatar.textContent = state.profile.avatar || '🚀';
    el.lbMyName.textContent = state.profile.name || 'Você';
    el.lbMyRankTitle.textContent = getRankTitle(myXP);
    el.lbMyXp.textContent = String(myXP);

    const meEntry = {
      id: state.profile.playerId,
      name: state.profile.name || 'Você',
      avatar: state.profile.avatar || '🚀',
      xp: myXP,
      streak: myStreak,
      mastered: myMastered,
      isMe: true
    };

    const allEntries = [
      meEntry,
      ...(state.friends || []).map((f) => ({ ...f, isMe: false }))
    ].sort((a, b) => b.xp - a.xp || b.streak - a.streak || b.mastered - a.mastered);

    el.lbCount.textContent = String(allEntries.length);
    el.lbRankingList.innerHTML = '';

    const medals = ['🥇', '🥈', '🥉'];
    allEntries.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = `lb-row${entry.isMe ? ' is-me' : ''}`;
      const posLabel = medals[idx] || `#${idx + 1}`;
      row.innerHTML = `
        <span class="lb-pos">${posLabel}</span>
        <span class="lb-row-avatar" aria-hidden="true"></span>
        <div class="lb-row-body">
          <div class="lb-row-name">
            <span class="lb-entry-name"></span>
            ${entry.isMe ? '<span class="lb-you-pill">VOCÊ</span>' : ''}
          </div>
          <div class="lb-row-stats">🔥 ${entry.streak}d • ⭐ ${entry.mastered} dom.</div>
        </div>
        <div class="lb-row-right">
          <span class="lb-xp-pill">${entry.xp} XP</span>
          ${entry.isMe ? '' : '<button type="button" class="rem-icon-btn rem-del-btn" title="Remover do placar" aria-label="Remover amigo">🗑️</button>'}
        </div>
      `;
      row.querySelector('.lb-row-avatar').textContent = entry.avatar;
      row.querySelector('.lb-entry-name').textContent = entry.name;

      if (!entry.isMe) {
        row.querySelector('.rem-del-btn').addEventListener('click', () => {
          if (!window.confirm(`Remover "${entry.name}" do seu placar?`)) return;
          state.friends = (state.friends || []).filter((f) => f.id !== entry.id);
          saveState();
          renderLeaderboardView();
          showToast('Amigo removido do placar.', 'info');
        });
      }

      el.lbRankingList.appendChild(row);
    });

    if ((state.friends || []).length === 0) {
      const note = document.createElement('div');
      note.className = 'lb-empty-note';
      note.textContent = 'Convide sua família e amigos! Envie seu placar no WhatsApp acima e peça para eles mandarem o deles também.';
      el.lbRankingList.appendChild(note);
    }
  }

  function getNextRankInfo(xp) {
    const tiers = [
      { min: 0, next: 50, name: 'Explorador 🚀' },
      { min: 50, next: 150, name: 'Fera do Inglês 🔥' },
      { min: 150, next: 350, name: 'Mestre das Frases ⚡' },
      { min: 350, next: 700, name: 'Lenda do Level Up 👑' }
    ];
    for (const t of tiers) {
      if (xp < t.next) {
        const pct = Math.max(0, Math.min(100, Math.round(((xp - t.min) / (t.next - t.min)) * 100)));
        return { pct, text: `Faltam ${t.next - xp} XP para ${t.name}` };
      }
    }
    return { pct: 100, text: 'Nível máximo alcançado! Você é Lenda 👑' };
  }

  function renderJourneyView() {
    const xp = computeMyXP();
    const nextInfo = getNextRankInfo(xp);

    el.journeyRankTitle.textContent = getRankTitle(xp);
    el.journeyNextRank.textContent = nextInfo.text;
    el.journeyXp.textContent = String(xp);
    el.journeyXpBar.style.width = `${nextInfo.pct}%`;

    el.journeyStreak.textContent = String(state.stats.streak || 0);
    el.journeyBestStreak.textContent = String(Math.max(state.stats.bestStreak || 0, state.stats.streak || 0));
    el.journeyTotalReviews.textContent = String(state.stats.totalReviews || 0);
    el.journeyMastered.textContent = String(getMasteredCount());

    // Render last 7 calendar days
    const today = getTodayISO();
    const activeSet = new Set(state.stats.activeDates || []);
    if (state.stats.lastActiveDate) activeSet.add(state.stats.lastActiveDate);

    el.journeyWeekDots.innerHTML = '';
    for (let offset = -6; offset <= 0; offset++) {
      const iso = addDaysISO(today, offset);
      const { y, m, d } = parseISOParts(iso);
      const dayOfWeek = new Date(y, m - 1, d).getDay();
      const isActive = activeSet.has(iso);
      const isToday = offset === 0;

      const cell = document.createElement('div');
      cell.className = `week-day-cell${isActive ? ' is-active' : ''}${isToday ? ' is-today' : ''}`;
      cell.innerHTML = `
        <span class="week-day-icon" aria-hidden="true">${isActive ? '🔥' : '•'}</span>
        <span class="week-day-name">${WEEKDAYS[dayOfWeek].name}</span>
      `;
      el.journeyWeekDots.appendChild(cell);
    }

    // Group cards by Mission, then by Day (Expandable Mission Cards + Direct Stage Unlock!)
    const unlockedTotal = state.cards.filter(isCardUnlocked).length;
    el.journeyStagesProgress.textContent = `${unlockedTotal} de ${state.cards.length} frases liberadas`;

    el.journeyStagesList.innerHTML = '';
    const sortedMissions = [...(state.missions || DEFAULT_MISSIONS)].sort((a, b) => a.order - b.order);

    sortedMissions.forEach((mission) => {
      const missionCards = state.cards.filter((c) => (c.missionId || 'm1') === mission.id);
      const unlockedInMission = missionCards.filter(isCardUnlocked);
      const masteredInMission = missionCards.filter((c) => state.progress[c.id] && state.progress[c.id].mastered);
      const isOpen = openJourneyMissionIds.has(mission.id);

      const acc = document.createElement('div');
      acc.className = `mission-accordion${isOpen ? ' is-open' : ''}`;

      const headBtn = document.createElement('button');
      headBtn.type = 'button';
      headBtn.className = 'mission-acc-head';
      headBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      headBtn.innerHTML = `
        <span class="mission-acc-emoji" aria-hidden="true"></span>
        <span class="mission-acc-info">
          <span class="mission-acc-title"></span>
          <span class="mission-acc-sub"></span>
          <span class="mission-acc-meta"></span>
        </span>
        <span class="mission-acc-chevron" aria-hidden="true">▾</span>
      `;
      headBtn.querySelector('.mission-acc-emoji').textContent = mission.emoji || '🚀';
      headBtn.querySelector('.mission-acc-title').textContent = mission.title;
      headBtn.querySelector('.mission-acc-sub').textContent = mission.subtitle || 'Toque para ver as etapas';
      headBtn.querySelector('.mission-acc-meta').textContent = missionCards.length === 0
        ? 'Em preparação (nenhuma frase ainda)'
        : `${unlockedInMission.length}/${missionCards.length} liberadas • ⭐ ${masteredInMission.length} dominadas`;

      headBtn.addEventListener('click', () => {
        if (openJourneyMissionIds.has(mission.id)) {
          openJourneyMissionIds.delete(mission.id);
        } else {
          openJourneyMissionIds.add(mission.id);
        }
        renderJourneyView();
      });

      acc.appendChild(headBtn);

      if (isOpen) {
        const body = document.createElement('div');
        body.className = 'mission-acc-body';

        if (missionCards.length === 0) {
          body.innerHTML = '<div class="empty-list">Esta missão ainda não tem frases cadastradas.</div>';
        } else {
          const daysMap = new Map();
          missionCards.forEach((card) => {
            if (!daysMap.has(card.day)) daysMap.set(card.day, []);
            daysMap.get(card.day).push(card);
          });

          const sortedDays = [...daysMap.keys()].sort((a, b) => a - b);
          sortedDays.forEach((dayNum) => {
            const dayCards = daysMap.get(dayNum);
            const unlockedDayCards = dayCards.filter(isCardUnlocked);
            const isLocked = unlockedDayCards.length === 0;

            const cardEl = document.createElement('div');
            if (isLocked) {
              cardEl.className = 'stage-card stage-locked';
              cardEl.innerHTML = `
                <div class="stage-top">
                  <span class="stage-title">🔒 Etapa Dia ${dayNum}</span>
                  <span class="stage-badge is-locked">${dayCards.length} ${dayCards.length === 1 ? 'frase' : 'frases'}</span>
                </div>
                <div class="stage-meta">
                  <span>Surpresa guardada</span>
                  <button type="button" class="btn-unlock-stage">🔓 Desbloquear</button>
                </div>
              `;
              cardEl.querySelector('.btn-unlock-stage').addEventListener('click', () => {
                unlockStageFromJourney(mission.title, dayNum, dayCards);
              });
            } else {
              const practiced = unlockedDayCards.filter((c) => state.progress[c.id] && state.progress[c.id].lastReviewedDate).length;
              const mastered = unlockedDayCards.filter((c) => state.progress[c.id] && state.progress[c.id].mastered).length;
              const allDone = practiced === dayCards.length;
              const allMastered = mastered === dayCards.length;

              const badgeText = allMastered ? 'Dominado ⭐' : allDone ? 'Concluído ✅' : 'Em andamento 🎯';
              cardEl.className = `stage-card${allDone ? ' stage-done' : ''}`;
              cardEl.innerHTML = `
                <div class="stage-top">
                  <span class="stage-title">🚀 Etapa Dia ${dayNum}</span>
                  <span class="stage-badge${allDone ? ' is-done' : ''}">${badgeText}</span>
                </div>
                <div class="stage-meta">
                  <span>${practiced}/${dayCards.length} praticadas • ⭐ ${mastered} dom.</span>
                  <button type="button" class="btn-link-sm stage-practice-btn">🔁 Praticar</button>
                </div>
              `;
              cardEl.querySelector('.stage-practice-btn').addEventListener('click', () => {
                startRepeatSpecificDay(dayNum, unlockedDayCards.map((c) => c.id));
              });
            }
            body.appendChild(cardEl);
          });
        }
        acc.appendChild(body);
      }

      el.journeyStagesList.appendChild(acc);
    });
  }

  function unlockStageFromJourney(missionTitle, dayNum, dayCards) {
    if ((state.stats.extraUnlockedToday || 0) >= 2) {
      const ok = window.confirm(
        `🧠 Dica de repetição espaçada: você já desbloqueou frases extras hoje! Descansar e voltar amanhã fixa melhor.\n\nQuer desbloquear a Etapa Dia ${dayNum} (${dayCards.length} frases) mesmo assim?`
      );
      if (!ok) return;
    }

    if (!Array.isArray(state.unlockedExtraIds)) state.unlockedExtraIds = [];
    dayCards.forEach((c) => {
      if (!state.unlockedExtraIds.includes(c.id)) {
        state.unlockedExtraIds.push(c.id);
      }
    });
    state.stats.extraUnlockedToday = (state.stats.extraUnlockedToday || 0) + dayCards.length;
    saveState();

    isPracticeMode = false;
    celebrationFired = false;
    buildDueQueue();
    navigateToSubView('mission');
    showToast(`🔓 Etapa Dia ${dayNum} (${missionTitle}) desbloqueada! Bons estudos 🚀`, 'success');
  }

  function startRepeatSpecificDay(dayNum, cardIds) {
    if (!cardIds || cardIds.length === 0) return;
    isPracticeMode = true;
    sessionQueue = [...cardIds];
    practiceCompletedCount = 0;
    practiceTotalCount = cardIds.length;
    navigateToSubView('mission');
    showToast(`🔁 Treino extra do Dia ${dayNum} iniciado!`, 'info');
  }

  function renderView() {
    if (el.appVersionLabel) el.appVersionLabel.textContent = APP_VERSION;
    if (el.menuVersionLabel) el.menuVersionLabel.textContent = APP_VERSION;
    updateSfxSettingsUI();

    el.viewOnboarding.classList.add('hidden');
    el.viewMission.classList.add('hidden');
    el.viewProfile.classList.add('hidden');
    el.viewLeaderboard.classList.add('hidden');
    el.viewFeedback.classList.add('hidden');
    el.viewSettings.classList.add('hidden');
    el.viewJourney.classList.add('hidden');

    if (activeSubView === 'feedback') {
      el.viewFeedback.classList.remove('hidden');
      if (state.profile.name) {
        renderHeaderAndStrip();
      } else {
        updateLiveHeaderPreview(el.onboardingName.value, selectedOnboardingAvatar);
      }
      return;
    }

    if (activeSubView === 'settings') {
      el.viewSettings.classList.remove('hidden');
      renderSettingsView();
      if (state.profile.name) {
        renderHeaderAndStrip();
      } else {
        updateLiveHeaderPreview(el.onboardingName.value, selectedOnboardingAvatar);
      }
      return;
    }

    if (!state.profile.name) {
      activeSubView = 'mission';
      el.viewOnboarding.classList.remove('hidden');

      renderAvatarPicker(el.onboardingAvatars, selectedOnboardingAvatar, (emoji) => {
        selectedOnboardingAvatar = emoji;
        updateLiveHeaderPreview(el.onboardingName.value, emoji);
      });
      renderWeekdayPicker('onboarding');
      renderRemindersList('onboarding');
      updateLiveHeaderPreview(el.onboardingName.value, selectedOnboardingAvatar);
      el.headerStreak.textContent = '0';
      el.tutorialBadge.classList.add('hidden');
      return;
    }

    if (activeSubView === 'profile') {
      el.viewProfile.classList.remove('hidden');
      renderHeaderAndStrip();
      return;
    }

    if (activeSubView === 'leaderboard') {
      el.viewLeaderboard.classList.remove('hidden');
      renderHeaderAndStrip();
      renderLeaderboardView();
      return;
    }

    if (activeSubView === 'journey') {
      el.viewJourney.classList.remove('hidden');
      renderHeaderAndStrip();
      renderJourneyView();
      return;
    }

    el.viewMission.classList.remove('hidden');

    ensureTodayStats();
    ensureDailyGoalUnlocked();
    if (!isPracticeMode) {
      buildDueQueue();
    }
    renderHeaderAndStrip();
    renderMissionArea();
  }

  function updateLiveHeaderPreview(typedName, avatar) {
    el.headerAvatar.textContent = avatar || '🚀';
    const clean = String(typedName || '').trim();
    el.headerName.textContent = clean || 'Visitante';
  }

  function renderHeaderAndStrip() {
    const currentDay = getCurrentMissionDay();
    const masteredCount = getMasteredCount();

    el.headerAvatar.textContent = state.profile.avatar || '🚀';
    el.headerName.textContent = state.profile.name;
    el.headerStreak.textContent = String(state.stats.streak || 0);
    updateSfxSettingsUI();
    const hasTutorialNews = (state.profile.lastSeenTutorialVersion || 0) < TUTORIAL_VERSION;
    el.tutorialBadge.classList.toggle('hidden', !hasTutorialNews);

    el.missionDayBadge.textContent = `🎯 Dia ${currentDay} da Missão`;
    el.masteredBadge.textContent = `⭐ ${masteredCount} ${masteredCount === 1 ? 'dominado' : 'dominados'}`;

    if (isPracticeMode) {
      const pct = practiceTotalCount === 0 ? 100 : Math.round((practiceCompletedCount / practiceTotalCount) * 100);
      el.progressBarFill.style.width = `${pct}%`;
      el.progressBarTrack.setAttribute('aria-valuenow', String(pct));
      el.progressLabel.textContent = `Treino ${practiceCompletedCount} de ${practiceTotalCount}`;
      return;
    }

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

  function formatNextReviewLabel(nextReviewDate) {
    if (!nextReviewDate) return 'Pendente hoje';
    const today = getTodayISO();
    const days = diffDays(today, nextReviewDate);
    if (days <= 0) return 'Para revisar hoje';
    if (days === 1) return 'Volta amanhã';
    return `Volta em ${days} dias`;
  }

  function renderCompleteProgress() {
    const currentDay = getCurrentMissionDay();
    const unlockedCards = state.cards
      .filter(isCardUnlocked)
      .sort((a, b) => a.day - b.day);
    const lockedCards = state.cards
      .filter((c) => !isCardUnlocked(c))
      .sort((a, b) => a.day - b.day);

    let learning = 0;
    let strong = 0;
    let mastered = 0;

    unlockedCards.forEach((card) => {
      const prog = state.progress[card.id];
      if (prog && prog.mastered) {
        mastered += 1;
      } else if (prog && prog.level >= 2) {
        strong += 1;
      } else {
        learning += 1;
      }
    });

    el.completeDayNum.textContent = String(currentDay);
    el.completeUnlockedRatio.textContent = `${unlockedCards.length} de ${state.cards.length} frases liberadas`;
    el.statLearningCount.textContent = String(learning);
    el.statStrongCount.textContent = String(strong);
    el.statMasteredCount.textContent = String(mastered);
    updateReminderCountUI();

    el.btnRepeatToday.disabled = unlockedCards.length === 0;

    // Healthy SRS Extra Unlock Button
    if (lockedCards.length > 0) {
      const nextBatch = Math.min(2, lockedCards.length);
      el.btnUnlockExtra.textContent = `🔓 Fazer +${nextBatch} ${nextBatch === 1 ? 'frase nova' : 'frases novas'} hoje`;
      el.btnUnlockExtra.classList.remove('hidden');
      el.extraPaceNote.classList.remove('hidden');
      if ((state.stats.extraUnlockedToday || 0) >= 2) {
        el.extraPaceNote.textContent = '🧠 Dica de memória: você já avançou bastante hoje! Descansar ajuda o cérebro a fixar.';
      } else {
        el.extraPaceNote.textContent = '🧠 2 frases novas por dia é o ritmo recomendado, mas você pode avançar se quiser!';
      }
    } else {
      el.btnUnlockExtra.classList.add('hidden');
      el.extraPaceNote.classList.remove('hidden');
      el.extraPaceNote.textContent = '🎉 Você já liberou todas as frases desta missão! Continue revisando para dominar todas ⭐';
    }

    el.completePhrasesList.innerHTML = '';
    unlockedCards.forEach((card) => {
      const prog = state.progress[card.id] || { level: 0, mastered: false, nextReviewDate: null };
      const levelInfo = getLevelLabel(prog);

      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'complete-phrase-row';
      row.title = 'Toque para ouvir a pronúncia';
      row.innerHTML = `
        <span class="complete-phrase-text">
          <span class="complete-phrase-en"></span>
          <span class="complete-phrase-next"></span>
        </span>
        <span class="complete-phrase-badge${prog.mastered ? ' is-mastered' : ''}"></span>
      `;
      row.querySelector('.complete-phrase-en').textContent = `🔊 ${card.en}`;
      row.querySelector('.complete-phrase-next').textContent = formatNextReviewLabel(prog.nextReviewDate);
      row.querySelector('.complete-phrase-badge').textContent = levelInfo.text;
      row.addEventListener('click', () => {
        speakPhrase(card.en, 1.0, null);
      });
      el.completePhrasesList.appendChild(row);
    });
  }

  function unlockExtraPhrasesToday() {
    const lockedCards = state.cards
      .filter((c) => !isCardUnlocked(c))
      .sort((a, b) => a.day - b.day);

    if (lockedCards.length === 0) {
      showToast('Todas as frases desta missão já foram liberadas! 🎉', 'info');
      return;
    }

    const batchSize = Math.min(2, lockedCards.length);
    if ((state.stats.extraUnlockedToday || 0) >= 2) {
      const ok = window.confirm(
        `🧠 Dica de repetição espaçada: você já liberou frases extras hoje! Dormir e revisar amanhã ajuda muito mais a memória.\n\nQuer liberar mais ${batchSize} ${batchSize === 1 ? 'frase nova' : 'frases novas'} mesmo assim?`
      );
      if (!ok) return;
    }

    if (!Array.isArray(state.unlockedExtraIds)) state.unlockedExtraIds = [];
    const newlyUnlocked = lockedCards.slice(0, batchSize);
    newlyUnlocked.forEach((c) => {
      if (!state.unlockedExtraIds.includes(c.id)) {
        state.unlockedExtraIds.push(c.id);
      }
    });
    state.stats.extraUnlockedToday = (state.stats.extraUnlockedToday || 0) + newlyUnlocked.length;
    saveState();

    isPracticeMode = false;
    celebrationFired = false;
    buildDueQueue();
    renderHeaderAndStrip();
    renderMissionArea();
    if (el.appScrollBody) el.appScrollBody.scrollTop = 0;
    showToast(`🔓 +${newlyUnlocked.length} ${newlyUnlocked.length === 1 ? 'frase nova liberada' : 'frases novas liberadas'}! Bons estudos 🚀`, 'success');
  }

  function renderMissionArea() {
    el.practiceBanner.classList.toggle('hidden', !isPracticeMode);

    if (sessionQueue.length === 0) {
      if (isPracticeMode) {
        isPracticeMode = false;
        el.practiceBanner.classList.add('hidden');
        renderHeaderAndStrip();
        showToast('🎉 Treino extra concluído! Mandou muito bem!', 'success');
      }

      el.missionArena.classList.add('hidden');
      el.missionComplete.classList.remove('hidden');

      const masteredCount = getMasteredCount();
      el.completeSubtitle.textContent = `Parabéns, ${state.profile.name}! Você garantiu seu treino de inglês de hoje. Amanhã tem mais novidades te esperando!`;
      el.completeStreak.textContent = String(state.stats.streak || 0);
      el.completeReviewed.textContent = String(state.stats.reviewedTodayCount || 0);
      el.completeMastered.textContent = String(masteredCount);
      renderCompleteProgress();

      if (!celebrationFired && hasAnsweredInThisSession) {
        celebrationFired = true;
        playSound('complete');
        setTimeout(() => launchConfetti({ count: 110, originY: 0.35 }), 120);
        setTimeout(() => launchConfetti({ count: 65, originY: 0.55 }), 550);
      }
      return;
    }

    if (!isPracticeMode) {
      celebrationFired = false;
    }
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

    if (isPracticeMode) {
      const currentIdx = Math.min(practiceCompletedCount + 1, practiceTotalCount);
      el.cardCounter.textContent = `Treino ${currentIdx} de ${practiceTotalCount}`;
    } else {
      const validIds = new Set(state.cards.map((c) => c.id));
      const doneToday = (state.stats.completedCardsToday || []).filter((id) => validIds.has(id)).length;
      const totalToday = doneToday + sessionQueue.length;
      const currentIndex = Math.min(doneToday + 1, totalToday);
      el.cardCounter.textContent = `Cartão ${currentIndex} de ${totalToday}`;
    }

    el.cardLevelBadge.textContent = levelInfo.text;
    el.cardLevelBadge.className = `level-badge ${levelInfo.cls}`.trim();

    el.cardEnglish.textContent = card.en;
    el.cardPronunciation.textContent = card.pron;
    el.cardTranslation.textContent = card.pt;

    // Lightweight on-demand audio warm-up for current card only (instant play on tap)
    const normCurrent = card.en.trim().toLowerCase();
    if (NEURAL_AUDIO_MAP[normCurrent] && navigator.onLine !== false) {
      const preloadAudio = new Audio();
      preloadAudio.preload = 'metadata';
      preloadAudio.src = NEURAL_AUDIO_MAP[normCurrent].normal;
    }

    if (isPracticeMode) {
      el.srsEasySub.textContent = 'Mandou bem no treino!';
    } else {
      const nextEasyDays = getEasyIntervalDays(prog.level || 0);
      el.srsEasySub.textContent = nextEasyDays === 15
        ? '15 dias (Dominado ⭐)'
        : `Volta em ${nextEasyDays} dias`;
    }

    // Reset reveal state
    el.revealArea.classList.remove('hidden');
    el.cardAnswer.classList.add('hidden');

    // Trigger card enter animation
    el.flashcard.classList.remove('anim-enter', 'anim-pop', 'anim-wobble');
    void el.flashcard.offsetWidth;
    el.flashcard.classList.add('anim-enter');
  }

  function startRepeatTodayPractice() {
    const unlockedIds = state.cards
      .filter(isCardUnlocked)
      .sort((a, b) => a.day - b.day)
      .map((c) => c.id);

    if (unlockedIds.length === 0) {
      showToast('Ainda não há frases liberadas para repetir.', 'info');
      return;
    }

    isPracticeMode = true;
    sessionQueue = [...unlockedIds];
    practiceCompletedCount = 0;
    practiceTotalCount = unlockedIds.length;
    renderHeaderAndStrip();
    renderMissionArea();
    showToast('🔁 Modo treino extra iniciado! Pratique quantas vezes quiser.', 'info');
  }

  function applyPracticeFeedback(cardId, rating) {
    if (rating === 'blank') {
      sessionQueue = sessionQueue.filter((id) => id !== cardId);
      sessionQueue.push(cardId);
      playSound('blank');
      showToast('Sem problemas! Ela volta no fim deste treino 💪', 'warn');
      return;
    }

    sessionQueue = sessionQueue.filter((id) => id !== cardId);
    practiceCompletedCount += 1;

    if (rating === 'easy') {
      playSound('easy');
      launchConfetti({ count: 32, originY: 0.65 });
      showToast('Boa! Mandou super bem no treino 😎', 'success');
    } else {
      playSound('stuck');
      showToast('Ótimo reforço! Seguindo para a próxima 🧠', 'info');
    }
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
  [el.modalPin, el.modalAdmin, el.modalTutorial, el.modalNews, el.modalMenu].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  /* =========================================================
     CLEAN NEWS MODAL & GUIDED TUTORIAL LOGIC
  ========================================================= */
  function markNewsAsSeen() {
    if ((state.profile.lastSeenTutorialVersion || 0) < TUTORIAL_VERSION) {
      state.profile.lastSeenTutorialVersion = TUTORIAL_VERSION;
      saveState();
    }
    if (el.tutorialBadge) el.tutorialBadge.classList.add('hidden');
  }

  function openNewsModal() {
    newsStepIndex = 0;
    markNewsAsSeen();
    renderNewsSlide();
    openModal(el.modalNews);
  }

  function renderNewsSlide() {
    const total = TUTORIAL_WHATS_NEW.length;
    const item = TUTORIAL_WHATS_NEW[newsStepIndex];
    el.newsStepCounter.textContent = `${newsStepIndex + 1} de ${total}`;

    el.newsProgressBars.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const bar = document.createElement('span');
      bar.className = `story-bar${i < newsStepIndex ? ' done' : ''}${i === newsStepIndex ? ' active' : ''}`;
      el.newsProgressBars.appendChild(bar);
    }

    el.newsSlideCard.innerHTML = `
      <div class="news-story-emoji" aria-hidden="true">${item.icon}</div>
      <h3></h3>
      <p></p>
    `;
    el.newsSlideCard.querySelector('h3').textContent = item.title;
    el.newsSlideCard.querySelector('p').textContent = item.text;

    el.btnNewsPrev.style.visibility = newsStepIndex === 0 ? 'hidden' : 'visible';
    el.btnNewsNext.textContent = newsStepIndex === total - 1 ? 'Entendi, ótimo! 🚀' : 'Próxima →';
  }

  function openTutorialModal(startAt = 0) {
    tutorialStepIndex = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, startAt));
    state.profile.tutorialSeen = true;
    markNewsAsSeen();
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
        const shouldOpenNew = openNewMissionAfterPin;
        openNewMissionAfterPin = false;
        closeModal(el.modalPin);
        openAdminModal(shouldOpenNew);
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
      if (activeSubView !== 'mission') {
        navigateToSubView('mission');
      }
      closeModal(el.modalMenu);
      closeModal(el.modalAdmin);
      closeModal(el.modalTutorial);
      closeModal(el.modalNews);
    }
  });

  /* =========================================================
     MASTER ADMIN STUDIO (TABS, BATCH IMPORT, QUICK DAYS, SHARE)
  ========================================================= */
  function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    document.querySelectorAll('.admin-tab').forEach((btn) => {
      const isAct = btn.getAttribute('data-admin-tab') === tabName;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    el.adminPaneAdd.classList.toggle('hidden', tabName !== 'add');
    el.adminPaneBatch.classList.toggle('hidden', tabName !== 'batch');
    el.adminPaneList.classList.toggle('hidden', tabName !== 'list');
    el.adminPaneShare.classList.toggle('hidden', tabName !== 'share');
  }

  function getCardsForSelectedAdminMission() {
    return state.cards.filter((c) => (c.missionId || 'm1') === selectedAdminMissionId);
  }

  function renderAdminMissionSelector() {
    const missions = [...(state.missions || DEFAULT_MISSIONS)].sort((a, b) => a.order - b.order);
    if (!missions.some((m) => m.id === selectedAdminMissionId)) {
      selectedAdminMissionId = missions[0].id;
    }

    el.adminMissionSelect.innerHTML = '';
    missions.forEach((m) => {
      const count = state.cards.filter((c) => (c.missionId || 'm1') === m.id).length;
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = `${m.emoji || '🚀'} ${m.title} (${count})`;
      el.adminMissionSelect.appendChild(opt);
    });
    el.adminMissionSelect.value = selectedAdminMissionId;
  }

  function openMissionMetaForm(editMission = null) {
    el.missionMetaForm.classList.remove('hidden');
    if (editMission) {
      el.missionMetaEditId.value = editMission.id;
      el.missionMetaEmoji.value = editMission.emoji || '🚀';
      el.missionMetaTitle.value = editMission.title;
      el.missionMetaSub.value = editMission.subtitle || '';
      el.btnSaveMissionMeta.textContent = 'Salvar Alterações';
    } else {
      const nextNum = (state.missions || []).length + 1;
      el.missionMetaEditId.value = '';
      el.missionMetaEmoji.value = '🎬';
      el.missionMetaTitle.value = `Missão ${nextNum}: `;
      el.missionMetaSub.value = '';
      el.btnSaveMissionMeta.textContent = 'Criar Missão';
    }
    el.missionMetaTitle.focus();
  }

  function closeMissionMetaForm() {
    el.missionMetaForm.classList.add('hidden');
  }

  function getSuggestedNextDay() {
    const missionCards = getCardsForSelectedAdminMission();
    if (missionCards.length === 0) {
      if (state.cards.length === 0) return 1;
      return state.cards.reduce((max, c) => Math.max(max, c.day), 0) + 1;
    }
    const maxDay = missionCards.reduce((max, c) => Math.max(max, c.day), 1);
    const countOnMax = missionCards.filter((c) => c.day === maxDay).length;
    return countOnMax >= 2 ? maxDay + 1 : maxDay;
  }

  function updatePhraseDayHint() {
    if (!el.phraseDayHint) return;
    const chosenDay = Math.max(1, parseInt(el.phraseDay.value, 10) || 1);
    const count = getCardsForSelectedAdminMission().filter((c) => c.day === chosenDay).length;
    el.phraseDayHint.textContent = `Dia ${chosenDay}: ${count} ${count === 1 ? 'frase' : 'frases'} (ideal: 2)`;
  }

  function renderQuickDayChips() {
    if (!el.adminQuickDays) return;
    const missionCards = getCardsForSelectedAdminMission();
    const baseMax = missionCards.length > 0
      ? missionCards.reduce((max, c) => Math.max(max, c.day), 1)
      : Math.max(1, state.cards.reduce((max, c) => Math.max(max, c.day), 0));
    const currentVal = Math.max(1, parseInt(el.phraseDay.value, 10) || 1);
    const daysToShow = [];
    for (let d = Math.max(1, baseMax - 2); d <= baseMax + 1; d++) {
      daysToShow.push(d);
    }

    el.adminQuickDays.innerHTML = '';
    daysToShow.forEach((d) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `filter-pill${currentVal === d ? ' active' : ''}`;
      chip.textContent = d > baseMax ? `+ Dia ${d}` : `Dia ${d}`;
      chip.addEventListener('click', () => {
        el.phraseDay.value = String(d);
        renderQuickDayChips();
        updatePhraseDayHint();
      });
      el.adminQuickDays.appendChild(chip);
    });
  }

  function parseBatchLines(rawText) {
    const lines = String(rawText || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    let autoDay = getSuggestedNextDay();
    let countInAutoDay = getCardsForSelectedAdminMission().filter((c) => c.day === autoDay).length;
    const parsed = [];

    lines.forEach((line) => {
      const parts = line.split('|').map((p) => p.trim());
      if (parts.length < 3) return;
      const en = parts[0];
      const pron = parts[1];
      const pt = parts[2];
      if (!en || !pt) return;

      let day = parseInt(parts[3], 10);
      if (!day || day < 1) {
        if (countInAutoDay >= 2) {
          autoDay += 1;
          countInAutoDay = 0;
        }
        day = autoDay;
        countInAutoDay += 1;
      }

      parsed.push({
        id: generateId(),
        missionId: selectedAdminMissionId,
        en,
        pron: pron || '-',
        pt,
        day: Math.min(365, day)
      });
    });

    return parsed;
  }

  function openAdminModal(autoNewMission = false) {
    renderAdminMissionSelector();
    closeMissionMetaForm();
    resetPhraseForm();
    switchAdminTab('add');
    renderAdminPanel();
    openModal(el.modalAdmin);
    if (autoNewMission) {
      openMissionMetaForm(null);
    }
  }

  function resetPhraseForm() {
    el.phraseEditId.value = '';
    el.phraseEn.value = '';
    el.phrasePron.value = '';
    el.phrasePt.value = '';
    el.phraseDay.value = String(getSuggestedNextDay());
    el.phraseFormTitle.textContent = '➕ Adicionar Nova Frase';
    el.btnSavePhrase.textContent = 'Salvar Frase';
    el.btnCancelEdit.classList.add('hidden');
    renderQuickDayChips();
    updatePhraseDayHint();
  }

  function renderAdminPanel() {
    renderAdminMissionSelector();
    const currentDay = getCurrentMissionDay();
    const missionCards = getCardsForSelectedAdminMission();
    el.adminDefaultPinAlert.classList.toggle('hidden', state.adminPin !== DEFAULT_PIN);
    el.adminCurrentDay.textContent = `Dia ${currentDay}`;
    el.adminDayNumber.textContent = String(currentDay);
    el.adminStartDate.textContent = formatDateBR(state.missionStartDate);
    el.btnDayPrev.disabled = currentDay <= 1;

    el.adminPhraseCount.textContent = String(missionCards.length);
    if (el.adminTabCount) el.adminTabCount.textContent = String(state.cards.length);
    renderQuickDayChips();
    updatePhraseDayHint();

    // Day filters (for selected mission)
    const uniqueDays = [...new Set(missionCards.map((c) => c.day))].sort((a, b) => a - b);
    if (adminDayFilter !== 'all' && !uniqueDays.includes(Number(adminDayFilter))) {
      adminDayFilter = 'all';
    }

    el.adminDayFilters.innerHTML = '';
    const allPill = document.createElement('button');
    allPill.type = 'button';
    allPill.className = `filter-pill${adminDayFilter === 'all' ? ' active' : ''}`;
    allPill.textContent = `Todos (${missionCards.length})`;
    allPill.addEventListener('click', () => {
      adminDayFilter = 'all';
      renderAdminPanel();
    });
    el.adminDayFilters.appendChild(allPill);

    uniqueDays.forEach((day) => {
      const count = missionCards.filter((c) => c.day === day).length;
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
    const filtered = missionCards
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
          <button type="button" class="mini-action-btn mini-speak">🔊 Ouvir</button>
          <button type="button" class="mini-action-btn mini-edit">✏️ Editar</button>
          <button type="button" class="mini-action-btn mini-delete">🗑️ Excluir</button>
        </div>
      `;

      item.querySelector('.phrase-item-en').textContent = card.en;
      item.querySelector('.meta-pron').textContent = card.pron;
      item.querySelector('.meta-pt').textContent = card.pt;

      item.querySelector('.mini-speak').addEventListener('click', () => {
        speakPhrase(card.en, 1.0, null);
      });

      item.querySelector('.mini-edit').addEventListener('click', () => {
        el.phraseEditId.value = card.id;
        el.phraseEn.value = card.en;
        el.phrasePron.value = card.pron;
        el.phrasePt.value = card.pt;
        el.phraseDay.value = String(card.day);
        el.phraseFormTitle.textContent = '✏️ Editar Frase';
        el.btnSavePhrase.textContent = 'Salvar Alterações';
        el.btnCancelEdit.classList.remove('hidden');
        switchAdminTab('add');
        renderQuickDayChips();
        updatePhraseDayHint();
        el.phraseEn.focus();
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

  // Multi-reminder editors
  el.btnOnboardingSaveRem.addEventListener('click', () => saveReminderFromEditor('onboarding'));
  el.btnOnboardingCancelRem.addEventListener('click', () => resetReminderEditor('onboarding'));
  el.btnProfileSaveRem.addEventListener('click', () => saveReminderFromEditor('profile'));
  el.btnProfileCancelRem.addEventListener('click', () => resetReminderEditor('profile'));

  // Live header preview while typing name (onboarding & profile)
  el.onboardingName.addEventListener('input', () => {
    updateLiveHeaderPreview(el.onboardingName.value, selectedOnboardingAvatar);
  });

  el.profileName.addEventListener('input', () => {
    updateLiveHeaderPreview(el.profileName.value, selectedProfileAvatar);
  });

  // Onboarding: Save Reminders (.ics) & Open Tutorial
  el.btnOnboardingIcs.addEventListener('click', () => {
    downloadRemindersICS(el.onboardingName.value.trim(), state.profile.reminders);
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
    if (!Array.isArray(state.profile.reminders) || state.profile.reminders.length === 0) {
      showToast('Salve pelo menos 1 lembrete antes de começar! ⏰', 'warn');
      return;
    }
    state.profile.name = name;
    state.profile.avatar = selectedOnboardingAvatar;
    syncLegacyReminderTime();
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

  // News & Tutorial Navigation
  el.btnOpenTutorial.addEventListener('click', () => {
    const hasNews = (state.profile.lastSeenTutorialVersion || 0) < TUTORIAL_VERSION;
    if (hasNews) {
      openNewsModal();
    } else {
      openTutorialModal(0);
    }
  });

  el.btnNewsOpenTutorial.addEventListener('click', () => {
    closeModal(el.modalNews);
    openTutorialModal(0);
  });

  el.btnNewsPrev.addEventListener('click', () => {
    if (newsStepIndex > 0) {
      newsStepIndex -= 1;
      renderNewsSlide();
    }
  });

  el.btnNewsNext.addEventListener('click', () => {
    if (newsStepIndex < TUTORIAL_WHATS_NEW.length - 1) {
      newsStepIndex += 1;
      renderNewsSlide();
    } else {
      closeModal(el.modalNews);
    }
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

  // Header & Sub-View: Profile and Reminders
  function openProfileView(focusReminders = false) {
    if (!state.profile.name) {
      el.onboardingName.focus();
      showToast('Digite seu nome abaixo para criar seu perfil! 😊', 'info');
      return;
    }
    selectedProfileAvatar = state.profile.avatar || '🚀';
    renderAvatarPicker(el.profileAvatars, selectedProfileAvatar, (emoji) => {
      selectedProfileAvatar = emoji;
      updateLiveHeaderPreview(el.profileName.value || state.profile.name, emoji);
    });
    el.profileName.value = state.profile.name;
    resetReminderEditor('profile');
    renderRemindersList('profile');
    navigateToSubView('profile');
    if (focusReminders && el.profileRemindersSection) {
      setTimeout(() => {
        el.profileRemindersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  function closeProfileView() {
    navigateToSubView('mission');
  }

  el.btnOpenProfile.addEventListener('click', () => {
    if (activeSubView === 'profile') {
      closeProfileView();
    } else {
      openProfileView(false);
    }
  });

  el.btnCloseProfileView.addEventListener('click', closeProfileView);

  el.btnProfileIcs.addEventListener('click', () => {
    downloadRemindersICS(el.profileName.value.trim(), state.profile.reminders);
  });

  el.profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.profileName.value.trim();
    if (!name) {
      el.profileName.focus();
      showToast('O nome não pode ficar vazio.', 'warn');
      return;
    }
    if (!Array.isArray(state.profile.reminders) || state.profile.reminders.length === 0) {
      showToast('Pelo menos 1 lembrete é obrigatório! Salve um horário acima. ⏰', 'warn');
      return;
    }
    state.profile.name = name;
    state.profile.avatar = selectedProfileAvatar;
    syncLegacyReminderTime();
    saveState();
    closeProfileView();
    showToast('Perfil e lembretes atualizados! ✨', 'success');
  });

  // Top Bar: Journey (🔥), Leaderboard (🏆) & Hamburger Menu (☰)
  el.btnOpenJourney.addEventListener('click', () => {
    if (!state.profile.name) {
      el.onboardingName.focus();
      showToast('Digite seu nome abaixo para começar sua jornada! 🔥', 'info');
      return;
    }
    if (activeSubView === 'journey') {
      navigateToSubView('mission');
    } else {
      navigateToSubView('journey');
    }
  });

  el.btnCloseJourney.addEventListener('click', () => navigateToSubView('mission'));

  el.btnJourneyAddMission.addEventListener('click', () => {
    openNewMissionAfterPin = true;
    openPinModal('verify');
  });

  el.btnOpenLeaderboardTop.addEventListener('click', () => {
    if (!state.profile.name) {
      el.onboardingName.focus();
      showToast('Crie seu nome rapidinho abaixo para entrar no Placar! 🏆', 'info');
      return;
    }
    if (activeSubView === 'leaderboard') {
      navigateToSubView('mission');
    } else {
      navigateToSubView('leaderboard');
    }
  });

  el.btnOpenMenu.addEventListener('click', () => {
    openModal(el.modalMenu);
  });

  // Hamburger Drawer Menu Actions
  el.menuItemMission.addEventListener('click', () => {
    closeModal(el.modalMenu);
    navigateToSubView('mission');
  });

  el.menuItemJourney.addEventListener('click', () => {
    closeModal(el.modalMenu);
    if (!state.profile.name) {
      el.onboardingName.focus();
      showToast('Digite seu nome abaixo para começar sua jornada! 🔥', 'info');
      return;
    }
    navigateToSubView('journey');
  });

  el.menuItemProfile.addEventListener('click', () => {
    closeModal(el.modalMenu);
    openProfileView(false);
  });

  el.menuItemLeaderboard.addEventListener('click', () => {
    closeModal(el.modalMenu);
    if (!state.profile.name) {
      el.onboardingName.focus();
      showToast('Crie seu nome rapidinho abaixo para entrar no Placar! 🏆', 'info');
      return;
    }
    navigateToSubView('leaderboard');
  });

  el.menuItemTutorial.addEventListener('click', () => {
    closeModal(el.modalMenu);
    const hasNews = (state.profile.lastSeenTutorialVersion || 0) < TUTORIAL_VERSION;
    if (hasNews) {
      openNewsModal();
    } else {
      openTutorialModal(0);
    }
  });

  el.menuItemSettings.addEventListener('click', () => {
    closeModal(el.modalMenu);
    navigateToSubView('settings');
  });

  el.menuItemFeedback.addEventListener('click', () => {
    closeModal(el.modalMenu);
    navigateToSubView('feedback');
  });

  // Settings View Actions (Custom Pace, Theme & SFX)
  el.btnCloseSettings.addEventListener('click', () => navigateToSubView('mission'));

  el.btnPaceMinus.addEventListener('click', () => {
    setDailyPace((Number(state.profile.dailyNewGoal) || 2) - 1);
  });

  el.btnPacePlus.addEventListener('click', () => {
    setDailyPace((Number(state.profile.dailyNewGoal) || 2) + 1);
  });

  document.querySelectorAll('.pace-mini-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      setDailyPace(chip.getAttribute('data-pace'));
    });
  });

  document.querySelectorAll('.theme-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.profile.theme = chip.getAttribute('data-theme-val') || 'auto';
      saveState();
      applyTheme();
    });
  });

  el.btnSettingsSfx.addEventListener('click', () => {
    unlockAudioContext();
    state.profile.sfxEnabled = !state.profile.sfxEnabled;
    saveState();
    updateSfxSettingsUI();
    if (state.profile.sfxEnabled) {
      playSound('easy');
    }
    showToast(state.profile.sfxEnabled ? '🔔 Efeitos sonoros ativados' : '🔕 Efeitos sonoros silenciados', 'info');
  });

  el.btnSettingsGoProfile.addEventListener('click', () => {
    openProfileView(false);
  });

  el.menuItemAdmin.addEventListener('click', () => {
    closeModal(el.modalMenu);
    openPinModal('verify');
  });

  // Leaderboard Actions
  el.btnCloseLeaderboard.addEventListener('click', () => navigateToSubView('mission'));

  el.btnShareScoreWa.addEventListener('click', () => {
    const url = buildScoreShareUrl();
    const xp = computeMyXP();
    const streak = state.stats.streak || 0;
    const mastered = getMasteredCount();
    const text =
      `🏆 *Meu placar no Projeto Level Up!*\n\n` +
      `${state.profile.avatar || '🚀'} *${state.profile.name}* (${getRankTitle(xp)})\n` +
      `⚡ ${xp} XP | 🔥 ${streak} dias seguidos | ⭐ ${mastered} dominadas\n\n` +
      `Toque no link abaixo para atualizar meu placar no seu ranking e ver quem está na frente:\n${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    showToast('Abrindo WhatsApp com seu placar! 🏆', 'success');
  });

  el.btnCopyScoreLink.addEventListener('click', async () => {
    const url = buildScoreShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('🔗 Link do seu placar copiado! Cole no grupo da família.', 'success');
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      window.prompt('Copie o link do seu placar:', url);
    }
  });

  // Feedback / Sugerir Melhoria Actions
  el.btnCloseFeedback.addEventListener('click', () => navigateToSubView('mission'));

  document.querySelectorAll('.cat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedFeedbackCategory = chip.getAttribute('data-cat') || 'Nova ideia ✨';
      document.querySelectorAll('.cat-chip').forEach((c) => c.classList.remove('selected'));
      chip.classList.add('selected');
    });
  });

  function buildFeedbackText() {
    const msg = el.feedbackMessage.value.trim();
    const author = state.profile.name || 'Visitante';
    return (
      `💡 *Sugestão para o Projeto Level Up (${APP_VERSION})*\n` +
      `👤 De: ${author}\n` +
      `🏷️ Assunto: ${selectedFeedbackCategory}\n\n` +
      `"${msg}"`
    );
  }

  el.feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = el.feedbackMessage.value.trim();
    if (!msg) {
      el.feedbackMessage.focus();
      showToast('Escreva sua ideia ou opinião antes de enviar! 😊', 'warn');
      return;
    }
    const text = buildFeedbackText();
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    showToast('Obrigado pela sua dica! Abrindo WhatsApp para enviar 💬', 'success');
  });

  el.btnCopyFeedback.addEventListener('click', async () => {
    const msg = el.feedbackMessage.value.trim();
    if (!msg) {
      el.feedbackMessage.focus();
      showToast('Escreva sua sugestão primeiro para copiar! 😊', 'warn');
      return;
    }
    const text = buildFeedbackText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('📋 Sugestão copiada! Agora é só enviar.', 'success');
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      window.prompt('Copie sua sugestão:', text);
    }
  });

  // Celebration: Unlock Extra Phrases, Repeat Today's Lessons & View Reminders
  el.btnUnlockExtra.addEventListener('click', unlockExtraPhrasesToday);
  el.btnRepeatToday.addEventListener('click', startRepeatTodayPractice);

  el.btnExitPractice.addEventListener('click', () => {
    stopAllAudio();
    isPracticeMode = false;
    sessionQueue = [];
    buildDueQueue();
    renderHeaderAndStrip();
    renderMissionArea();
  });

  el.btnViewReminders.addEventListener('click', () => {
    openProfileView(true);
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
      hasAnsweredInThisSession = true;
      unlockAudioContext();
      stopAllAudio();

      const rating = btn.getAttribute('data-rating');
      const cardId = sessionQueue[0];

      el.flashcard.classList.remove('anim-enter', 'anim-pop', 'anim-wobble');
      void el.flashcard.offsetWidth;
      el.flashcard.classList.add(rating === 'blank' ? 'anim-wobble' : 'anim-pop');

      setTimeout(() => {
        if (isPracticeMode) {
          applyPracticeFeedback(cardId, rating);
        } else {
          applyCardFeedback(cardId, rating);
        }
        renderHeaderAndStrip();
        renderMissionArea();
      }, 210);
    });
  });

  // Admin: Mission Selector & Create/Edit Mission
  el.adminMissionSelect.addEventListener('change', () => {
    selectedAdminMissionId = el.adminMissionSelect.value;
    adminDayFilter = 'all';
    resetPhraseForm();
    renderAdminPanel();
  });

  el.btnToggleNewMission.addEventListener('click', () => {
    openMissionMetaForm(null);
  });

  el.btnEditCurrentMission.addEventListener('click', () => {
    const cur = (state.missions || []).find((m) => m.id === selectedAdminMissionId);
    if (cur) openMissionMetaForm(cur);
  });

  el.btnCancelMissionMeta.addEventListener('click', closeMissionMetaForm);

  el.missionMetaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = el.missionMetaEditId.value.trim();
    const title = el.missionMetaTitle.value.trim();
    const subtitle = el.missionMetaSub.value.trim();
    const emoji = el.missionMetaEmoji.value.trim() || '🚀';

    if (!title) {
      el.missionMetaTitle.focus();
      showToast('Digite um nome para a missão! 🗺️', 'warn');
      return;
    }

    if (editId) {
      const idx = state.missions.findIndex((m) => m.id === editId);
      if (idx !== -1) {
        state.missions[idx] = { ...state.missions[idx], title, subtitle, emoji };
        showToast('Missão atualizada! ✏️', 'success');
      }
    } else {
      const nextOrder = state.missions.reduce((max, m) => Math.max(max, m.order || 0), 0) + 1;
      const newMission = {
        id: 'm-' + Date.now().toString(36),
        order: nextOrder,
        title,
        subtitle,
        emoji
      };
      state.missions.push(newMission);
      selectedAdminMissionId = newMission.id;
      openJourneyMissionIds.add(newMission.id);
      showToast(`🎉 ${title} criada! Agora adicione as frases dela.`, 'success');
    }

    saveState();
    closeMissionMetaForm();
    resetPhraseForm();
    renderAdminPanel();
    renderView();
  });

  // Admin: Tabs, Test Audio, Quick Days, Batch Import & Backup
  document.querySelectorAll('.admin-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchAdminTab(btn.getAttribute('data-admin-tab'));
    });
  });

  el.btnTestPhraseAudio.addEventListener('click', () => {
    const text = el.phraseEn.value.trim();
    if (!text) {
      el.phraseEn.focus();
      showToast('Digite uma frase em inglês para testar o áudio! 🔊', 'warn');
      return;
    }
    speakPhrase(text, 1.0, null);
  });

  el.phraseDay.addEventListener('input', () => {
    renderQuickDayChips();
    updatePhraseDayHint();
  });

  el.btnBatchExample.addEventListener('click', () => {
    const nextD = getSuggestedNextDay();
    el.batchInput.value =
      `Good morning, family! | Gúd mór-nin, fé-mi-li | Bom dia, família! | ${nextD}\n` +
      `Let's learn together! | Léts lârn tu-gué-der | Vamos aprender juntos! | ${nextD}`;
    const parsed = parseBatchLines(el.batchInput.value);
    el.batchPreviewCount.textContent = `${parsed.length} linhas prontas`;
  });

  el.batchInput.addEventListener('input', () => {
    const parsed = parseBatchLines(el.batchInput.value);
    el.batchPreviewCount.textContent = `${parsed.length} ${parsed.length === 1 ? 'linha pronta' : 'linhas prontas'}`;
  });

  el.btnBatchImport.addEventListener('click', () => {
    const parsed = parseBatchLines(el.batchInput.value);
    if (parsed.length === 0) {
      el.batchInput.focus();
      showToast('Cole pelo menos 1 linha no formato: Inglês | Pronúncia | Tradução', 'warn');
      return;
    }
    state.cards.push(...parsed);
    saveState();
    el.batchInput.value = '';
    el.batchPreviewCount.textContent = '0 linhas prontas';
    renderAdminPanel();
    renderView();
    switchAdminTab('list');
    showToast(`⚡ ${parsed.length} ${parsed.length === 1 ? 'frase adicionada' : 'frases adicionadas'} com sucesso!`, 'success');
  });

  el.btnExportBatch.addEventListener('click', async () => {
    const text = [...state.cards]
      .sort((a, b) => a.day - b.day)
      .map((c) => `${c.en} | ${c.pron} | ${c.pt} | ${c.day}`)
      .join('\n');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('📋 Todas as frases copiadas em formato de texto!', 'success');
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      window.prompt('Copie suas frases abaixo:', text);
    }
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
        state.cards[idx] = { ...state.cards[idx], en, pron, pt, day, missionId: selectedAdminMissionId };
        showToast('Frase atualizada com sucesso! ✏️', 'success');
      }
    } else {
      state.cards.push({
        id: generateId(),
        missionId: selectedAdminMissionId,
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
      `🚀 *Projeto Level Up: Missão de Inglês da Família!*\n\n` +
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
    state.missions = DEFAULT_MISSIONS.map((m) => ({ ...m }));
    state.cards = DEFAULT_CARDS.map((c) => ({ ...c, missionId: 'm1' }));
    selectedAdminMissionId = 'm1';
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
    applyTheme();
    const importedCount = checkAndImportSharedMission();
    const importedFriend = checkAndImportSharedScore();

    if (importedFriend && state.profile.name) {
      activeSubView = 'leaderboard';
    }

    renderView();

    if (importedCount) {
      showToast(
        `🎉 Nova Missão importada! ${importedCount} frases sincronizadas mantendo seu progresso!`,
        'success'
      );
    }

    if (importedFriend) {
      showToast(
        `🏆 Placar de ${importedFriend.name} (${importedFriend.xp} XP) atualizado no seu Ranking!`,
        'success'
      );
    }

    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js')
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {});
    }
  }

  boot();
})();
