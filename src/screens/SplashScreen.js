import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { BrandMark } from '../components/UI';
import { Text } from '../components/Typography';
import { colors, spacing } from '../theme/tokens';

export default function SplashScreen() {
  return (
    <View style={styles.screen}>
      <BrandMark />
      <Text style={styles.tagline}>Find your next moment.</Text>
      <ActivityIndicator color={colors.accent} style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: colors.background, alignItems: 'center',
    justifyContent: 'center',
  },
  tagline: { color: colors.muted, fontSize: 13, marginTop: spacing.md },
  loader: { position: 'absolute', bottom: 56 },
});
