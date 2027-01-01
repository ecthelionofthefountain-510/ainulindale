/** Before the Doors of Durin: what the silver letters say, and a place to speak the word. */
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { regionSheetStyle, Sheet, SheetHeader } from '@/components/sheet';
import { AppFonts } from '@/theme/fonts';
import { getRegion } from '@/theme/regions';

const t = getRegion('moria');
const SHEET = regionSheetStyle(t, '#0c121b');

const SILENCE = [
  'The word falls against the stone. Nothing stirs.',
  'Somewhere behind you, something moves in the water.',
  'Gandalf has tried that one. He has sat down on a rock to think.',
];
const HINT = 'Read the letters again. They do not ask for a secret. They tell you what to say, if you have the right tongue for it.';

/** What the doors make of a word; null if it is the one. */
function answer(word: string, tries: number): string | null {
  const said = word.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  if (said === 'mellon') return null;
  if (said === 'friend') return 'So near. But these doors were made by Elves and Dwarves together, and it was the Elves who wrote on them.';
  if (said === 'mellyn') return 'That is “friends”. The doors would be content with one.';
  return tries >= 2 ? HINT : SILENCE[tries % SILENCE.length];
}

export function PasswordPanel({ open, onClose, onSpoken }: { open: boolean; onClose: () => void; onSpoken: () => void }) {
  const [word, setWord] = useState('');
  const [tries, setTries] = useState(0);
  const [reply, setReply] = useState<string | null>(null);

  const speak = () => {
    if (!word.trim()) return;
    const heard = answer(word, tries);
    setWord('');
    if (heard === null) {
      setReply(null);
      onSpoken();
      return;
    }
    setTries(tries + 1);
    setReply(heard);
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      closeLabel="Step back from the doors"
      heightRatio={0.56}
      dim={0.3}
      style={SHEET}
      header={<SheetHeader theme={t} title="The Doors of Durin" tagline="silver letters, under the moon" onClose={onClose} spacing={10} />}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.letters}>Speak, friend, and enter.</Text>
        <View style={styles.say}>
          <TextInput
            value={word}
            onChangeText={setWord}
            onSubmitEditing={speak}
            placeholder="Say a word"
            placeholderTextColor={t.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            maxLength={24}
            returnKeyType="go"
            accessibilityLabel="The word to speak"
            style={styles.field}
          />
          <Pressable onPress={speak} style={({ pressed }) => [styles.speak, pressed && { opacity: 0.7 }]} accessibilityRole="button">
            <Text style={styles.speakText}>Speak</Text>
          </Pressable>
        </View>
        <Text style={styles.reply} accessibilityLiveRegion="polite">
          {reply ?? 'The doors have no handle, no keyhole and no hinge that anyone can see.'}
        </Text>
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { gap: 16, paddingBottom: 40, width: '100%', maxWidth: 520, alignSelf: 'center' },
  letters: {
    fontFamily: AppFonts.displayItalic,
    fontSize: 27,
    textAlign: 'center',
    color: '#e9f5ff',
    textShadowColor: 'rgba(140,200,255,0.9)',
    textShadowRadius: 14,
    textShadowOffset: { width: 0, height: 0 },
  },
  say: { flexDirection: 'row', gap: 10 },
  field: {
    flex: 1,
    minWidth: 0,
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
  speak: { height: 50, paddingHorizontal: 20, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: t.accent },
  speakText: { fontFamily: AppFonts.display, fontSize: 19, color: '#0c121b' },
  reply: { fontFamily: AppFonts.bodyItalic, fontSize: 17, lineHeight: 24, textAlign: 'center', color: t.textMuted },
});
