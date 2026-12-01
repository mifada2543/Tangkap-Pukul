// Pemilihan lubang dan jenis target. Modul murni: tidak menyentuh DOM.

import { getBurstChance } from './difficulty.js';

const CORNERS = [0, 2, 6, 8];

// Ambil satu indeks acak dari kandidat; -1 jika tidak ada.
function pickFrom(candidates) {
  if (candidates.length === 0) return -1;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

// Lubang kosong, bukan lubang terakhir (cegah pola dua kali berturut).
export function pickHole(holes, lastHole) {
  const candidates = [];
  for (let i = 0; i < holes.length; i++) {
    if (holes[i] == null && i !== lastHole) candidates.push(i);
  }
  return pickFrom(candidates);
}

// Sama seperti pickHole, tapi hanya sudut (0, 2, 6, 8) untuk emas.
export function pickCornerHole(holes) {
  const candidates = CORNERS.filter((i) => holes[i] == null);
  return pickFrom(candidates);
}

// Tentukan jenis tikus: emas sesuai kuota, bom sesuai probabilitas, sisanya biasa.
export function pickType(elapsedMs, preset, goldDue) {
  if (goldDue) return 'emas';
  if (elapsedMs >= preset.bombFromMs && Math.random() < preset.bombChance) {
    return 'bom';
  }
  return 'biasa';
}

// Jumlah tikus yang muncul sekaligus dalam satu event spawn.
// Dasar 1; dengan peluang `burstChance` bisa 2, dan sesekali 3 jika izin konkuren 3.
export function getSpawnCount(progress, preset, maxConcurrent) {
  if (maxConcurrent <= 1) return 1;
  if (Math.random() >= getBurstChance(progress, preset)) return 1;
  if (maxConcurrent >= 3 && Math.random() < 0.35) return 3;
  return 2;
}

// State awal seekor tikus saat muncul.
export function makeMole(type, upMs) {
  return {
    type,
    state: 'up',
    remainingUp: upMs,
    hitRemaining: 0,
    whacked: false,
  };
}
