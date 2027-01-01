/** Your runes on the stone, as a picture to keep or send. Uses the browser's own means. */
import { Platform } from 'react-native';

import { asPicture, carve } from '@/data/runes';

export const CAN_PICTURE = Platform.OS === 'web';
const SIZE = { w: 1200, h: 552 };

const load = (address: string) =>
  new Promise<HTMLImageElement>((done, fail) => {
    const image = new window.Image();
    image.onload = () => done(image);
    image.onerror = fail;
    image.src = address;
  });

/** Sends the picture to another app where that can be done, and saves it where not. */
export async function keepRunes(text: string, slab: string) {
  const [stone, runes] = await Promise.all([load(slab), load(asPicture(carve(text, (SIZE.w - 160) / (SIZE.h - 150))))]);
  const canvas = document.createElement('canvas');
  canvas.width = SIZE.w;
  canvas.height = SIZE.h;
  const brush = canvas.getContext('2d')!;
  brush.drawImage(stone, 0, 0, SIZE.w, SIZE.h);
  brush.drawImage(runes, 80, 75, SIZE.w - 160, SIZE.h - 150);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('no picture');
  const file = new File([blob], 'runes.png', { type: 'image/png' });

  if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      // Thought better of it; that is an answer too.
      if (e instanceof DOMException && e.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
