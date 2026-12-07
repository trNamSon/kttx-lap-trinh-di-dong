import {
  Bell,
  CalendarDays,
  Compass,
  Heart,
  MapPin,
  Menu,
  Search,
  SlidersHorizontal,
  Ticket,
  UsersRound,
} from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { CategoryPill, EventCard, IconButton, SectionHeading } from '../components/UI';
import { Text } from '../components/Typography';
import { categories, events } from '../data/events';
import { colors, radius, spacing } from '../theme/tokens';

export default function HomeScreen({
  onMenu, onDetail, onNotifications, onSearch, onMap, onFilter,
  onEvents, onProfile, onCalendar, onSaved, onInvite,
}) {
  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <IconButton icon={Menu} onPress={onMenu} style={styles.headerButton} color="#FFFFFF" />
          <View style={styles.location}>
            <Text style={styles.locationLabel}>YOUR CITY</Text>
            <Pressable onPress={onMap} style={styles.locationValue}>
              <MapPin size={14} color="#FFFFFF" />
              <Text style={styles.locationText}>New York, USA</Text>
            </Pressable>
          </View>
          <IconButton icon={Bell} onPress={onNotifications} style={styles.headerButton} color="#FFFFFF" />
        </View>
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>What sounds good?</Text>
          <Text style={styles.welcomeSubtitle}>The best of your city, all in one place.</Text>
        </View>
        <View style={styles.search}>
          <Pressable onPress={onSearch} style={({ pressed }) => [styles.searchTapArea, pressed && styles.pressed]}>
            <Search size={19} color={colors.muted} />
            <Text style={styles.searchText}>Search events, artists, places</Text>
          </Pressable>
          <Pressable onPress={onFilter} style={styles.filter}>
            <SlidersHorizontal size={17} color="#FFFFFF" />
          </Pressable>
        </View>
        <View style={styles.categoryRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {categories.map((category, index) => (
              <CategoryPill key={category.label} category={category} selected={index === 0} />
            ))}
          </ScrollView>
        </View>
        <View style={styles.section}>
          <SectionHeading title="Made for your weekend" onPress={onEvents} />
          <Text style={styles.caption}>A few good reasons to head out</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventsRow}>
            {events.slice(0, 2).map(event => (
              <EventCard key={event.id} event={event} onPress={() => onDetail(event)} />
            ))}
          </ScrollView>
        </View>
        <Pressable onPress={onInvite} style={({ pressed }) => [styles.inviteCard, pressed && styles.pressed]}>
          <View style={styles.inviteIcon}><UsersRound size={20} color={colors.accent} /></View>
          <View style={styles.inviteCopy}>
            <Text style={styles.inviteTitle}>Good times are better together</Text>
            <Text style={styles.inviteSubtitle}>Bring your people along.</Text>
          </View>
          <Text style={styles.inviteAction}>Invite</Text>
        </Pressable>
        <View style={styles.section}>
          <SectionHeading title="Happening around you" onPress={onMap} />
          <Pressable onPress={onMap} style={({ pressed }) => [styles.nearbyCard, pressed && styles.pressed]}>
            <View style={styles.nearbyArt}>
              <MapPin size={25} color={colors.accent} />
              <View style={styles.mapRing} />
            </View>
            <View style={styles.nearbyCopy}>
              <Text style={styles.nearbyTitle}>Find something close</Text>
              <Text style={styles.nearbySubtitle}>Explore events around New York</Text>
            </View>
            <Compass size={18} color={colors.accent} />
          </Pressable>
        </View>
      </ScrollView>
      <View style={styles.bottomNav}>
        <NavItem icon={Compass} title="Explore" active onPress={onMap} />
        <NavItem icon={CalendarDays} title="Calendar" onPress={onCalendar} />
        <NavItem icon={Heart} title="Saved" onPress={onSaved} />
        <NavItem icon={Ticket} title="My events" onPress={onEvents} />
        <NavItem icon={UsersRound} title="Profile" onPress={onProfile} />
      </View>
    </View>
  );
}

function NavItem({ icon: Icon, title, active = false, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.navItem}>
      <Icon size={20} color={active ? colors.accent : colors.faint} strokeWidth={active ? 2.2 : 1.8} />
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 15 },
  header: { minHeight: 94, backgroundColor: colors.navy, paddingTop: 20, paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg },
  headerButton: { backgroundColor: 'rgba(255,255,255,0.12)', width: 42, height: 42, borderRadius: 15 },
  location: { flex: 1, marginLeft: 12 },
  locationLabel: { color: '#BEB8DB', fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  locationValue: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 5 },
  locationText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  welcome: { paddingHorizontal: spacing.lg, marginTop: 21 },
  welcomeTitle: { color: colors.ink, fontSize: 21, fontWeight: '700', letterSpacing: -0.4 },
  welcomeSubtitle: { color: colors.muted, fontSize: 11, marginTop: 5 },
  search: { height: 56, marginHorizontal: spacing.lg, marginTop: 15, padding: 7, paddingLeft: 14, borderRadius: radius.md, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1, borderColor: colors.line },
  searchTapArea: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9 },
  searchText: { flex: 1, color: colors.faint, fontSize: 11 },
  filter: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  categoryRow: { marginTop: 3 },
  categoryList: { gap: 8, paddingHorizontal: spacing.lg, paddingVertical: 13 },
  section: { marginTop: 11, paddingHorizontal: spacing.lg },
  caption: { color: colors.muted, fontSize: 10, marginTop: 2 },
  eventsRow: { gap: 13, paddingTop: 12, paddingBottom: 11, paddingHorizontal: 1 },
  inviteCard: { minHeight: 74, marginHorizontal: spacing.lg, marginTop: 9, paddingHorizontal: 13, backgroundColor: colors.purpleSoft, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', gap: 11 },
  inviteIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  inviteCopy: { flex: 1 },
  inviteTitle: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  inviteSubtitle: { color: colors.muted, fontSize: 9, marginTop: 4 },
  inviteAction: { color: colors.accent, fontSize: 11, fontWeight: '700' },
  nearbyCard: { minHeight: 82, marginTop: 9, padding: 12, borderRadius: radius.md, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 11, borderWidth: 1, borderColor: colors.line },
  nearbyArt: { width: 52, height: 52, borderRadius: 16, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  mapRing: { position: 'absolute', width: 72, height: 72, borderRadius: 36, borderWidth: 1, borderColor: '#DDD4FF' },
  nearbyCopy: { flex: 1 },
  nearbyTitle: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  nearbySubtitle: { color: colors.muted, fontSize: 9, marginTop: 5 },
  bottomNav: { minHeight: 64, paddingBottom: 4, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  navItem: { minWidth: 56, alignItems: 'center', justifyContent: 'center', gap: 4 },
  navLabel: { color: colors.faint, fontSize: 8, fontWeight: '600' },
  navLabelActive: { color: colors.accent },
  pressed: { opacity: 0.78 },
});
