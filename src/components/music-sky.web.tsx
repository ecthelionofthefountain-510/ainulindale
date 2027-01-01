/**
 * The Music of the Ainur, drawn. Everything follows from one clock, the seconds of
 * the tale: the light that is Ilúvatar, the Ainur come out of it, the three themes
 * and the discord running through each other, the last chord, the vision of Arda,
 * and the word that makes it real. A second clock, which never stops, lets it all
 * sway a little even when the tale stands still.
 */
import { RefObject, useEffect, useRef } from 'react';

import { AINUR, BEGINS, CHORD, DESCENT, DISCORD, EA, ERU, SECOND, THEME, THIRD, VISION } from '@/data/music';

const ARDA = require('../../assets/music/arda.webp') as { uri: string; width: number; height: number };
export const MUSIC_ART = [ARDA as unknown as number];

type Rgb = [number, number, number];
const TAU = Math.PI * 2;
/** Sharper than this costs a phone more than it shows. */
const SHARPEST = 2;

/** 0 before `a`, 1 after `b`, and softly in between. */
const ramp = (a: number, b: number, t: number) => {
  const p = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return p * p * (3 - 2 * p);
};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const blend = (a: Rgb, b: Rgb, p: number): Rgb => [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p)];
/** The same numbers every time, spread evenly over 0..1. */
const spread = (i: number, step: number) => (i * step) % 1;

const GOLD: Rgb = [255, 214, 130];
const PALE: Rgb = [196, 220, 255];
const ROSE: Rgb = [255, 196, 170];
const LEAF: Rgb = [150, 235, 190];
const SILVER: Rgb = [150, 180, 255];
const EMBER: Rgb = [255, 84, 28];

/** A soft round light of one colour, kept so that it is only made once. */
function lights() {
  const made = new Map<string, HTMLCanvasElement>();
  return ([r, g, b]: Rgb) => {
    // A few shades are enough; the eye can't tell them apart when they glow.
    const key = [r, g, b].map((c) => Math.round(c / 16) * 16).join();
    let light = made.get(key);
    if (!light) {
      light = document.createElement('canvas');
      light.width = light.height = 96;
      const ctx = light.getContext('2d')!;
      const soft = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
      soft.addColorStop(0, `rgba(${key},1)`);
      soft.addColorStop(0.12, `rgba(${key},0.62)`);
      soft.addColorStop(0.35, `rgba(${key},0.2)`);
      soft.addColorStop(0.7, `rgba(${key},0.045)`);
      soft.addColorStop(1, `rgba(${key},0)`);
      ctx.fillStyle = soft;
      ctx.fillRect(0, 0, 96, 96);
      made.set(key, light);
    }
    return light;
  };
}

/** The fourteen who will be Valar, in an arc beneath the light, and the many behind them. */
const GREAT = Array.from({ length: 14 }, (_, i) => {
  const along = (i + 0.5) / 14;
  return {
    x: 0.07 + 0.86 * along,
    y: 0.4 + 0.13 * Math.sin(along * Math.PI) + (i % 2 ? 0.035 : -0.02),
    size: 1 + 0.35 * Math.sin(along * Math.PI),
    color: [GOLD, PALE, ROSE, PALE][i % 4],
    from: i * 0.16,
  };
});
const HOST = Array.from({ length: 170 }, (_, i) => {
  const a = spread(i, 0.6180339);
  const b = spread(i, 0.7548776);
  return { x: -0.02 + 1.04 * a, y: 0.3 + 0.3 * b, size: 0.14 + 0.16 * spread(i, 0.37), color: i % 3 ? PALE : GOLD, from: 1.4 + 3.4 * spread(i, 0.271) };
});
/** Notes on their way up to the light. */
const NOTES = Array.from({ length: 110 }, (_, i) => ({ x: spread(i, 0.6180339), from: spread(i, 0.7548776), pace: 0.09 + 0.08 * spread(i, 0.31), sway: spread(i, 0.43) }));
/** The stars of Eä, in the arms of a great wheel. */
const STARS = Array.from({ length: 1100 }, (_, i) => {
  const out = Math.sqrt(spread(i, 0.6180339));
  const arm = (i % 3) / 3;
  const loose = (spread(i, 0.7548776) - 0.5) * (0.32 + 0.5 * out);
  return { out, turn: (arm + out * 0.62 + loose) * TAU, size: 0.6 + 1.5 * spread(i, 0.271) ** 3, color: i % 7 === 0 ? GOLD : i % 5 === 0 ? ROSE : PALE, beat: spread(i, 0.917) * TAU };
});

