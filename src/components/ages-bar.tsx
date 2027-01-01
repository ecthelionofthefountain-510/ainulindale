/**
 * The whole tale of Arda at the foot of the world. First what was before the Ages,
 * which has pages of its own; then the three Ages, where pressing one changes the
 * world. A phone has room for three, and draws the older days in from the left.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type Href, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { type Age, setAge } from '@/state/age';
import { AppFonts } from '@/theme/fonts';

const BEFORE: { route: Href; name: string; land: string }[] = [
  { route: '/music', name: 'The Music', land: 'Ainulindalë' },
  { route: '/valar', name: 'The Valar', land: 'Valaquenta' },
  { route: '/lamps', name: 'The Lamps', land: 'Spring of Arda' },
  { route: '/awakening', name: 'Awakening', land: 'Cuiviénen' },
];
const AGES: { age: Age; name: string; land: string }[] = [
  { age: 'first', name: 'First Age', land: 'Beleriand' },
  { age: 'second', name: 'Second Age', land: 'Númenor' },
  { age: 'third', name: 'Third Age', land: 'Middle-earth' },
];

export function AgesBar({ now }: { now: Age }) {
  const router = useRouter();
  const row = useRef<ScrollView>(null);
  const [seen, setSeen] = useState(0);
  const [whole, setWhole] = useState(0);
  const [from, setFrom] = useState(0);
  const reach = Math.max(0, whole - seen);
  // It opens on the Ages, and stays there while it finds its size; then it is yours.
  const moved = useRef(false);
  useEffect(() => {
    if (reach === 0 || moved.current) return;
    row.current?.scrollTo({ x: reach, animated: false });
    setFrom(reach);
  }, [reach]);
  // When the Age has changed, by the bar or by a journey, let it be seen. A page that
  // is out of sight can't be scrolled, so this waits until it is back.
  const shown = useRef(now);
  useFocusEffect(
    useCallback(() => {
      if (shown.current === now || reach === 0) return;
      const timer = setTimeout(() => {
        shown.current = now;
        row.current?.scrollTo({ x: reach, animated: true });
      }, 350);
      return () => clearTimeout(timer);
    }, [now, reach]),
  );
  const older = from > reach / 2;

  return (
    <View style={styles.bar}>
      <ScrollView
        ref={row}
        horizontal
        style={styles.row}
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={32}
        onScroll={(e) => setFrom(Math.round(e.nativeEvent.contentOffset.x / 20) * 20)}
        onLayout={(e) => setSeen(e.nativeEvent.layout.width)}
        onContentSizeChange={setWhole}>
        {BEFORE.map(({ route, name, land }) => (
          <Pressable
            key={name}
            onPress={() => router.navigate(route)}
            style={({ pressed }) => [styles.age, pressed && { opacity: 0.7 }]}
            accessibilityRole="link"
            accessibilityLabel={`${name}, ${land}`}>
            <Text style={[styles.name, styles.nameBefore]}>{name}</Text>
            <Text style={styles.land}>{land}</Text>
          </Pressable>
        ))}
        <View style={styles.divide} />
        <View style={styles.ages} accessibilityRole="tablist">
          {AGES.map(({ age, name, land }) => {
            const here = age === now;
            return (
              <Pressable
                key={age}
                onPress={() => setAge(age)}
                style={({ pressed }) => [styles.age, here && styles.here, pressed && { opacity: 0.7 }]}
                accessibilityRole="tab"
                accessibilityState={{ selected: here }}
                aria-selected={here}
                accessibilityLabel={`${name}, the age of ${land}`}>
                <Text style={[styles.name, here && styles.nameHere]}>{name}</Text>
                <Text style={[styles.land, here && styles.landHere]}>{land}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      {reach > 0 ? (
        <Pressable
          onPress={() => {
            moved.current = true;
            row.current?.scrollTo({ x: older ? 0 : reach, animated: true });
          }}
          style={styles.more}
          accessibilityRole="button"
          accessibilityLabel={older ? 'Before the Ages' : 'The three Ages'}>
          <MaterialCommunityIcons name={older ? 'chevron-double-left' : 'chevron-double-right'} size={20} color="#e6c27a" />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row-reverse',
    maxWidth: '97%',
    padding: 4,
    borderRadius: 28,
    backgroundColor: 'rgba(46,28,15,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e6c27a',
  },
  row: { flexGrow: 0, flexShrink: 1, borderRadius: 24 },
  ages: { flexDirection: 'row' },
  // Narrow enough for a fourth to show its edge on a phone.
  age: { width: 96, minHeight: 46, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  here: { backgroundColor: '#e6c27a' },
  name: { fontFamily: AppFonts.displayMedium, fontSize: 17, lineHeight: 20, color: '#f4e6c4' },
  nameBefore: { color: '#dbe4fb' },
  nameHere: { color: '#2e1c0f' },
  land: { fontFamily: AppFonts.bodyItalic, fontSize: 13, lineHeight: 15, color: '#cbb38a' },
  landHere: { color: '#5a4022' },
  divide: { width: 1, marginVertical: 9, marginHorizontal: 5, backgroundColor: 'rgba(230,194,122,0.4)' },
  more: { width: 34, minHeight: 46, alignItems: 'center', justifyContent: 'center' },
});
