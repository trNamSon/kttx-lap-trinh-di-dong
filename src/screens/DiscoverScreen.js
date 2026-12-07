import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { BrandMark, CategoryPill, EventCard, IconButton, Page, SectionHeading } from '../components/UI';
import { Text } from '../components/Typography';
import { categories, events } from '../data/events';
import { colors, radius, shadow, spacing } from '../theme/tokens';

export default function DiscoverScreen({ onNext, onSkip, onDetail, onSearch, onFilter, onNotifications }) {
  return (
    <Page scroll contentStyle={styles.content}>
      <View style={styles.topRow}>
        <BrandMark compact />
        <IconButton icon={Bell} onPress={onNotifications} style={styles.bellButton} />
      </View>
      <View style={styles.locationRow}>
        <MapPin size={16} color={colors.accent} />
        <Text style={styles.locationCaption}>DISCOVER NEAR</Text>
        <Text style={styles.locationName}>New York</Text>
        <ChevronDown size={16} color={colors.muted} />
      </View>
      <Text style={styles.headline}>Find your next{'\n'}great experience.</Text>
      <Text style={styles.subhead}>Good plans, great people, unforgettable nights.</Text>
      <View style={styles.search}>
        <Pressable onPress={onSearch} style={({ pressed }) => [styles.searchTapArea, pressed && styles.pressed]}>
          <Search size={19} color={colors.muted} />
          <Text style={styles.searchHint}>Search events, artists, places</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onFilter} style={styles.filterButton}>
          <Sparkles size={17} color="#FFFFFF" />
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
        {categories.map((category, index) => (
          <CategoryPill key={category.label} category={category} selected={index === 0} />
        ))}
      </ScrollView>
      <View style={styles.featuredCard}>
        <View style={styles.featuredCopy}>
          <Text style={styles.eyebrow}>YOUR WEEKEND, SORTED</Text>
          <Text style={styles.featuredTitle}>Make room{'\n'}for a little magic.</Text>
          <View style={styles.featuredLink}>
            <Text style={styles.featuredLinkText}>Explore the city</Text>
            <ArrowUpRight size={16} color="#FFFFFF" />
          </View>
        </View>
        <View style={styles.featuredArt}><Sparkles size={56} color="#EADFFF" strokeWidth={1.4} /></View>
        <View style={styles.featuredOrb} />
      </View>
      <View style={styles.section}>
        <SectionHeading title="Popular this week" onPress={onNext} />
        <Text style={styles.sectionCaption}>A few good reasons to go out</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventRow}>
          {events.slice(0, 2).map(event => (
            <EventCard key={event.id} event={event} onPress={() => onDetail(event)} />
          ))}
        </ScrollView>
      </View>
      <Pressable accessibilityRole="button" onPress={onNext} style={styles.nextButton}>
        <Text style={styles.nextButtonText}>Continue</Text>
        <ArrowUpRight size={17} color={colors.accent} />
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onSkip} style={styles.skipButton}>
        <Text style={styles.skipText}>Skip introduction</Text>
      </Pressable>
    </Page>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.md, paddingHorizontal: spacing.lg },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bellButton: { width: 42, height: 42, borderRadius: 14, borderWidth: 1, borderColor: colors.line },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 28, gap: 7 },
  locationCaption: { color: colors.muted, fontSize: 10, fontWeight: '600', letterSpacing: 0.7 },
  locationName: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  headline: { color: colors.ink, fontSize: 32, lineHeight: 40, fontWeight: '700', letterSpacing: -1.2, marginTop: 13 },
  subhead: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 7 },
  search: {
    marginTop: 22, height: 58, borderRadius: radius.md, padding: 8, paddingLeft: 15,
    flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.line,
  },
  searchTapArea: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchHint: { color: colors.faint, flex: 1, fontSize: 12 },
  filterButton: {
    width: 42, height: 42, borderRadius: 14, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  categories: { gap: 8, paddingVertical: 17 },
  featuredCard: {
    minHeight: 166, borderRadius: radius.lg, backgroundColor: colors.navy,
    padding: 20, overflow: 'hidden', flexDirection: 'row', ...shadow.card,
  },
  featuredCopy: { zIndex: 2 },
  eyebrow: { color: '#C4B9FF', fontSize: 9, letterSpacing: 1.1, fontWeight: '700' },
  featuredTitle: { color: '#FFFFFF', fontSize: 21, lineHeight: 27, fontWeight: '700', marginTop: 9 },
  featuredLink: { flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: 12 },
  featuredLinkText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600' },
  featuredArt: {
    position: 'absolute', right: 28, top: 40, width: 78, height: 78,
    borderRadius: 28, backgroundColor: '#403765', alignItems: 'center', justifyContent: 'center',
  },
  featuredOrb: {
    position: 'absolute', right: -34, top: -54, width: 166, height: 166,
    borderRadius: 83, borderWidth: 1, borderColor: '#554A7B',
  },
  section: { marginTop: 23 },
  sectionCaption: { color: colors.muted, fontSize: 11, marginTop: 1 },
  eventRow: { gap: 13, paddingTop: 12, paddingBottom: 8 },
  nextButton: {
    minHeight: 48, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line,
    backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center',
    flexDirection: 'row', gap: 8, marginTop: 10,
  },
  nextButtonText: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  skipButton: { alignSelf: 'center', padding: 15 },
  skipText: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  pressed: { opacity: 0.8 },
});
