// Christmas music for the personal greeting on the boarding pass
// Visitors can choose between two royalty free songs (Pixabay Music)

interface Track {
  src: string;
  volume: number; // the second song was recorded quieter
}

const TRACKS: Track[] = [
  { src: '/sounds/christmas-1.mp3', volume: 0.8 },
  { src: '/sounds/christmas-2.mp3', volume: 0.5 },
];

const FADE_MS = 600;

let music: HTMLAudioElement | null = null;
let currentTrack = -1;
let fadeTimer: number | undefined;
let changeListener: (() => void) | null = null;

function notifyChange(): void {
  changeListener?.();
}

// Let the page update its buttons, also when a song ends by itself
export function onMusicChange(listener: () => void): void {
  changeListener = listener;
}

export function getCurrentTrack(): number {
  return currentTrack;
}

export function playMusicBox(track = 0): void {
  const chosen = TRACKS[track];
  if (!chosen) return;

  // Stop the previous song right away when switching
  window.clearInterval(fadeTimer);
  music?.pause();

  music = new Audio(chosen.src);
  music.volume = chosen.volume;
  currentTrack = track;

  const audio = music;
  audio.addEventListener('ended', () => {
    if (music === audio) {
      currentTrack = -1;
      notifyChange();
    }
  });

  audio.play().catch(() => {
    // The browser refused to play: the greeting just shows without music
    currentTrack = -1;
    notifyChange();
  });
  notifyChange();
}

// Fade out softly instead of stopping abruptly
export function stopMusicBox(): void {
  const audio = music;
  currentTrack = -1;
  notifyChange();
  if (!audio || audio.paused) return;

  window.clearInterval(fadeTimer);
  const step = audio.volume / (FADE_MS / 50);
  fadeTimer = window.setInterval(() => {
    if (audio.volume - step <= 0) {
      window.clearInterval(fadeTimer);
      audio.pause();
      return;
    }
    audio.volume -= step;
  }, 50);
}
