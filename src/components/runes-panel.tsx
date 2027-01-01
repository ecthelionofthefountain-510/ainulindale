/** The carving stone: write something, and see it in the runes of Thrór's map. */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { ALPHABET, asPicture, carve, hasRunes, signPicture } from '@/data/runes';
import { changeMoria, MOST_LETTERS, useMoria } from '@/state/moria';
import { CAN_PICTURE, keepRunes } from '@/state/rune-picture';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('moria');
const SHEET = regionSheetStyle(t, '#0c121b');
const SLAB = require('../../assets/moria/slab.webp');
const SLAB_RATIO = 1000 / 460;
/** The part of the slab that is carved. */
const FACE = { w: 0.86, h: 0.72 };

export function RunesPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { carving } = useMoria();
  const [failed, setFailed] = useState(false);
  const some = hasRunes(carving);

  const keep = () => {
    setFailed(false);
    keepRunes(carving, (SLAB as unknown as { uri: string }).uri).catch(() => setFailed(true));
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Leave the stone"
      heightRatio={0.84}
      style={SHEET}
      header={<SheetHeader theme={t} title="The carving stone" tagline="in the runes of Thrór’s map" onClose={onClose} spacing={12} />}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.slab}>
          <Image source={SLAB} style={StyleSheet.absoluteFill} contentFit="cover" />
          {some ? (
            <Image
              source={asPicture(carve(carving, (SLAB_RATIO * FACE.w) / FACE.h))}
              style={styles.runes}
              contentFit="contain"
              accessibilityLabel={`${carving}, in runes`}
            />
          ) : (
            <Text style={styles.blank}>The stone is smooth, and waits for a name.</Text>
          )}
        </View>
        <TextInput
          value={carving}
          onChangeText={(text) => changeMoria({ carving: text.replace(/\s+/g, ' ').trimStart().slice(0, MOST_LETTERS) })}
          placeholder="Your name"
          placeholderTextColor={t.textMuted}
          autoCorrect={false}
          autoComplete="off"
          maxLength={MOST_LETTERS}
          returnKeyType="done"
          accessibilityLabel="What to carve"
          style={styles.field}
        />
        {CAN_PICTURE && some ? (
          <Pressable onPress={keep} style={({ pressed }) => [styles.keep, pressed && { opacity: 0.7 }]} accessibilityRole="button">
            <MaterialCommunityIcons name="image-outline" size={18} color={t.accent} />
            <Text style={styles.keepText}>Keep as a picture</Text>
          </Pressable>
        ) : null}
        {failed ? <Text style={styles.note}>The picture could not be made. Try once more.</Text> : null}

        <Text style={styles.heading}>The signs</Text>
        <View style={styles.signs}>
          {ALPHABET.map(([sign, letters]) => (
            <View key={sign} style={styles.sign}>
              <Image source={signPicture(sign, '#d8e6f5')} style={styles.signRune} contentFit="contain" />
              <Text style={styles.signText}>{letters}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.note}>
          Each letter has its sign, and “th” and “ng” have one of their own. Two points stand between the words.
        </Text>
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { gap: 14, paddingBottom: 48, width: '100%', maxWidth: 560, alignSelf: 'center' },
  slab: { width: '100%', aspectRatio: SLAB_RATIO, borderRadius: 10, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  runes: { width: `${FACE.w * 100}%`, height: `${FACE.h * 100}%` },
  blank: { fontFamily: AppFonts.bodyItalic, fontSize: 17, color: '#c3d0df', textAlign: 'center', paddingHorizontal: 20 },
  field: {
    height: 50,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: t.border,
    backgroundColor: t.surface,
    fontFamily: AppFonts.body,
    fontSize: 19,
    color: t.text,
  },
  keep: {
    minHeight: 46,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: t.border,
  },
  keepText: { fontFamily: AppFonts.displayMedium, fontSize: 18, color: t.accent },
  heading: { fontFamily: AppFonts.display, fontSize: 21, color: t.text, marginTop: 8 },
  signs: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  sign: { width: 48, paddingVertical: 8, borderRadius: 10, alignItems: 'center', gap: 4, backgroundColor: t.surface },
  signRune: { width: 24, height: 36 },
  signText: { fontFamily: AppFonts.bodyMedium, fontSize: 14, color: t.textMuted },
  note: { fontFamily: AppFonts.bodyItalic, fontSize: 15, lineHeight: 21, color: t.textMuted },
});
