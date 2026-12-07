import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, MapPin, Search, SlidersHorizontal } from 'lucide-react-native';
import { Linking, Platform, Pressable, StyleSheet, View, createElement } from 'react-native';
import { WebView } from 'react-native-webview';
import { EventArtwork, IconButton } from '../components/UI';
import { Text } from '../components/Typography';
import { events } from '../data/events';
import { colors, radius, shadow, spacing } from '../theme/tokens';

const mapUrl = 'https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed';

function MapContent() {
  if (Platform.OS === 'web') {
    return createElement('iframe', {
      src: mapUrl,
      title: 'Google Maps',
      style: { width: '100%', height: '100%', border: 0 },
      allowFullScreen: true,
    });
  }
  return <WebView source={{ uri: mapUrl }} style={styles.mapWebView} />;
}

export default function MapScreen({ onBack, onEvent, onSearch, onFilter }) {
  const [selectedCategory, setSelectedCategory] = useState('All events');
  const event = events[1];
  return (
    <View style={styles.screen}>
      <MapContent />
      <View style={styles.topBar}>
        <IconButton icon={ArrowLeft} onPress={onBack} style={styles.topButton} />
        <View style={styles.search}>
          <Pressable onPress={onSearch} style={styles.searchAction}>
          <Search size={18} color={colors.muted} />
          <Text style={styles.searchText}>Find events nearby...</Text>
          </Pressable>
          <Pressable onPress={onFilter} hitSlop={8} style={styles.filterAction}>
            <SlidersHorizontal size={18} color={colors.accent} />
          </Pressable>
        </View>
      </View>
      <View style={styles.categoryRow}>
        {['All events', 'Music', 'Arts', 'Food'].map((category, index) => (
          <Pressable
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[styles.categoryChip, selectedCategory === category && styles.categoryChipActive]}
          >
            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>
              {category}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        onPress={() => Linking.openURL('https://www.google.com/maps/search/events/@40.7128,-74.0060,14z')}
        style={styles.myLocation}
      >
        <MapPin size={18} color={colors.accent} />
      </Pressable>
      <Pressable onPress={() => onEvent(event)} style={({ pressed }) => [styles.eventCard, pressed && styles.pressed]}>
        <EventArtwork event={event} style={styles.eventArtwork} iconSize={23} />
        <View style={styles.eventInfo}>
          <Text style={styles.eventDate}>{event.date} · {event.time}</Text>
          <Text numberOfLines={1} style={styles.eventTitle}>{event.title}</Text>
          <Text numberOfLines={1} style={styles.eventLocation}>{event.location}</Text>
        </View>
        <ArrowUpRight size={17} color={colors.accent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.map },
  mapWebView: { ...StyleSheet.absoluteFillObject },
  topBar: { position: 'absolute', top: 18, left: spacing.md, right: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 9 },
  topButton: { ...shadow.card },
  search: { flex: 1, height: 48, paddingHorizontal: 13, backgroundColor: colors.surface, borderRadius: radius.sm, flexDirection: 'row', alignItems: 'center', gap: 9, ...shadow.card },
  searchAction: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9 },
  filterAction: { padding: 4 },
  searchText: { color: colors.muted, fontSize: 11, flex: 1 },
  categoryRow: { position: 'absolute', top: 78, left: spacing.md, right: spacing.md, flexDirection: 'row', gap: 7 },
  categoryChip: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: radius.pill, backgroundColor: colors.surface, ...shadow.card },
  categoryChipActive: { backgroundColor: colors.accent },
  categoryText: { color: colors.ink, fontSize: 10, fontWeight: '600' },
  categoryTextActive: { color: '#FFFFFF' },
  myLocation: { position: 'absolute', right: 17, bottom: 151, width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, ...shadow.card },
  eventCard: { position: 'absolute', left: spacing.md, right: spacing.md, bottom: 17, minHeight: 100, padding: 11, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface, ...shadow.card },
  eventArtwork: { width: 70, minHeight: 74, borderRadius: 14 },
  eventInfo: { flex: 1 },
  eventDate: { color: colors.accent, fontSize: 8, fontWeight: '700', letterSpacing: 0.3 },
  eventTitle: { color: colors.ink, fontSize: 12, fontWeight: '700', marginTop: 5 },
  eventLocation: { color: colors.muted, fontSize: 9, marginTop: 4 },
  pressed: { opacity: 0.78 },
});
