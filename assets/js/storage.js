// Penyimpanan lokal (localStorage) untuk skor terbaik dan preferensi.
// Semua akses dibungkus try/catch (mode private/incognito bisa melempar).

import { DEFAULT_SKIN } from './config.js';
import { isValidSkin, getSkin as normalizeSkin, initialProgress } from './skins.js';

const PREFIX = 'whack.';
const DEFAULT_DIFFICULTY = 'standar';
const DEFAULT_DURATION = 30;

const KEY_MUTED = `${PREFIX}muted`;
const KEY_DIFFICULTY = `${PREFIX}difficulty`;
const KEY_DURATION = `${PREFIX}duration`;
const KEY_SKIN = `${PREFIX}skin`;
const KEY_UNLOCKED_SKINS = `${PREFIX}unlockedSkins`;
const KEY_PROGRESS = `${PREFIX}progress`;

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

// Skin aktif: selalu dikembalikan salah satu skin valid.
export function getSkin() {
  return normalizeSkin(get(KEY_SKIN, DEFAULT_SKIN));
}

export function setSkin(key) {
  return set(KEY_SKIN, normalizeSkin(key));
}

// Daftar skin terbuka: klasik selalu ada, sisanya harus valid dan unik.
export function getUnlockedSkins() {
  let parsed = null;
  try {
    parsed = JSON.parse(get(KEY_UNLOCKED_SKINS, 'null'));
  } catch {
    parsed = null;
  }
  const list = Array.isArray(parsed) ? parsed.filter(isValidSkin) : [];
  return [...new Set([DEFAULT_SKIN, ...list])];
}

export function setUnlockedSkins(list) {
  const entries = Array.isArray(list) ? list.filter(isValidSkin) : [];
  const normalized = [...new Set([DEFAULT_SKIN, ...entries])];
  return set(KEY_UNLOCKED_SKINS, JSON.stringify(normalized));
}

function normalizeProgress(value) {
  const base = initialProgress();
  if (!value || typeof value !== 'object' || Array.isArray(value)) return base;
  const cleanDifficulties = Array.isArray(value.cleanDifficulties)
    ? [...new Set(value.cleanDifficulties.filter((key) => typeof key === 'string'))]
    : [];
  return {
    goldHits: Number(value.goldHits) || base.goldHits,
    cleanDifficulties,
    bestScore: Number(value.bestScore) || base.bestScore,
    bestHits: Number(value.bestHits) || base.bestHits,
    maxMultiplier: Number(value.maxMultiplier) || base.maxMultiplier,
  };
}

// Progres tantangan: field yang hilang/rusak diisi nilai awal.
export function getProgress() {
  let parsed = null;
  try {
    parsed = JSON.parse(get(KEY_PROGRESS, 'null'));
  } catch {
    parsed = null;
  }
  return normalizeProgress(parsed);
}

export function setProgress(obj) {
  return set(KEY_PROGRESS, JSON.stringify(normalizeProgress(obj)));
}
