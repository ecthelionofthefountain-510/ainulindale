/**
 * What each place sounds like. Nothing is recorded: wind, water and fire are all
 * noise through filters, and the small sounds on top are struck as they are needed.
 */
export type Scape = 'sea' | 'wind' | 'hearth' | 'rivendell' | 'mordor' | 'gondor' | 'aman' | 'elder' | 'moria' | 'void';

export interface Layer {
  /** What is let through of the noise. */
  type: BiquadFilterType;
  freq: number;
  q?: number;
  gain: number;
  /** How the loudness rises and falls: seconds for one swell, and how much of it (0–1). */
  swell?: [seconds: number, depth: number];
  /** How the pitch wanders: seconds, and by how many Hz. */
  wander?: [seconds: number, hz: number];
}

export interface Call {
  /** Seconds between one and the next, at least and at most. */
  every: [number, number];
  strike: (ctx: BaseAudioContext, out: AudioNode, at: number) => void;
}

export interface Soundscape {
  /** How loud it all is; set so that the places are about as loud as each other on a phone. */
  level: number;
  layers: Layer[];
  calls: Call[];
}

const between = (a: number, b: number) => a + Math.random() * (b - a);
const oneOf = <T,>(all: readonly T[]) => all[Math.floor(Math.random() * all.length)];

const noises = new WeakMap<BaseAudioContext, AudioBuffer>();

/** Seven seconds of noise, different in each ear. It has no seam, so it can go round. */
function noiseOf(ctx: BaseAudioContext): AudioBuffer {
  const kept = noises.get(ctx);
  if (kept) return kept;
  const buffer = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 7), ctx.sampleRate);
  for (let ear = 0; ear < 2; ear++) {
    const data = buffer.getChannelData(ear);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  noises.set(ctx, buffer);
  return buffer;
}

function placed(ctx: BaseAudioContext, out: AudioNode, spread: number): AudioNode {
  const pan = ctx.createStereoPanner();
  pan.pan.value = between(-spread, spread);
  pan.connect(out);
  return pan;
}

