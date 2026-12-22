// Music for the greeting card on the boarding pass
// Each scene has its own songs (royalty free, Pixabay Music); the order is the order of the buttons

interface Track {
  src: string;
  volume: number; // songs are recorded at different levels, this evens them out
}

const PLAYLISTS: Record<string, Track[]> = {
  // Beach: 0 = quiet sunset, 1 = beach party with fireworks
  beach: [
    { src: '/sounds/beach-1.mp3', volume: 0.6 }, // Oldies-Style
    { src: '/sounds/beach-2.mp3', volume: 0.5 }, // Anja-Style
  ],
  // Winter: 0 = quiet winter night, 1 = New Year with fireworks, 2 = disco
  winter: [
    { src: '/sounds/christmas-1.mp3', volume: 0.8 }, // Oldies-Style
    { src: '/sounds/christmas-2.mp3', volume: 0.7 }, // Anja-Style
    { src: '/sounds/christmas-3.mp3', volume: 0.35 }, // Groovy-Style
  ],
};

const FADE_MS = 600;

let playlist: Track[] = PLAYLISTS.beach;
let music: HTMLAudioElement | null = null;
let currentTrack = -1;
let fadeTimer: number | undefined;
let changeListener: (() => void) | null = null;

function notifyChange(): void {
  changeListener?.();
}

// Choose the songs of a scene ('beach' or 'winter')
export function setPlaylist(scene: string): void {
  playlist = PLAYLISTS[scene] ?? PLAYLISTS.beach;
}

// Let the page update its buttons, also when a song ends by itself
export function onMusicChange(listener: () => void): void {
  changeListener = listener;
}

export function getCurrentTrack(): number {
  return currentTrack;
}

export function playMusicBox(track = 0): void {
  const chosen = playlist[track];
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
