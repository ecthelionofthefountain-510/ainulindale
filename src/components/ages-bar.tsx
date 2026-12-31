/**
 * The three Ages, each with a map of its own, side by side at the foot of every
 * map. The Third Age is home: going back from the others always ends there.
 */
import { Href, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppFonts } from '@/theme/fonts';

export type Age = 'first' | 'second' | 'third';

const AGES: { age: Age; name: string; land: string; route: Href }[] = [
  { age: 'first', name: 'First Age', land: 'Beleriand', route: '/first-age' },
  { age: 'second', name: 'Second Age', land: 'Númenor', route: '/numenor' },
  { age: 'third', name: 'Third Age', land: 'Middle-earth', route: '/' },
];

/** `land` is where you are, when that isn't the Age's usual map. */
export function AgesBar({ now, land: elsewhere }: { now: Age; land?: string }) {
  const router = useRouter();
  const travel = (age: Age, route: Href) => {
    if (age === 'third') router.dismissTo(route);
    else if (now === 'third') router.navigate(route);
    else router.replace(route);
  };

  return (
    <View style={styles.bar}>
      {AGES.map(({ age, name, land: usual, route }) => {
        const here = age === now;
        const land = (here && elsewhere) || usual;
        return (
          <Pressable
            key={age}
            disabled={here}
            onPress={() => travel(age, route)}
            style={({ pressed }) => [styles.age, here && styles.here, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityState={{ selected: here, disabled: here }}
            accessibilityLabel={here ? `${name}, ${land}. You are here` : `Go to the ${name}, ${land}`}>
            <Text style={[styles.name, here && styles.nameHere]}>{name}</Text>
            <Text style={[styles.land, here && styles.landHere]}>{land}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 28,
    backgroundColor: 'rgba(46,28,15,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  age: { width: 102, minHeight: 46, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  here: { backgroundColor: '#e6c27a' },
  name: { fontFamily: AppFonts.displayMedium, fontSize: 17, lineHeight: 20, color: '#f4e6c4' },
  nameHere: { color: '#2e1c0f' },
  land: { fontFamily: AppFonts.bodyItalic, fontSize: 13, lineHeight: 15, color: '#cbb38a' },
  landHere: { color: '#5a4022' },
});
