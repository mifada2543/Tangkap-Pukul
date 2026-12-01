// Jembatan input (klik, sentuh, keyboard) ke aksi permainan.

const TOUCH_GUARD_MS = 500;

// Mapping numpad/angka ke indeks lubang (kiri→kanan, atas→bawah).
const KEY_TO_INDEX = {
  '7': 0, '8': 1, '9': 2,
  '4': 3, '5': 4, '6': 5,
  '1': 6, '2': 7, '3': 8,
};

const CODE_TO_INDEX = {
  Numpad7: 0, Numpad8: 1, Numpad9: 2,
  Numpad4: 3, Numpad5: 4, Numpad6: 5,
  Numpad1: 6, Numpad2: 7, Numpad3: 8,
};

// Lookup aman (tidak tertipu properti prototype seperti "toString").
function lookup(map, key) {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
}

// Ambil indeks lubang dari target event, atau -1 jika bukan lubang valid.
function holeIndex(target) {
  const hole = target && typeof target.closest === 'function'
    ? target.closest('.hole')
    : null;
  if (!hole || hole.dataset.index === undefined || hole.dataset.index === '') return -1;
  const index = Number(hole.dataset.index);
  return Number.isInteger(index) ? index : -1;
}

// Abaikan shortcut saat sedang mengetik di form.
function isTyping(target) {
  if (!target) return false;
  return target.isContentEditable === true ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}

// Pasang semua listener; kembalikan fungsi cleanup.
export function bindInput({ board, onWhack, onAction } = {}) {
  let lastTouchAt = -Infinity;

  const whack = (index) => {
    if (index >= 0 && typeof onWhack === 'function') onWhack(index);
  };

  const action = (name) => {
    if (typeof onAction === 'function') onAction(name);
  };

  function handleClick(e) {
    // Cegah klik yang dihasilkan browser setelah touchstart.
    if (Date.now() - lastTouchAt < TOUCH_GUARD_MS) return;
    whack(holeIndex(e.target));
  }

  function handleTouchStart(e) {
    e.preventDefault(); // cegah scroll/zoom dan double-fire klik + tap
    lastTouchAt = Date.now();
    whack(holeIndex(e.target));
  }

  function handleKeyDown(e) {
    if (e.repeat || isTyping(e.target)) return;

    // Cek e.key lebih dulu, lalu e.code (numpad dengan NumLock mati).
    let index = lookup(KEY_TO_INDEX, e.key);
    if (index === undefined) index = lookup(CODE_TO_INDEX, e.code);
    if (index !== undefined) {
      e.preventDefault();
      whack(index);
      return;
    }

    const key = typeof e.key === 'string' ? e.key.toLowerCase() : '';
    if (key === 'p' || key === 'escape' || e.code === 'KeyP' || e.code === 'Escape') {
      e.preventDefault();
      action('pause');
    } else if (key === 'r' || e.code === 'KeyR') {
      e.preventDefault();
      action('restart');
    } else if (key === 'm' || e.code === 'KeyM') {
      e.preventDefault();
      action('mute');
    }
  }

  if (board) {
    board.addEventListener('click', handleClick);
    board.addEventListener('touchstart', handleTouchStart, { passive: false });
  }
  document.addEventListener('keydown', handleKeyDown);

  return function cleanup() {
    if (board) {
      board.removeEventListener('click', handleClick);
      board.removeEventListener('touchstart', handleTouchStart, { passive: false });
    }
    document.removeEventListener('keydown', handleKeyDown);
  };
}
