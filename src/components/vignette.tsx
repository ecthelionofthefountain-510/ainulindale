import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

/** Softly darkens the edges of whatever it covers. `rgb` is e.g. "0,0,0". */
export function Vignette({ rgb, strength }: { rgb: string; strength: number }) {
  const edge = `rgba(${rgb},${strength})`;
  const clear = `rgba(${rgb},0)`;
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <LinearGradient colors={[edge, clear, clear, edge]} locations={[0, 0.14, 0.86, 1]} style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={[edge, clear, clear, edge]}
        locations={[0, 0.16, 0.84, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}
