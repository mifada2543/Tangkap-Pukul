// Penyimpanan lokal (localStorage) untuk skor terbaik dan preferensi.
// Semua akses dibungkus try/catch (mode private/incognito bisa melempar).

const PREFIX = 'whack.';
const DEFAULT_DIFFICULTY = 'standar';
const DEFAULT_DURATION = 30;

const KEY_MUTED = `${PREFIX}muted`;
const KEY_DIFFICULTY = `${PREFIX}difficulty`;
const KEY_DURATION = `${PREFIX}duration`;

// Kunci skor terbaik: whack.highScore.<difficulty>.<durasi>
function bestKey(difficulty, durationSeconds) {
  return `${PREFIX}highScore.${difficulty}.${durationSeconds}`;
}

// Baca nilai; kembalikan fallback jika gagal atau tidak ada.
export function get(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

// Tulis nilai; kembalikan true jika berhasil.
export function set(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}

// Skor terbaik untuk kombinasi kesulitan & durasi (angka, minimal 0).
export function getBest(difficulty, durationSeconds) {
  return Number(get(bestKey(difficulty, durationSeconds), 0)) || 0;
}

// Simpan hanya jika skor lebih besar dari yang tersimpan.
export function setBest(difficulty, durationSeconds, score) {
  const value = Number(score) || 0;
  if (value <= getBest(difficulty, durationSeconds)) return false;
  return set(bestKey(difficulty, durationSeconds), value);
}

// Preferensi suara.
export function getMuted() {
  return String(get(KEY_MUTED, 'false')) === 'true';
}

export function setMuted(muted) {
  return set(KEY_MUTED, muted ? 'true' : 'false');
}

// Preferensi kesulitan.
export function getDifficulty() {
  return get(KEY_DIFFICULTY, DEFAULT_DIFFICULTY) || DEFAULT_DIFFICULTY;
}

export function setDifficulty(key) {
  return set(KEY_DIFFICULTY, key);
}

// Preferensi durasi ronde (detik).
export function getDuration() {
  return Number(get(KEY_DURATION, DEFAULT_DURATION)) || 0;
}

export function setDuration(seconds) {
  return set(KEY_DURATION, Number(seconds) || 0);
}