const MELKOR = { x: 0.5, y: 0.63 };
const LIGHT = { x: 0.5, y: 0.17 };
const WORLD = { x: 0.5, y: 0.4 };

function painter(ctx: CanvasRenderingContext2D, arda: HTMLImageElement) {
  const lightOf = lights();

  return (w: number, h: number, t: number, now: number) => {
    const b = BEGINS;
    /** What sizes go by, so that it looks right both on a phone and on a wide screen. */
    const u = Math.min(w, h * 0.62);
    const glow = (x: number, y: number, size: number, color: Rgb, alpha: number, tall = 1) => {
      if (alpha <= 0.004 || size <= 0) return;
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(lightOf(color), x - size / 2, y - (size * tall) / 2, size, size * tall);
    };

    // --- How much there is of everything
    const light = ramp(b[ERU] + 0.8, b[ERU] + 5, t);
    const strike = b[CHORD] + 2.4;
    const silence = ramp(strike, strike + 1.6, t);
    const sung = ramp(b[THEME], b[THEME] + 3.5, t) * (1 - silence);
    const first = sung * (1 - 0.45 * ramp(b[DISCORD], b[DISCORD] + 6, t)) * (1 - 0.5 * ramp(b[THIRD], b[THIRD] + 4, t));
    const second = ramp(b[SECOND], b[SECOND] + 3, t) * (1 - 0.6 * ramp(b[THIRD], b[THIRD] + 5, t)) * (1 - silence);
    const third = ramp(b[THIRD], b[THIRD] + 5, t) * (1 - silence);
    const discord = ramp(b[DISCORD], b[DISCORD] + 5, t) * (1 - silence);
    const taken = ramp(b[THIRD] + 4, b[THIRD] + 10, t);
    const seen = ramp(b[VISION] + 0.6, b[VISION] + 4.5, t) * (1 - ramp(b[EA] - 1.6, b[EA] + 0.2, t));
    const word = b[EA] + 1.3;
    const being = ramp(word, word + 5.5, t);
    const real = ramp(word + 3, b[DESCENT] + 2, t);
    const down = t - b[DESCENT] - 0.6;

    // --- The Void, which the Music fills with something like a sky
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#03040c';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    const sky = Math.max(0.25 * light * (1 - silence), sung, 0.9 * being, 0.35 * seen);
    glow(w * 0.3, h * 0.35, Math.max(w, h) * 1.3, [30, 62, 140], 0.5 * sky);
    glow(w * 0.78, h * 0.5, Math.max(w, h) * 1.1, [16, 96, 120], 0.34 * sky);
    glow(w * 0.5, h * 0.72, Math.max(w, h) * 0.9, [120, 26, 14], 0.5 * discord * (1 - 0.7 * taken));

    // --- Ilúvatar
    const breath = 1 + 0.04 * Math.sin(now * 0.9);
    const risen = ramp(b[CHORD], strike, t) * (1 - ramp(strike + 0.3, strike + 3, t));
    const lx = LIGHT.x * w;
    const ly = LIGHT.y * h;
    const his = light * (1 - 0.55 * silence) * (1 - 0.75 * being);
    glow(lx, ly, u * 1.5 * breath * (1 + 0.7 * risen), GOLD, 0.5 * his);
    glow(lx, ly, u * 0.62 * breath * (1 + 0.5 * risen), [255, 240, 205], 0.9 * his);
    glow(lx, ly, u * 0.2 * (1 + 0.4 * risen), [255, 255, 255], his);

    // --- The themes: bands of light that sway through one another
    const band = (y: number, color: Rgb, alpha: number, high: number, long: number, pace: number, jag: number, strings: number, seed: number) => {
      if (alpha <= 0.01) return;
      const [r, g, bl] = color.map(Math.round);
      ctx.strokeStyle = `rgb(${r},${g},${bl})`;
      const step = Math.max(5, w / 90);
      for (let s = 0; s < strings; s++) {
        const own = s / strings;
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const p = x / w;
          // Still at the edges, and fullest in the middle.
          const swell = 0.35 + 0.65 * Math.sin(Math.max(0, Math.min(1, p)) * Math.PI);
          let wave = Math.sin(p * long + now * pace + seed + own * 1.5) + 0.5 * Math.sin(p * long * 2.3 - now * pace * 0.7 + seed * 2 + own * 2.4);
          if (jag > 0) wave += jag * (((x * 0.137 + s * 0.31 + Math.floor(now * 9) * 0.377) % 1) - 0.5) * 2.6;
          const yy = y * h + wave * high * h * swell * (0.6 + 0.6 * own);
          if (x < 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        // Wide and faint, and then the string itself.
        ctx.globalAlpha = alpha * 0.07;
        ctx.lineWidth = 9;
        ctx.stroke();
        ctx.globalAlpha = alpha * (0.5 - 0.28 * own);
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };
    band(0.42, GOLD, first, 0.045, 7, 0.75, 0, 8, 0);
    band(0.47, LEAF, second, 0.06, 5.2, 1.05, 0, 8, 2);
    band(0.56, blend(EMBER, [170, 110, 255], taken), discord * (1 - 0.35 * taken), mix(0.05, 0.03, taken) * (1 + 0.5 * second), 13, 2.3, 1 - 0.9 * taken, 7, 4);
    band(0.51, SILVER, third, 0.085, 3.4, 0.5, 0, 11, 5);

    if (sung > 0.01) {
      for (const n of NOTES) {
        const p = (n.from + now * n.pace) % 1;
        const x = mix(n.x, LIGHT.x, p * p) + 0.02 * Math.sin(now + n.sway * TAU);
        const c = third > 0.4 && n.sway > 0.5 ? SILVER : second > 0.4 && n.sway > 0.25 ? LEAF : GOLD;
        glow(x * w, mix(0.56, LIGHT.y, p) * h, u * 0.022, c, sung * Math.sin(p * Math.PI) * 0.9);
      }
    }

    // --- The Ainur
    const dim = (1 - 0.72 * silence) * (1 - 0.5 * seen);
    /** How far Melkor's music reaches. */
    const reach = 0.34 * discord * (1 - 0.6 * taken);
    const ainu = (a: (typeof GREAT)[number], great: boolean, i: number) => {
      const out = ramp(b[AINUR] + a.from, b[AINUR] + a.from + 2.6, t);
      if (out <= 0) return;
      let x = mix(LIGHT.x, a.x, out) * w;
      let y = (mix(LIGHT.y, a.y, out) + 0.006 * Math.sin(now * 0.8 + a.from * 9)) * h;
      const near = Math.max(0, 1 - Math.hypot((a.x - MELKOR.x) * 0.9, a.y - MELKOR.y) / (reach + 0.001));
      const color = blend(a.color, EMBER, Math.min(0.9, near * 1.6) * discord);
      let alpha = Math.sin(Math.min(1, out * 1.3) * (Math.PI / 2)) * dim;
      if (great && down > 0) {
        // Down into the world, one after the other, each with its light behind it.
        const go = ramp(i * 0.42, i * 0.42 + 3, down);
        const tx = (WORLD.x + 0.26 * (a.x - 0.5)) * w;
        const ty = WORLD.y * h + 0.1 * u * (spread(i, 0.618) - 0.5);
        for (let k = 1; k <= 9; k++) {
          const g = Math.max(0, go - k * 0.022);
          glow(mix(x, tx, g), mix(y, ty, g * g) - Math.sin(g * Math.PI) * h * 0.17, u * 0.05 * (1 - k / 11), color, go > 0.01 && go < 1 ? 0.5 * (1 - k / 10) : 0);
        }
        x = mix(x, tx, go);
        y = mix(y, ty, go * go) - Math.sin(go * Math.PI) * h * 0.17;
        alpha = mix(alpha, 0.85, go);
        glow(x, y, u * mix(0.16, 0.05, go) * a.size, color, alpha, mix(2.1, 1, go));
        glow(x, y, u * 0.03, [255, 255, 255], alpha);
        return;
      }
      // Taller than they are wide, and taller still when they sing.
      const voice = great ? 1 + 0.16 * sung * Math.sin(now * 2.1 + i * 1.7) : 1;
      if (great) {
        glow(x, y, u * 0.2 * a.size, color, 0.62 * alpha, 2 * voice);
        glow(x, y - u * 0.035, u * 0.075 * a.size, blend(color, [255, 255, 255], 0.6), alpha, 2.5 * voice);
        glow(x, y - u * 0.085 * voice, u * 0.04, [255, 255, 255], alpha);
      } else {
        glow(x, y, u * 0.2 * a.size, color, 0.7 * alpha * (1 - ramp(0, 6, down) * 0.5), 1.5);
      }
    };
    HOST.forEach((a, i) => ainu(a, false, i));
    if (down <= 0) GREAT.forEach((a, i) => ainu(a, true, i));

    // --- Melkor: one of them at first, and then a fire of his own
    const his2 = ramp(b[AINUR] + 1, b[AINUR] + 4, t) * (1 - 0.6 * silence) * (1 - being);
    if (his2 > 0.01) {
      const fire = ramp(b[DISCORD] - 1, b[DISCORD] + 3, t);
      const out = ramp(b[AINUR] + 1, b[AINUR] + 4, t);
      const x = mix(LIGHT.x, MELKOR.x, out) * w;
      const y = mix(LIGHT.y, MELKOR.y, out) * h;
      const flare = 1 + 0.12 * fire * Math.sin(now * 7.3) * Math.sin(now * 3.1);
      const color = blend([255, 236, 210], EMBER, fire);
      glow(x, y, u * (0.3 + 0.38 * discord) * flare, color, 0.75 * his2, 1.5);
      glow(x, y - u * 0.04, u * 0.11, blend([255, 255, 255], [255, 176, 90], fire), his2, 2.4);
      // His own rings, pushing the others away.
      for (let k = 0; k < 4; k++) {
        const p = (now * 0.32 + k / 4) % 1;
        ctx.globalAlpha = 0.34 * discord * (1 - p) * (1 - 0.7 * taken);
        ctx.strokeStyle = 'rgb(255,92,36)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x, y, p * u * 0.62, p * u * 0.4, 0, 0, TAU);
        ctx.stroke();
      }
    }

    // --- The chord that ends it
    const since = t - strike;
    if (since > -0.25 && since < 4) {
      glow(lx, ly, Math.max(w, h) * 2.6, [255, 246, 224], ramp(-0.25, 0, since) * (1 - ramp(0.1, 1.5, since)));
      ctx.strokeStyle = 'rgb(255,240,206)';
      for (let k = 0; k < 3; k++) {
        const p = ramp(k * 0.18, 2.6 + k * 0.4, since);
        ctx.globalAlpha = 0.6 * (1 - p) * ramp(-0.05, 0.1, since);
        ctx.lineWidth = 3 - k;
        ctx.beginPath();
        ctx.arc(lx, ly, p * Math.max(w, h) * 1.1, 0, TAU);
        ctx.stroke();
      }
    }

    // --- Eä: the Flame Imperishable, and the stars that run out from it
    const wx = WORLD.x * w;
    const wy = WORLD.y * h;
    if (t > word - 1.6) {
      const spark = ramp(word - 1.6, word, t);
      const burst = ramp(word, word + 0.35, t) * (1 - ramp(word + 0.5, word + 3.2, t));
      if (being > 0) {
        const wide = Math.hypot(w, h) * 0.62;
        const flat = mix(1, 0.62, being);
        for (const s of STARS) {
          const r = s.out * wide * (1 - (1 - being) ** 3);
          const a = s.turn + now * 0.018 * (1.5 - s.out) - (1 - being) * 2.2;
          const size = s.size * (w > 700 ? 1.7 : 1.35);
          ctx.globalAlpha = being * (0.5 + 0.4 * Math.sin(now * 1.7 + s.beat));
          ctx.fillStyle = `rgb(${s.color.join()})`;
          ctx.fillRect(wx + Math.cos(a) * r - size / 2, wy + Math.sin(a) * r * flat - size / 2, size, size);
        }
        glow(wx, wy, wide * 1.3, [70, 110, 220], 0.4 * being, flat);
      }
      glow(wx, wy, u * (0.1 + 0.3 * spark), [255, 220, 150], spark * (1 - 0.6 * real));
      glow(wx, wy, u * 0.05 * (1 + spark), [255, 255, 255], spark * (1 - real));
      glow(wx, wy, Math.max(w, h) * 2.4, [255, 240, 210], burst);
    }

    // --- Arda: first as a vision, pale and through a bubble of air, and then in truth
    const shown = Math.max(0.72 * seen, real);
    if (shown > 0.01 && arda.complete && arda.naturalWidth > 0) {
      const size = u * 0.78 * (0.9 + 0.1 * shown) + 0.03 * u * ramp(0, 11, down);
      const tall = (size * arda.naturalHeight) / arda.naturalWidth;
      const sway = Math.sin(now * 0.5) * u * 0.008;
      const top = wy - size * 0.17 + sway;
      const round = size * 0.56;
      glow(wx, wy, size * 1.9, seen > real ? SILVER : [120, 190, 255], 0.5 * shown);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = shown;
      ctx.drawImage(arda, wx - size / 2, top, size, tall);
      ctx.globalCompositeOperation = 'lighter';
      // Vista and Ilmen: the airs around it.
      const air = ctx.createRadialGradient(wx, wy, round * 0.72, wx, wy, round);
      air.addColorStop(0, 'rgba(120,180,255,0)');
      air.addColorStop(0.9, 'rgba(140,195,255,0.2)');
      air.addColorStop(0.985, 'rgba(205,230,255,0.5)');
      air.addColorStop(1, 'rgba(205,230,255,0)');
      ctx.globalAlpha = shown;
      ctx.fillStyle = air;
      ctx.fillRect(wx - round, wy - round, round * 2, round * 2);
      glow(wx, top + size * 0.17, size * 0.5, GOLD, 0.35 * ramp(1, 9, down), 0.5);
    }
    // Last, for they come down on it from above.
    if (down > 0) GREAT.forEach((a, i) => ainu(a, true, i));
    ctx.globalAlpha = 1;
  };
}

export function MusicSky({ clock, still }: { clock: RefObject<number>; still: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d', { alpha: false });
    if (!el || !ctx) return;
    const arda = new window.Image();
    arda.src = ARDA.uri;
    const paint = painter(ctx, arda);
    let frame = 0;
    let w = 0;
    let h = 0;
    const fit = () => {
      const sharp = Math.min(SHARPEST, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * sharp);
      el.height = Math.round(h * sharp);
      ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
    };
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    fit();
    const draw = (ms: number) => {
      if (w > 0 && h > 0) paint(w, h, clock.current, still ? 2 : ms / 1000);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
    };
  }, [clock, still]);

  return <canvas ref={canvas} aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />;
}