/** A short breath of noise: a spark, a drop. */
function burst(ctx: BaseAudioContext, out: AudioNode, at: number, freq: number, q: number, loud: number, length: number) {
  const source = ctx.createBufferSource();
  source.buffer = noiseOf(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(loud, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(placed(ctx, out, 0.5));
  source.start(at, between(0, 6));
  source.stop(at + length);
}

/** A tone that comes and dies away; it may slide to another pitch on the way. */
function tone(
  ctx: BaseAudioContext,
  out: AudioNode,
  at: number,
  { freq, to = freq, loud, rise, length, type = 'sine' }: { freq: number; to?: number; loud: number; rise: number; length: number; type?: OscillatorType },
) {
  const source = ctx.createOscillator();
  source.type = type;
  source.frequency.setValueAtTime(freq, at);
  if (to !== freq) source.frequency.exponentialRampToValueAtTime(to, at + length);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(loud, at + rise);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(gain).connect(out);
  source.start(at);
  source.stop(at + length);
}

/** Many voices holding a chord: each note sung by three who are not quite in tune. */
function choir(ctx: BaseAudioContext, out: AudioNode, at: number, notes: readonly number[], loud: number, length: number, rise = length * 0.35) {
  const hall = ctx.createBiquadFilter();
  hall.type = 'lowpass';
  hall.frequency.value = 1500;
  hall.connect(out);
  for (const freq of notes) {
    for (const off of [-0.004, 0, 0.005]) {
      const ear = placed(ctx, hall, 0.7);
      tone(ctx, ear, at + between(0, 0.12), { freq: freq * (1 + off), loud: loud * 0.75, rise, length, type: 'triangle' });
    }
  }
}

const sparks = (loud: number): Call => ({
  every: [0.04, 0.55],
  strike: (ctx, out, at) => burst(ctx, out, at, between(1400, 5200), 1.2, loud * between(0.15, 1) ** 2, between(0.008, 0.04)),
});

/** A harp string, far off: the note, and its octave a little quieter. */
const harp = (notes: readonly number[], every: [number, number], loud: number): Call => ({
  every,
  strike: (ctx, out, at) => {
    const ear = placed(ctx, out, 0.6);
    const first = Math.floor(Math.random() * notes.length);
    const count = oneOf([1, 2, 3]);
    for (let i = 0; i < count; i++) {
      const freq = notes[(first + i * 2) % notes.length];
      const when = at + i * 0.42;
      tone(ctx, ear, when, { freq, loud, rise: 0.02, length: 4.5 });
      tone(ctx, ear, when, { freq: freq * 2, loud: loud * 0.3, rise: 0.015, length: 2.4 });
    }
  },
});

const birds: Call = {
  every: [2.5, 9],
  strike: (ctx, out, at) => {
    const ear = placed(ctx, out, 0.9);
    const pitch = between(2600, 3900);
    const count = oneOf([2, 3, 4, 5]);
    for (let i = 0; i < count; i++) {
      tone(ctx, ear, at + i * 0.17, { freq: pitch * between(0.94, 1.06), to: pitch * between(1.1, 1.3), loud: 0.014, rise: 0.02, length: 0.12 });
    }
  },
};

const crickets: Call = {
  every: [0.7, 1.5],
  strike: (ctx, out, at) => {
    const ear = placed(ctx, out, 0.9);
    const pitch = between(4100, 4500);
    for (let i = 0; i < 3; i++) tone(ctx, ear, at + i * 0.055, { freq: pitch, loud: 0.007, rise: 0.012, length: 0.045 });
  },
};

/** Something heavy, a long way down. */
const drum: Call = {
  every: [7, 17],
  strike: (ctx, out, at) => {
    tone(ctx, out, at, { freq: 88, to: 42, loud: 0.3, rise: 0.02, length: 1.8 });
    // A small speaker can't go that deep; this is what it plays of the blow.
    burst(ctx, out, at, 420, 0.8, 0.3, 0.5);
    burst(ctx, out, at + 0.62, 380, 0.8, 0.18, 0.45);
    tone(ctx, out, at + 0.62, { freq: 80, to: 40, loud: 0.18, rise: 0.02, length: 1.6 });
  },
};

const drops: Call = {
  every: [0.08, 0.4],
  strike: (ctx, out, at) => {
    const freq = between(900, 2300);
    tone(ctx, placed(ctx, out, 0.5), at, { freq, to: freq * 1.35, loud: 0.01 * between(0.3, 1), rise: 0.005, length: 0.06 });
  },
};

/** One drop in a great hall, and the hall answering. */
const drip: Call = {
  every: [1.8, 6.5],
  strike: (ctx, out, at) => {
    const ear = placed(ctx, out, 0.8);
    const freq = between(700, 1500);
    [1, 0.4, 0.18, 0.08].forEach((loud, i) => tone(ctx, ear, at + i * 0.31, { freq, to: freq * 1.3, loud: 0.05 * loud, rise: 0.005, length: 0.11 }));
  },
};

/** Single sounds, for things that you do. */
export const CUES = {
  /** Two doors of stone, moving for the first time in an age. */
  doors: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    for (let i = 0; i < 16; i++) burst(ctx, out, at + i * 0.13, between(170, 420), 0.9, 0.5 * (1 - i / 20), 0.3);
    tone(ctx, out, at + 2, { freq: 95, to: 45, loud: 0.3, rise: 0.02, length: 1.4 });
  },
  /** A stone reaching water, a long way down. */
  plunk: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    [1, 0.45, 0.2, 0.1].forEach((loud, i) => tone(ctx, out, at + i * 0.36, { freq: 310, to: 520, loud: 0.3 * loud, rise: 0.008, length: 0.16 }));
    burst(ctx, out, at, 900, 0.8, 0.12, 0.3);
  },
  /** Tom-tap, tap-tom. */
  knock: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    [0, 0.55, 1.5, 2.05].forEach((when, i) => {
      const low = i === 0 || i === 3;
      tone(ctx, out, at + when, { freq: low ? 190 : 290, to: low ? 120 : 220, loud: 0.28, rise: 0.006, length: 0.4 });
      burst(ctx, out, at + when, low ? 500 : 900, 1, 0.2, 0.12);
    });
  },
  // The Music of the Ainur, a verse at a time; each has died away before the next.
  firstTheme: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at, [146.8, 220], 0.09, 5);
    choir(ctx, out, at + 2.2, [146.8, 220, 293.7, 370], 0.08, 5);
    choir(ctx, out, at + 4.6, [196, 293.7, 392, 493.9], 0.08, 5.2);
  },
  discord: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at, [146.8, 220, 293.7], 0.07, 5);
    // One loud voice, the same few notes again and again, beside all the others.
    for (let i = 0; i < 9; i++) tone(ctx, out, at + 1.6 + i * 0.8, { freq: i % 3 === 2 ? 138.6 : 155.6, loud: 0.035 + 0.005 * i, rise: 0.05, length: 0.75, type: 'sawtooth' });
  },
  secondTheme: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at, [174.6, 261.6, 349.2], 0.08, 5);
    choir(ctx, out, at + 3, [196, 293.7, 440, 523.3], 0.08, 6);
    for (let i = 0; i < 9; i++) tone(ctx, out, at + 2 + i * 0.8, { freq: i % 2 ? 185 : 155.6, loud: 0.05, rise: 0.04, length: 0.75, type: 'sawtooth' });
  },
  thirdTheme: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at, [110, 220, 261.6], 0.085, 5.5);
    choir(ctx, out, at + 3.2, [87.3, 174.6, 261.6, 349.2], 0.085, 5.5);
    choir(ctx, out, at + 6.2, [110, 164.8, 261.6, 440], 0.09, 5);
  },
  /** Deeper than anything and higher than anything; then nothing. */
  chord: (ctx: BaseAudioContext, out: AudioNode, at: number) =>
    choir(ctx, out, at + 2.3, [36.7, 73.4, 146.8, 220, 293.7, 440, 587.3, 880, 1174.7], 0.13, 3.4, 0.05),
  vision: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at + 0.6, [196, 293.7, 493.9], 0.05, 7);
    [587.3, 740, 880, 1174.7, 987.8].forEach((freq, i) => tone(ctx, placed(ctx, out, 0.6), at + 2 + i * 1.1, { freq, loud: 0.035, rise: 0.02, length: 4 }));
  },
  ea: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    tone(ctx, out, at, { freq: 55, to: 73.4, loud: 0.3, rise: 1.25, length: 4.5 });
    choir(ctx, out, at + 1.25, [73.4, 146.8, 220, 293.7, 370, 587.3], 0.11, 6, 0.12);
    burst(ctx, out, at + 1.3, 500, 0.4, 0.35, 2.4);
  },
  descent: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    choir(ctx, out, at, [146.8, 220, 370], 0.07, 9);
    for (let i = 0; i < 14; i++) tone(ctx, placed(ctx, out, 0.7), at + 0.8 + i * 0.42, { freq: [1174.7, 987.8, 880, 740, 587.3][i % 5], to: [587.3, 493.9, 440, 370, 293.7][i % 5], loud: 0.022, rise: 0.05, length: 2.6 });
  },
  /** Doom, doom. */
  drums: (ctx: BaseAudioContext, out: AudioNode, at: number) => {
    drum.strike(ctx, out, at);
    drum.strike(ctx, out, at + 1.9);
  },
};

