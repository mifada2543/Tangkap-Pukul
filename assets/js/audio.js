// Sintesis suara memakai Web Audio API — tanpa file audio eksternal.
// AudioContext dibuat saat user gesture pertama (autoplay policy).

let ctx = null;
let muted = false;
let noiseBuffer = null;

// Buffer noise dibuat sekali dan dipakai ulang.
function getNoiseBuffer(context) {
  if (noiseBuffer) return noiseBuffer;
  try {
    const length = Math.floor(context.sampleRate * 0.3);
    noiseBuffer = context.createBuffer(1, length, context.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  } catch {
    return null;
  }
  return noiseBuffer;
}

// Buat (atau perbarui) AudioContext. Aman dipanggil berkali-kali.
export function initAudio() {
  try {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      getNoiseBuffer(ctx);
    }
    if (ctx.state === 'suspended') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    return ctx;
  } catch {
    ctx = null;
    return null;
  }
}

// Osilator dengan envelope gain sederhana (attack cepat, decay ke nol).
function tone(freq, at, duration, options = {}) {
  const { type = 'sine', volume = 0.2, endFreq = freq } = options;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), at + duration);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(at);
  osc.stop(at + duration + 0.02);
}

// Ledakan noise pendek, opsional lewat lowpass (untuk suara membosok).
function noise(at, duration, options = {}) {
  const { volume = 0.1, cutoff = 0 } = options;
  const buffer = getNoiseBuffer(ctx);
  if (!buffer) return;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  if (cutoff > 0 && ctx.createBiquadFilter) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    source.connect(filter);
    filter.connect(gain);
  } else {
    source.connect(gain);
  }
  gain.connect(ctx.destination);
  source.start(at);
  source.stop(at + duration + 0.02);
}

// Mainkan efek. Tidak melakukan apa pun saat mute atau sebelum initAudio().
export function play(sound) {
  if (muted || !ctx) return;
  try {
    if (ctx.state === 'suspended') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
    const t = ctx.currentTime + 0.001;
    switch (sound) {
      case 'hit': // thud pendek
        tone(160, t, 0.13, { type: 'triangle', volume: 0.25, endFreq: 70 });
        noise(t, 0.06, { volume: 0.08, cutoff: 900 });
        break;
      case 'gold': // arpeggio 3 nada naik
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          tone(freq, t + i * 0.07, 0.18, { type: 'triangle', volume: 0.18 });
        });
        break;
      case 'bomb': // buzz rendah + noise
        tone(95, t, 0.3, { type: 'sawtooth', volume: 0.2, endFreq: 50 });
        noise(t, 0.24, { volume: 0.16, cutoff: 500 });
        break;
      case 'miss': // klik pendek pelan
        tone(300, t, 0.045, { type: 'triangle', volume: 0.06, endFreq: 200 });
        break;
      case 'combo': // ding
        tone(880, t, 0.2, { type: 'sine', volume: 0.14 });
        tone(1320, t + 0.02, 0.18, { type: 'sine', volume: 0.08 });
        break;
      case 'end': // 3 nada turun
        [659.25, 523.25, 392].forEach((freq, i) => {
          tone(freq, t + i * 0.14, 0.3, { type: 'sine', volume: 0.16 });
        });
        break;
      default:
        break;
    }
  } catch {
    // Audio tidak boleh mengganggu permainan.
  }
}

export function setMuted(value) {
  muted = Boolean(value);
}

export function isMuted() {
  return muted;
}
