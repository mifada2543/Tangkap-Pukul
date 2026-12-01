// Konstanta dan preset permainan. Modul murni: tidak menyentuh DOM.

export const CONFIG = {
  totalHoles: 9,
  hitCooldownMs: 250,
  minScore: 0,
  comboStepHits: 3,
  comboStepValue: 0.5,
  comboMax: 5,
  goldCornerIndexes: [0, 2, 6, 8],
};

// Durasi ronde yang tersedia (detik).
export const DURATIONS = [30, 60];

export const MOLES = {
  biasa: { score: 10, label: 'Tikus biasa' },
  emas: { score: 30, label: 'Tikus emas' },
  bom: { score: -20, label: 'Bom' },
};

// Preset kesulitan. Nilai ms.
export const PRESETS = {
  santai: {
    key: 'santai',
    label: 'Santai',
    spawnStart: 1500,
    spawnEnd: 800,
    upStart: 1800,
    upEnd: 1000,
    bombChance: 0,
    bombFromMs: Infinity,
    burstChanceStart: 0.08,
    burstChanceEnd: 0.2,
  },
  standar: {
    key: 'standar',
    label: 'Standar',
    spawnStart: 1100,
    spawnEnd: 500,
    upStart: 1400,
    upEnd: 650,
    bombChance: 0.08,
    bombFromMs: 8000,
    burstChanceStart: 0.18,
    burstChanceEnd: 0.4,
  },
  tantangan: {
    key: 'tantangan',
    label: 'Tantangan',
    spawnStart: 850,
    spawnEnd: 380,
    upStart: 1100,
    upEnd: 550,
    bombChance: 0.12,
    bombFromMs: 5000,
    burstChanceStart: 0.3,
    burstChanceEnd: 0.55,
  },
};

export const DEFAULT_DIFFICULTY = 'standar';
export const DEFAULT_DURATION = 30;

export function getPreset(key) {
  return PRESETS[key] || PRESETS[DEFAULT_DIFFICULTY];
}

export function isValidDifficulty(key) {
  return Object.prototype.hasOwnProperty.call(PRESETS, key);
}

export function isValidDuration(seconds) {
  return DURATIONS.includes(Number(seconds));
}

// Kuota tikus emas: tetap 3 untuk 30 detik dan 6 untuk 60 detik.
// Waktu adalah elapsedMs (sejak ronde mulai), bukan sisa waktu.
export function getGoldSchedule(durationSeconds) {
  return durationSeconds === 60
    ? [30000, 33600, 37200, 40800, 44400, 48000]
    : [15000, 19500, 24000];
}
