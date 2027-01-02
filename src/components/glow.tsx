/**
 * A soft round light in any colour, filling the box it is given. There can be a
 * hundred of them on a map at once: a browser paints them as plain gradients, for a
 * tinted picture would cost it a filter for each and every one.
 */
import { Image } from 'expo-image';
import { Platform, StyleProp, View, ViewStyle } from 'react-native';

const GLOW = require('../../assets/glow.png') as number;

/** How the light in glow.png fades on its way out, from the heart to the edge. */
const FADE = [255, 248, 227, 201, 164, 125, 89, 54, 27, 6, 0];
const hex = (n: number) => n.toString(16).padStart(2, '0');

const painted = new Map<string, ViewStyle>();
function gradient(color: string): ViewStyle {
  let style = painted.get(color);
  if (!style) {
    const stops = FADE.map((a, i) => `${color}${hex(a)} ${i * 10}%`).join(', ');
    style = { backgroundImage: `radial-gradient(closest-side, ${stops})` } as unknown as ViewStyle;
    painted.set(color, style);
  }
  return style;
}

/** `color` is written #rrggbb. */
export function Glow({ color, style }: { color: string; style?: StyleProp<ViewStyle> }) {
  if (Platform.OS === 'web') return <View style={[style, gradient(color)]} />;
  return (
    <View style={style}>
      <Image source={GLOW} style={{ width: '100%', height: '100%' }} contentFit="fill" tintColor={color} />
    </View>
  );
}
