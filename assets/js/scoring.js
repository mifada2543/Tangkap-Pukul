// Perhitungan skor, kombo, dan akurasi. Modul murni: tidak menyentuh DOM.

// Nilai dasar setiap jenis target.
const BASE_POINTS = { biasa: 10, emas: 30, bom: -20 };

// Pengali kombo: naik tiap 3 pukulan, maksimal ×5.
export function getMultiplier(streak) {
  return Math.min(5, 1 + Math.floor(streak / 3) * 0.5);
}

// Poin untuk satu pukulan, dibulatkan ke bilangan bulat.
export function pointsFor(type, multiplier) {
  const base = BASE_POINTS[type] ?? 0;
  return Math.round(base * multiplier);
}

// Skor tidak pernah negatif.
export function clampScore(value) {
  return Math.max(0, value);
}

// Akurasi = pukulan sah dibagi total target yang bisa dipukul.
export function getAccuracy(stats) {
  return stats.hittable > 0 ? stats.hits / stats.hittable : 0;
}

// Bonus presisi +100 jika bersih dan cukup banyak pukulan sah.
export function precisionBonus(stats) {
  const clean = stats.misses === 0 && stats.bombsHit === 0;
  const enough = stats.hittable > 0 && stats.hits >= 0.5 * stats.hittable;
  return clean && enough ? 100 : 0;
}
