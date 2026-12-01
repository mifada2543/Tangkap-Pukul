// ui.js — satu-satunya modul yang menyentuh DOM untuk urusan tampilan.
// Semua elemen di-cache sekali di init(); grid 9 lubang dibuat di sini, bukan di HTML.

const SCREEN_IDS = {
  start: 'screen-start',
  play: 'screen-play',
  gameover: 'screen-gameover',
};

const HOLE_COUNT = 9;
const POPUP_LIFETIME_MS = 800;
const MOLE_TYPES = ['biasa', 'emas', 'bom'];
const POPUP_KINDS = ['score', 'gold', 'bomb', 'miss'];

// Cache elemen (diisi oleh init).
const els = {};
// Referensi tiap lubang: { el, mole, pit, ... }.
let holes = [];
// Popup aktif: { el, timerId }.
let popups = [];
// Durasi terpilih (ms) dipakai renderHud saat game belum mengirim durationMs.
let selectedDurationMs = 30_000;

function byId(id) {
  return document.getElementById(id);
}

// Hindari menulis DOM kalau teksnya tidak berubah (dipanggil tiap frame).
function setText(el, value) {
  if (el && el.textContent !== value) el.textContent = value;
}

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

// Pengali tampil utuh bila bulat, atau satu desimal (1, 1.5, 2, ...).
function formatMultiplier(value) {
  const n = Math.round(toNumber(value, 1) * 10) / 10;
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function markupMole() {
  // Struktur tikus murni span — tidak ada aset gambar eksternal.
  return `
    <span class="hole__pit"></span>
    <span class="mole" data-type="biasa">
      <span class="mole__ear mole__ear--left"></span>
      <span class="mole__ear mole__ear--right"></span>
      <span class="mole__face">
        <span class="mole__eye mole__eye--left"></span>
        <span class="mole__eye mole__eye--right"></span>
        <span class="mole__snout"><span class="mole__nose"></span></span>
      </span>
      <span class="mole__star" aria-hidden="true">★</span>
      <span class="mole__fuse" aria-hidden="true">!</span>
    </span>
  `;
}

function init() {
  // Layar.
  els.screenStart = byId(SCREEN_IDS.start);
  els.screenPlay = byId(SCREEN_IDS.play);
  els.screenGameover = byId(SCREEN_IDS.gameover);

  // Start & HUD.
  els.startBest = byId('start-best');
  els.hudScore = byId('hud-score');
  els.hudTime = byId('hud-time');
  els.hudCombo = byId('hud-combo');
  els.hudLevel = byId('hud-level');
  els.hudBest = byId('hud-best');
  els.hudProgress = byId('hud-progress');
  els.hudProgressFill = byId('hud-progress-fill');

  els.btnPause = byId('btn-pause');
  els.btnMute = byId('btn-mute');
  els.btnRestart = byId('btn-restart');
  els.board = byId('board');

  // Game over.
  els.goScore = byId('go-score');
  els.goBest = byId('go-best');
  els.goBadge = byId('go-badge');
  els.goHits = byId('go-hits');
  els.goAccuracy = byId('go-accuracy');
  els.goMisses = byId('go-misses');
  els.goBombs = byId('go-bombs');
  els.goBonus = byId('go-bonus');
  els.btnAgain = byId('btn-again');
  els.btnSettings = byId('btn-settings');

  // Overlay jeda.
  els.pauseOverlay = byId('pause-overlay');
  els.btnResume = byId('btn-resume');
  els.btnPauseRestart = byId('btn-pause-restart');
  els.btnQuit = byId('btn-quit');

  els.difficultyButtons = Array.from(document.querySelectorAll('[data-difficulty]'));
  els.durationButtons = Array.from(document.querySelectorAll('[data-duration]'));

  clearPopups();
  holes = [];

  if (els.board) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < HOLE_COUNT; i += 1) {
      const hole = document.createElement('button');
      hole.type = 'button';
      hole.className = 'hole';
      hole.dataset.index = String(i);
      hole.setAttribute('aria-label', `Lubang ${i + 1}`);
      hole.innerHTML = markupMole();

      const mole = hole.querySelector('.mole');
      holes.push({
        el: hole,
        pit: hole.querySelector('.hole__pit'),
        mole,
        earLeft: hole.querySelector('.mole__ear--left'),
        earRight: hole.querySelector('.mole__ear--right'),
        face: hole.querySelector('.mole__face'),
        eyeLeft: hole.querySelector('.mole__eye--left'),
        eyeRight: hole.querySelector('.mole__eye--right'),
        snout: hole.querySelector('.mole__snout'),
        nose: hole.querySelector('.mole__nose'),
        star: hole.querySelector('.mole__star'),
        fuse: hole.querySelector('.mole__fuse'),
      });
      fragment.appendChild(hole);
    }
    els.board.appendChild(fragment);
  }

  return ui;
}

function showScreen(name) {
  Object.keys(SCREEN_IDS).forEach((key) => {
    const el = els[`screen${key.charAt(0).toUpperCase()}${key.slice(1)}`] || byId(SCREEN_IDS[key]);
    if (!el) return;
    const active = key === name;
    el.classList.toggle('is-active', active);
    el.classList.toggle('is-hidden', !active);
  });
}

