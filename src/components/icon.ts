/** The app's icons: a font with only those in use. For a new one, run scripts/make-fonts.py. */
import createIconSet from '@expo/vector-icons/createIconSet';

import icons from '../../assets/fonts/icons.json';

export const Icon = createIconSet(icons, 'arda-icons', require('../../assets/fonts/icons.ttf'));
export type IconName = keyof typeof icons;