// Waves of two lengths, so that they never fall in step.
const WAVES: Layer[] = [
  { type: 'lowpass', freq: 420, gain: 0.16, swell: [9.5, 0.6] },
  { type: 'bandpass', freq: 1500, q: 0.5, gain: 0.045, swell: [7.1, 0.85], wander: [11, 500] },
];

export const SOUNDSCAPES: Record<Scape, Soundscape> = {
  sea: { level: 1.6, layers: WAVES, calls: [] },
  wind: {
    level: 2.4,
    layers: [
      { type: 'bandpass', freq: 420, q: 1.1, gain: 0.13, swell: [13, 0.6], wander: [17, 170] },
      { type: 'lowpass', freq: 180, gain: 0.12, swell: [8, 0.3] },
    ],
    calls: [],
  },
  hearth: {
    level: 1.7,
    layers: [
      { type: 'lowpass', freq: 240, gain: 0.13, swell: [3.7, 0.25] },
      { type: 'bandpass', freq: 520, q: 0.7, gain: 0.05, swell: [2.9, 0.4], wander: [5.3, 120] },
    ],
    calls: [sparks(0.5)],
  },
  rivendell: {
    level: 2,
    layers: [
      { type: 'bandpass', freq: 900, q: 0.4, gain: 0.07, swell: [15, 0.2] },
      { type: 'lowpass', freq: 300, gain: 0.09, swell: [11, 0.2] },
    ],
    calls: [harp([293.7, 329.6, 392, 440, 493.9, 587.3], [6, 14], 0.045)],
  },
  mordor: {
    level: 1.5,
    layers: [
      { type: 'lowpass', freq: 130, gain: 0.34, swell: [10, 0.4] },
      { type: 'bandpass', freq: 430, q: 1.6, gain: 0.13, swell: [6.3, 0.6], wander: [14, 130] },
    ],
    calls: [sparks(0.32), drum],
  },
  gondor: {
    level: 2.6,
    layers: [
      { type: 'bandpass', freq: 620, q: 1.4, gain: 0.1, swell: [11, 0.7], wander: [13, 260] },
      { type: 'bandpass', freq: 2400, q: 0.5, gain: 0.016, swell: [5, 0.2] },
    ],
    calls: [drops],
  },
  aman: {
    level: 1.6,
    layers: WAVES,
    calls: [harp([261.6, 329.6, 392, 493.9, 523.3, 659.3], [5, 12], 0.05)],
  },
  moria: {
    level: 2.2,
    layers: [
      { type: 'bandpass', freq: 360, q: 2.4, gain: 0.13, swell: [16, 0.6], wander: [21, 130] },
      { type: 'lowpass', freq: 140, gain: 0.16, swell: [12, 0.4] },
    ],
    calls: [drip],
  },
  // Hardly anything: there is nothing yet to make a sound.
  void: {
    level: 1.4,
    layers: [{ type: 'lowpass', freq: 90, gain: 0.3, swell: [14, 0.5] }],
    calls: [],
  },
  elder: {
    level: 2.7,
    layers: [
      { type: 'bandpass', freq: 300, q: 1.6, gain: 0.15, swell: [14, 0.6], wander: [19, 120] },
      { type: 'lowpass', freq: 120, gain: 0.2, swell: [9, 0.4] },
    ],
    calls: [harp([220, 246.9, 261.6, 329.6, 349.2], [11, 24], 0.035)],
  },
};