function renderHud(game) {
  const data = game || {};
  setText(els.hudScore, String(Math.round(toNumber(data.score))));

  const seconds = Math.max(0, Math.ceil(toNumber(data.remainingMs) / 1000));
  setText(els.hudTime, String(seconds));

  const multiplier = toNumber(data.multiplier, 1);
  setText(els.hudCombo, `×${formatMultiplier(multiplier)}`);
  els.hudCombo?.classList.toggle('is-hot', multiplier > 1);

  setText(els.hudLevel, String(Math.max(1, Math.round(toNumber(data.level, 1)))));
  setText(els.hudBest, String(Math.round(toNumber(data.best))));

  // Bar waktu: update hanya kalau diketahui durasi totalnya.
  const durationMs = toNumber(data.durationMs, 0) || selectedDurationMs;
  if (durationMs > 0 && els.hudProgressFill) {
    const ratio = Math.min(1, Math.max(0, toNumber(data.remainingMs) / durationMs));
    const width = `${(ratio * 100).toFixed(1)}%`;
    if (els.hudProgressFill.style.width !== width) els.hudProgressFill.style.width = width;
  }
  els.hudProgress?.classList.toggle('is-low', seconds <= 10);
}

function setHole(index, mole) {
  const ref = holes[index];
  if (!ref) return;

  const state = mole && mole.state;
  if (state === 'hidden' || state === 'gone' || state === 'fallen') {
    clearHole(index);
    return;
  }

  const type = MOLE_TYPES.includes(mole && mole.type) ? mole.type : 'biasa';
  const hitRemaining = toNumber(mole && mole.hitRemaining);
  const isHit = state === 'hit' || (mole && mole.whacked === true) || hitRemaining > 0;
  const isUp = isHit || state === 'up' || state === 'rising';

  ref.mole.dataset.type = type;
  ref.el.classList.toggle('is-up', isUp);
  ref.el.classList.toggle('is-hit', isHit);
}

function clearHole(index) {
  const ref = holes[index];
  if (!ref) return;
  ref.el.classList.remove('is-up', 'is-hit');
  ref.mole.dataset.type = 'biasa';
}

function showPopup(index, text, kind) {
  const ref = holes[index];
  if (!ref) return;

  const safeKind = POPUP_KINDS.includes(kind) ? kind : 'score';
  const popup = document.createElement('span');
  popup.className = `popup popup--${safeKind}`;
  popup.textContent = String(text == null ? '' : text);
  ref.el.appendChild(popup);

  const entry = { el: popup, timerId: 0 };
  entry.timerId = window.setTimeout(() => {
    popup.remove();
    const at = popups.indexOf(entry);
    if (at !== -1) popups.splice(at, 1);
  }, POPUP_LIFETIME_MS);
  popups.push(entry);
}

function clearPopups() {
  popups.forEach((entry) => {
    window.clearTimeout(entry.timerId);
    entry.el.remove();
  });
  popups = [];
}

function showGameOver(result) {
  const data = result || {};
  setText(els.goScore, String(Math.round(toNumber(data.score))));
  setText(els.goBest, String(Math.round(toNumber(data.best))));
  setText(els.goBadge, data.isNewBest ? 'REKOR BARU!' : '');
  setText(els.goHits, String(Math.round(toNumber(data.hits))));
  setText(els.goMisses, String(Math.round(toNumber(data.misses))));
  setText(els.goBombs, String(Math.round(toNumber(
    data.bombsHit === undefined ? data.bombs : data.bombsHit,
  ))));
  setText(els.goBonus, String(Math.round(toNumber(data.bonus))));

  // accuracy bisa 0..1 (rasio) atau 0..100 (persen): normalisasi ke persen bulat.
  const raw = toNumber(data.accuracy);
  const percent = raw >= 0 && raw <= 1 ? raw * 100 : raw;
  setText(els.goAccuracy, `${Math.round(percent)}%`);
}

function setSelection(selection) {
  const data = selection || {};
  (els.difficultyButtons || []).forEach((btn) => {
    const selected = btn.dataset.difficulty === String(data.difficulty);
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
  (els.durationButtons || []).forEach((btn) => {
    const selected = Number(btn.dataset.duration) === Number(data.duration);
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
  if (data.duration !== undefined && data.duration !== null) {
    selectedDurationMs = Math.max(0, toNumber(data.duration)) * 1000;
  }
}

function setBest(score) {
  const best = String(Math.round(toNumber(score)));
  setText(els.startBest, best);
  setText(els.hudBest, best);
}

function setMuted(muted) {
  const isMuted = Boolean(muted);
  setText(els.btnMute, isMuted ? 'Suara: OFF' : 'Suara: ON');
  els.btnMute?.classList.toggle('is-muted', isMuted);
  els.btnMute?.setAttribute('aria-pressed', String(isMuted));
}

function showPauseOverlay(show) {
  if (!els.pauseOverlay) return;
  els.pauseOverlay.classList.toggle('is-hidden', !show);
  els.pauseOverlay.setAttribute('aria-hidden', String(!show));
}

function setBoardEnabled(enabled) {
  const board = els.board || byId('board');
  if (!board) return;
  board.classList.toggle('is-disabled', !enabled);
  board.setAttribute('aria-disabled', String(!enabled));
}

// API publik: named export, bukan default.
export const ui = {
  get board() {
    return els.board || byId('board');
  },
  init,
  showScreen,
  renderHud,
  setHole,
  clearHole,
  showPopup,
  clearPopups,
  showGameOver,
  setSelection,
  setBest,
  setMuted,
  showPauseOverlay,
  setBoardEnabled,
};
