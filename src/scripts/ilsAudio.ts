// Sounds for the ILS approach game, made with the Web Audio API (no audio files needed,
// except the real CRJ900 takeoff sound that is reused for the go-around)

const SOUND_KEY = 'loumia-ils-sound';
const GO_AROUND_SRC = '/sounds/takeoff.mp3';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;

// Engine nodes, alive while the engine runs
let engineGain: GainNode | null = null;
let engineFilter: BiquadFilterNode | null = null;
let engineHum: OscillatorNode | null = null;
let engineWhine: OscillatorNode | null = null;
let engineSources: AudioScheduledSourceNode[] = [];

let beepCountdown = 0;
let speechWarmedUp = false;
let goAroundSound: HTMLAudioElement | null = null;
let goAroundFade: number | undefined;

// --- Sound on / off, remembered per browser ---
export function isSoundOn(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setSoundOn(on: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, on ? 'on' : 'off');
  } catch {
    // Ignore: the switch still works for this visit
  }
  if (master && ctx) {
    master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.05);
  }
  if (!on) {
    window.speechSynthesis?.cancel();
    goAroundSound?.pause();
  }
}

// --- Audio setup: must happen inside a click, otherwise the browser blocks it ---
export function unlockAudio(): void {
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = isSoundOn() ? 1 : 0;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
  warmUpSpeech();
}

// The first spoken sentence is slow, because the browser loads the voice first.
// Speaking a silent sentence during the click gets that delay out of the way.
function warmUpSpeech(): void {
  if (speechWarmedUp || !('speechSynthesis' in window)) return;
  const silent = new SpeechSynthesisUtterance(' ');
  silent.volume = 0;
  window.speechSynthesis.speak(silent);
  speechWarmedUp = true;
}

function ready(): { ctx: AudioContext; master: GainNode } | null {
  return ctx && master ? { ctx, master } : null;
}