/** Which sound belongs to a page. Bag End has birds outside by day and crickets by night. */
export function scapeAt(path: string): Scape {
  if (path.startsWith('/shire')) return 'hearth';
  if (path.startsWith('/rivendell')) return 'rivendell';
  if (path.startsWith('/mordor')) return 'mordor';
  if (path.startsWith('/minas-tirith')) return 'gondor';
  if (path.startsWith('/moria')) return 'moria';
  if (path.startsWith('/aman')) return 'aman';
  if (path.startsWith('/music')) return 'void';
  if (path.startsWith('/tale') || path.startsWith('/valar') || path.startsWith('/lamps') || path.startsWith('/awakening')) return 'elder';
  if (path.startsWith('/first-age') || path.startsWith('/rings') || path.startsWith('/fading-years') || path.startsWith('/middle-earth')) return 'wind';
  return 'sea';
}

/** Starts a place's sound into `into`. Strike its small sounds by calling `until` as time goes on. */
export function startScape(ctx: BaseAudioContext, into: AudioNode, scape: Scape, outside?: 'day' | 'night') {
  const { layers, calls, level } = SOUNDSCAPES[scape];
  const out = ctx.createGain();
  out.gain.value = level;
  out.connect(into);
  const running: AudioScheduledSourceNode[] = [];

  const sway = (seconds: number, depth: number, target: AudioParam) => {
    const slow = ctx.createOscillator();
    slow.frequency.value = 1 / seconds;
    const amount = ctx.createGain();
    amount.gain.value = depth;
    slow.connect(amount).connect(target);
    slow.start();
    running.push(slow);
  };

  for (const layer of layers) {
    const source = ctx.createBufferSource();
    source.buffer = noiseOf(ctx);
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = layer.type;
    filter.frequency.value = layer.freq;
    filter.Q.value = layer.q ?? 0.7;
    const gain = ctx.createGain();
    gain.gain.value = layer.gain;
    source.connect(filter).connect(gain).connect(out);
    if (layer.swell) sway(layer.swell[0], layer.gain * layer.swell[1], gain.gain);
    if (layer.wander) sway(layer.wander[0], layer.wander[1], filter.frequency);
    // Not all from the same place in the noise, or they would move as one.
    source.start(0, between(0, 6));
    running.push(source);
  }

  const all = scape === 'hearth' && outside ? [...calls, outside === 'day' ? birds : crickets] : calls;
  const next = all.map((c) => ctx.currentTime + between(0.2, c.every[1]));
  return {
    until(time: number) {
      all.forEach((call, i) => {
        // After a pause there is nothing to catch up on.
        if (next[i] < ctx.currentTime) next[i] = ctx.currentTime + 0.05;
        while (next[i] < time) {
          call.strike(ctx, out, next[i]);
          next[i] += between(...call.every);
        }
      });
    },
    stop: () => running.forEach((s) => s.stop()),
  };
}
