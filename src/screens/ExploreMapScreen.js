import { MapPin, Search } from 'lucide-react-native';
import { Linking, Platform, Pressable, StyleSheet, View, createElement } from 'react-native';
import { WebView } from 'react-native-webview';
import { CategoryPill, IconButton, PrimaryButton } from '../components/UI';
import { Text } from '../components/Typography';
import { categories, events } from '../data/events';
import { colors, radius, shadow, spacing } from '../theme/tokens';

const mapUrl = 'https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed';

function MapContent() {
  if (Platform.OS === 'web') {
    return createElement('iframe', {
      src: mapUrl,
      title: 'Events around New York',
      style: { width: '100%', height: '100%', border: 0 },
      allowFullScreen: true,
    });
  }
  return <WebView source={{ uri: mapUrl }} style={styles.mapWebView} />;
}

export default function ExploreMapScreen({ onNext, onSkip, onDetail, onSearch }) {
  const event = events[1];
  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.eyebrow}>EXPLORE THE CITY</Text>
          <Text style={styles.title}>Events near you</Text>
        </View>
        <IconButton icon={Search} onPress={onSearch} />
      </View>
      <View style={styles.mapFrame}>
        <MapContent />
        <View style={styles.mapBadge}><MapPin size={15} color={colors.accent} /><Text style={styles.mapBadgeText}>New York, USA</Text></View>
        <View style={styles.mapCategories}>
          {categories.slice(0, 3).map((category, index) => (
            <CategoryPill key={category.label} category={category} selected={index === 0} />
          ))}
        </View>
        <Pressable onPress={() => Linking.openURL('https://www.google.com/maps/search/events/@40.7128,-74.0060,14z')} style={styles.openMap}>
          <MapPin size={17} color={colors.accent} />
        </Pressable>
        <Pressable onPress={() => onDetail(event)} style={({ pressed }) => [styles.eventPeek, pressed && styles.pressed]}>
          <View style={[styles.eventThumb, { backgroundColor: event.color }]}>
            <event.icon size={25} color={event.accent} />
          </View>
          <View style={styles.eventCopy}>
            <Text style={styles.eventLabel}>TONIGHT · 6:30 PM</Text>
            <Text numberOfLines={1} style={styles.eventName}>{event.title}</Text>
            <Text numberOfLines={1} style={styles.eventLocation}>{event.location}</Text>
          </View>
          <Text style={styles.eventPrice}>${event.price}</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Your city has plans.</Text>
        <Text style={styles.footerCopy}>Explore places, people and events worth going out for.</Text>
        <PrimaryButton title="Start exploring" onPress={onNext} style={styles.nextButton} />
        <Pressable onPress={onSkip} style={styles.skipButton}><Text style={styles.skipText}>Skip introduction</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: spacing.md, paddingHorizontal: spacing.lg, backgroundColor: colors.background },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  eyebrow: { color: colors.accent, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  title: { color: colors.ink, fontSize: 21, fontWeight: '700', marginTop: 5 },
  mapFrame: { flex: 1, minHeight: 300, borderRadius: radius.lg, backgroundColor: colors.map, overflow: 'hidden', position: 'relative' },
  mapWebView: { flex: 1, backgroundColor: colors.map },
  mapBadge: { position: 'absolute', top: 13, left: 13, minHeight: 37, paddingHorizontal: 12, borderRadius: radius.pill, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 7, ...shadow.card },
  mapBadgeText: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  mapCategories: { position: 'absolute', top: 60, left: 11, right: 11, flexDirection: 'row', gap: 6 },
  openMap: { position: 'absolute', top: 13, right: 13, width: 38, height: 38, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, ...shadow.card },
  eventPeek: { position: 'absolute', left: 12, right: 12, bottom: 12, padding: 10, backgroundColor: colors.surface, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', gap: 10, ...shadow.card },
  eventThumb: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  eventCopy: { flex: 1 },
  eventLabel: { color: colors.accent, fontSize: 8, letterSpacing: 0.5, fontWeight: '700' },
  eventName: { color: colors.ink, fontSize: 12, fontWeight: '700', marginTop: 3 },
  eventLocation: { color: colors.muted, fontSize: 9, marginTop: 3 },
  eventPrice: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  footer: { paddingTop: 17, paddingBottom: 7 },
  footerTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  footerCopy: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  nextButton: { marginTop: 14 },
  skipButton: { alignSelf: 'center', padding: 10 },
  skipText: { color: colors.muted, fontSize: 11, fontWeight: '600' },
  pressed: { opacity: 0.78 },
});
