// Entrypoint: bootstrap UI, pasang event, dan hubungkan input ke game.

import { ui } from './ui.js';
import { Game } from './game.js';
import { bindInput } from './input.js';
import { initAudio, setMuted as setAudioMuted } from './audio.js';
import * as storage from './storage.js';

const game = new Game(ui);

ui.init();
const savedMuted = storage.getMuted();
setAudioMuted(savedMuted);
ui.setMuted(savedMuted);
game.goToStart();

// Pengaturan di layar mulai.
document.querySelectorAll('[data-difficulty]').forEach((button) => {
  button.addEventListener('click', () => game.setDifficulty(button.dataset.difficulty));
});
document.querySelectorAll('[data-duration]').forEach((button) => {
  button.addEventListener('click', () => game.setDuration(button.dataset.duration));
});

// Tombol utama. AudioContext dibuat saat gesture pertama (autoplay policy).
document.getElementById('btn-start').addEventListener('click', () => {
  initAudio();
  game.start();
});
document.getElementById('btn-again').addEventListener('click', () => game.start());
document.getElementById('btn-settings').addEventListener('click', () => game.goToStart());
document.getElementById('btn-pause').addEventListener('click', () => game.togglePause());
document.getElementById('btn-mute').addEventListener('click', () => game.toggleMute());
document.getElementById('btn-restart').addEventListener('click', () => game.start());

// Overlay pause.
document.getElementById('btn-resume').addEventListener('click', () => game.togglePause());
document.getElementById('btn-pause-restart').addEventListener('click', () => game.start());
document.getElementById('btn-quit').addEventListener('click', () => game.goToStart());

// Mouse, sentuhan, dan keyboard.
bindInput({
  board: ui.board,
  onWhack: (index) => game.whack(index),
  onAction: (name) => game.action(name),
});

// Jika tab disembunyikan saat main, jeda otomatis agar timer tidak meloncat.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.status === 'playing') game.togglePause();
});
