/** The whole world, Age by Age. Coords are fractions of assets/world/world.webp. */
import type { Href } from 'expo-router';

import type { Age } from '@/state/age';

/** Width / height of the chart. */
export const WORLD_RATIO = 1536 / 1024;

/** The pieces laid over the world of the Third Age, in the painting's pixels. */
export const BELERIAND_AT = { x: 494, y: 43, w: 754, h: 670 };
export const NUMENOR_AT = { x: 389, y: 514, w: 274, h: 243 };
export const ISLES_AT = { x: 380, y: 326, w: 104, h: 287 };
export const WORLD_SIZE = { w: 1536, h: 1024 };

export interface WorldPlace {
  id: string;
  name: string;
  route: Href;
  x: number;
  y: number;
  glow: string;
  /** The place you must set out from to come here. */
  from?: string;
}

export const WORLD_PLACES: Record<Age, WorldPlace[]> = {
  first: [
    { id: 'aman', name: 'Aman', route: '/aman', x: 0.192, y: 0.47, glow: '#fff0b8' },
    { id: 'beleriand', name: 'Beleriand', route: '/first-age', x: 0.58, y: 0.325, glow: '#ffdf9a' },
  ],
  second: [
    { id: 'aman', name: 'Aman', route: '/aman', x: 0.192, y: 0.47, glow: '#fff0b8' },
    { id: 'numenor', name: 'Númenor', route: '/numenor', x: 0.348, y: 0.605, glow: '#ffe08a' },
    { id: 'rings', name: 'Middle-earth', route: '/rings', x: 0.77, y: 0.5, glow: '#ffcf70' },
  ],
  third: [
    { id: 'aman', name: 'Aman', route: '/straight-road', x: 0.192, y: 0.47, glow: '#fff0b8', from: 'havens' },
    { id: 'havens', name: 'Grey Havens', route: '/straight-road', x: 0.658, y: 0.487, glow: '#bfe0ee' },
    { id: 'shire', name: 'The Shire', route: '/shire', x: 0.801, y: 0.376, glow: '#7cc47a' },
    { id: 'rivendell', name: 'Rivendell', route: '/rivendell', x: 0.83, y: 0.478, glow: '#8fdcc9' },
    { id: 'moria', name: 'Moria', route: '/moria', x: 0.712, y: 0.531, glow: '#a9d4ff' },
    { id: 'minas-tirith', name: 'Minas Tirith', route: '/minas-tirith', x: 0.749, y: 0.73, glow: '#f0dd9a' },
    { id: 'mordor', name: 'Mordor', route: '/mordor', x: 0.895, y: 0.735, glow: '#e0603f' },
  ],
};

export const WORLD_WORDS: Record<Age, string> = {
  first: 'Beleriand still stands above the sea',
  second: 'Beleriand is drowned, and Númenor has risen',
  third: 'Choose where in Arda to wander',
};

/** What a narrow screen has in its middle in each Age. */
export const WORLD_LOOK: Record<Age, number> = { first: 0.53, second: 0.29, third: 0.775 };
