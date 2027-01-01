/**
 * The sound of the place you are in. Off until you ask for it, and remembered.
 * Only on the web: there it is made as it plays, with nothing to download.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePathname } from 'expo-router';
import { useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { lightAt } from '@/data/sky';
import { CUES, type Scape, scapeAt, startScape } from '@/data/soundscapes';

const SOUND_KEY = 'arda.sound.v1';
export const HAS_SOUND = Platform.OS === 'web';

/** Seconds to fade from one place to the next. */
const FADE = 1.6;
/** How far ahead the small sounds are laid out, in seconds, and how often, in ms. */
const AHEAD = 1.2;
const BEAT = 400;

let on = false;
let touched = false;
let here: Scape = 'sea';
const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;
let playing: { scape: Scape; end: () => void } | null = null;
let rest: ReturnType<typeof setTimeout> | undefined;

function begin(audio: AudioContext, scape: Scape) {
  const out = audio.createGain();
  out.gain.setValueAtTime(0, audio.currentTime);
  out.gain.linearRampToValueAtTime(1, audio.currentTime + FADE);
  out.connect(audio.destination);
  const sound = startScape(audio, out, scape, lightAt(new Date()) === 'night' ? 'night' : 'day');
  const lay = () => audio.state === 'running' && sound.until(audio.currentTime + AHEAD);
  lay();
  const beat = setInterval(lay, BEAT);
  return {
    scape,
    end() {
      clearInterval(beat);
      out.gain.cancelScheduledValues(audio.currentTime);
      out.gain.setTargetAtTime(0, audio.currentTime, FADE / 4);
      setTimeout(() => {
        sound.stop();
        out.disconnect();
      }, FADE * 1500);
    },
  };
}

/** Brings what is heard into line with where you are and whether you want to hear it. */
function tune() {
  if (!on) {
    playing?.end();
    playing = null;
    clearTimeout(rest);
    // Let it fade, then give the phone its rest.
    rest = setTimeout(() => ctx?.suspend(), FADE * 1500);
    return;
  }
  // A browser only lets a page sound once it has been touched.
  if (!touched || document.hidden) return;
  clearTimeout(rest);
  ctx ??= new AudioContext();
  if (ctx.state !== 'running') ctx.resume();
  if (playing?.scape === here) return;
  playing?.end();
  playing = begin(ctx, here);
}

/** Something you did, if the sound is on. */
export function playCue(cue: keyof typeof CUES) {
  if (on && ctx?.state === 'running') CUES[cue](ctx, ctx.destination, ctx.currentTime + 0.03);
}

export function setSound(next: boolean) {
  on = next;
  touched = true;
  AsyncStorage.setItem(SOUND_KEY, next ? 'on' : 'off').catch(() => {});
  listeners.forEach((tell) => tell());
  tune();
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => {
    listeners.delete(tell);
  };
};

export function useSound(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => on,
    () => false,
  );
}

/** Sits at the root, and listens for where you go. */
export function Ambience() {
  const path = usePathname();
  useEffect(() => {
    if (!HAS_SOUND) return;
    here = scapeAt(path);
    tune();
  }, [path]);

  useEffect(() => {
    if (!HAS_SOUND) return;
    AsyncStorage.getItem(SOUND_KEY)
      .then((saved) => {
        // Unless you were quicker than the storage.
        if (saved !== 'on' || touched) return;
        on = true;
        listeners.forEach((tell) => tell());
      })
      .catch(() => {});

    const touch = () => {
      if (!on || (touched && ctx?.state === 'running')) return;
      touched = true;
      tune();
    };
    const look = () => {
      if (document.hidden) ctx?.suspend();
      else tune();
    };
    window.addEventListener('click', touch, true);
    window.addEventListener('keydown', touch, true);
    document.addEventListener('visibilitychange', look);
    return () => {
      window.removeEventListener('click', touch, true);
      window.removeEventListener('keydown', touch, true);
      document.removeEventListener('visibilitychange', look);
    };
  }, []);
  return null;
}
