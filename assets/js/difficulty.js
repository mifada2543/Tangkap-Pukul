// Progresi kesulitan selama ronde. Modul murni: tidak menyentuh DOM.

// Interpolasi linier dari a ke b pada posisi t.
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Proporsi waktu berlalu (0..1), dikunci agar tidak keluar rentang.
export function getProgress(elapsedMs, durationMs) {
  if (!(durationMs > 0)) return 0; // hindari pembagian dengan nol
  const t = elapsedMs / durationMs;
  if (t < 0) return 0;
  if (t > 1) return 1;
  return t;
}

// Jeda spawn (ms): makin pendek menjelang akhir ronde.
export function getSpawnInterval(progress, preset) {
  return lerp(preset.spawnStart, preset.spawnEnd, progress);
}

// Lama tikus muncul (ms): makin pendek menjelang akhir ronde.
export function getUpTime(progress, preset) {
  return lerp(preset.upStart, preset.upEnd, progress);
}

// Jumlah tikus bersamaan naik bertahap: 1 → 2 → 3.
// Ambang diturunkan agar opsi dua tikus lebih awal bisa muncul.
export function getMaxConcurrent(progress) {
  if (progress < 0.1) return 1;
  if (progress < 0.45) return 2;
  return 3;
}

// Peluang spawn bersamaan (burst) naik seiring progres ronde.
export function getBurstChance(progress, preset) {
  const start = Number(preset?.burstChanceStart) || 0;
  const end = Number(preset?.burstChanceEnd) || 0;
  return lerp(start, end, progress);
}