function getNoiseBuffer(audio: AudioContext): AudioBuffer {
  if (!noiseBuffer) {
    noiseBuffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  return noiseBuffer;
}

// One short tone with a soft start and end (no clicks)
function tone(frequency: number, start: number, duration: number, volume: number, type: OscillatorType = 'sine'): void {
  const audio = ready();
  if (!audio) return;

  const osc = audio.ctx.createOscillator();
  osc.type = type;
  osc.frequency.value = frequency;

  const gain = audio.ctx.createGain();
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.setValueAtTime(volume, start + duration - 0.01);
  gain.gain.linearRampToValueAtTime(0, start + duration);

  osc.connect(gain).connect(audio.master);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

// --- Engine: low hum while flying the approach ---
export function startEngine(): void {
  const audio = ready();
  if (!audio) return;
  stopEngine(0);

  const { ctx: c } = audio;
  engineGain = c.createGain();
  engineGain.gain.setValueAtTime(0, c.currentTime);
  engineGain.gain.linearRampToValueAtTime(0.1, c.currentTime + 1);
  engineGain.connect(audio.master);

  // Rumble: low-passed noise
  const noise = c.createBufferSource();
  noise.buffer = getNoiseBuffer(c);
  noise.loop = true;
  engineFilter = c.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.frequency.value = 300;
  const noiseGain = c.createGain();
  noiseGain.gain.value = 0.6;
  noise.connect(engineFilter).connect(noiseGain).connect(engineGain);

  // Hum: low tone of the turning fan
  engineHum = c.createOscillator();
  engineHum.type = 'triangle';
  engineHum.frequency.value = 95;
  const humGain = c.createGain();
  humGain.gain.value = 0.15;
  engineHum.connect(humGain).connect(engineGain);

  // Whine: very soft high turbine tone
  engineWhine = c.createOscillator();
  engineWhine.type = 'sine';
  engineWhine.frequency.value = 1800;
  const whineGain = c.createGain();
  whineGain.gain.value = 0.012;
  engineWhine.connect(whineGain).connect(engineGain);

  engineSources = [noise, engineHum, engineWhine];
  engineSources.forEach((source) => source.start());
}

// throttle: -1 = less power (flying down), 0 = steady, +1 = more power (flying up)
export function setThrottle(throttle: number): void {
  const audio = ready();
  if (!audio || !engineGain || !engineFilter || !engineHum || !engineWhine) return;

  const now = audio.ctx.currentTime;
  engineFilter.frequency.setTargetAtTime(300 + 120 * throttle, now, 0.3);
  engineHum.frequency.setTargetAtTime(95 + 12 * throttle, now, 0.3);
  engineWhine.frequency.setTargetAtTime(1800 + 250 * throttle, now, 0.3);
  engineGain.gain.setTargetAtTime(0.1 + 0.03 * throttle, now, 0.3);
}

export function stopEngine(fadeSeconds = 1): void {
  const audio = ready();
  if (!audio || !engineGain) return;

  const now = audio.ctx.currentTime;
  const gain = engineGain;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(0, now + fadeSeconds);
  engineSources.forEach((source) => source.stop(now + fadeSeconds + 0.05));

  engineGain = null;
  engineFilter = null;
  engineHum = null;
  engineWhine = null;
  engineSources = [];
}

// --- Deviation warning: beeps faster the further you are off the profile, like a parking sensor ---
export function updateDeviation(deviation: number, dt: number): void {
  const audio = ready();
  if (!audio) return;

  // Close to the centre: quiet
  if (deviation < 0.5) {
    beepCountdown = 0;
    return;
  }

  // 0.5 dot: one beep per second, 2.5 dots (full scale): almost continuous
  const amount = Math.min((deviation - 0.5) / 2, 1);
  const interval = 1 - amount * 0.88;

  beepCountdown -= dt;
  if (beepCountdown <= 0) {
    tone(1000, audio.ctx.currentTime, 0.06, 0.06, 'square');
    beepCountdown = interval;
  }
}

// --- Marker beacons, with their real morse patterns ---
// Outer marker: dashes at 400 Hz. Middle marker: dot-dash at 1300 Hz.
export function playMarker(kind: 'outer' | 'middle'): void {
  const audio = ready();
  if (!audio) return;

  let time = audio.ctx.currentTime + 0.05;
  if (kind === 'outer') {
    for (let i = 0; i < 6; i++) {
      tone(400, time, 0.3, 0.07);
      time += 0.4;
    }
  } else {
    for (let i = 0; i < 3; i++) {
      tone(1300, time, 0.1, 0.05);
      time += 0.2;
      tone(1300, time, 0.3, 0.05);
      time += 0.4;
    }
  }
}

// --- Callouts, spoken by the browser in English ---
// interrupt = true: stop an older callout that is still speaking, so the voice is never behind
export function say(text: string, interrupt = false): void {
  if (!isSoundOn() || !('speechSynthesis' in window)) return;

  if (interrupt) {
    window.speechSynthesis.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 1.5;
  utterance.pitch = 0.8;
  utterance.volume = 0.9;

  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith('en'));
  if (voice) utterance.voice = voice;

  window.speechSynthesis.speak(utterance);
}

// --- Touchdown: two short tyre chirps and a soft thump ---
export function playTouchdown(): void {
  const audio = ready();
  if (!audio) return;

  const { ctx: c } = audio;
  const now = c.currentTime;

  [0, 0.12].forEach((offset, index) => {
    const chirp = c.createBufferSource();
    chirp.buffer = getNoiseBuffer(c);
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    filter.Q.value = 3;
    const gain = c.createGain();
    const start = now + offset;
    const level = index === 0 ? 0.5 : 0.35;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
    chirp.connect(filter).connect(gain).connect(audio.master);
    chirp.start(start);
    chirp.stop(start + 0.15);
  });

  // Thump of the main gear
  const thump = c.createOscillator();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(90, now);
  thump.frequency.exponentialRampToValueAtTime(40, now + 0.2);
  const thumpGain = c.createGain();
  thumpGain.gain.setValueAtTime(0.4, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  thump.connect(thumpGain).connect(audio.master);
  thump.start(now);
  thump.stop(now + 0.3);
}

// --- Go-around: full power, using the real CRJ900 recording ---
export function playGoAroundSound(): void {
  if (!isSoundOn()) return;

  window.clearInterval(goAroundFade);
  goAroundSound?.pause();
  goAroundSound = new Audio(GO_AROUND_SRC);
  goAroundSound.currentTime = 1.5; // skip the quiet start: the engines spool up at once
  goAroundSound.volume = 0.7;

  const sound = goAroundSound;
  sound.play().catch(() => {
    // The browser refused to play: no problem, the game goes on
  });

  // Fade out after a few seconds, while climbing away
  window.setTimeout(() => {
    goAroundFade = window.setInterval(() => {
      if (sound.volume <= 0.05) {
        window.clearInterval(goAroundFade);
        sound.pause();
        return;
      }
      sound.volume = Math.max(0, sound.volume - 0.05);
    }, 100);
  }, 3500);
}

// --- Stop everything, e.g. when a new approach starts ---
export function stopAllSounds(): void {
  stopEngine(0.2);
  beepCountdown = 0;
  window.speechSynthesis?.cancel();
  window.clearInterval(goAroundFade);
  goAroundSound?.pause();
}
