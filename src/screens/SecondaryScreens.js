import { useMemo, useState } from 'react';
import {
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Copy,
  Heart,
  Languages,
  Link2,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react-native';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import { EventArtwork, IconButton, Page, PrimaryButton, ScreenHeader, SectionHeading } from '../components/UI';
import { Text, TextInput } from '../components/Typography';
import { friends, notifications, searchResults } from '../data/community';
import { events } from '../data/events';
import { colors, radius, shadow, spacing } from '../theme/tokens';

export function SearchScreen({ onBack, onResult }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => searchResults.filter(event => event.title.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );
  return (
    <Page>
      <ScreenHeader title="Search events" onBack={onBack} />
      <View style={styles.searchContent}>
        <Text style={styles.pageTitle}>Find your kind of fun.</Text>
        <View style={styles.searchField}>
          <Search size={18} color={colors.muted} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Artists, events, places" placeholderTextColor={colors.faint} style={styles.searchInput} returnKeyType="search" />
          {query.length > 0 && <IconButton icon={X} onPress={() => setQuery('')} style={styles.clearButton} size={17} />}
          <SlidersHorizontal size={18} color={colors.accent} />
        </View>
        <SectionHeading title={query ? 'Search results' : 'Popular right now'} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.searchResults}>
          {filtered.map(event => (
            <Pressable key={event.id} onPress={() => onResult(event)} style={({ pressed }) => [styles.searchResult, pressed && styles.pressed]}>
              <EventArtwork event={event} style={styles.resultArtwork} iconSize={21} />
              <View style={styles.resultCopy}>
                <Text style={styles.resultDate}>{event.date} · {event.time}</Text>
                <Text numberOfLines={2} style={styles.resultTitle}>{event.title}</Text>
                <Text numberOfLines={1} style={styles.resultPlace}>{event.location}</Text>
              </View>
              <ChevronRight size={17} color={colors.muted} />
            </Pressable>
          ))}
          {filtered.length === 0 && <EmptyState title="No events found" message="Try another event name or artist." icon={Search} />}
        </ScrollView>
      </View>
    </Page>
  );
}

export function EmptyEventsScreen({ onBack, onExplore }) {
  return (
    <Page>
      <ScreenHeader title="Your events" onBack={onBack} />
      <View style={styles.emptyWrap}>
        <View style={styles.emptyIcon}><CalendarDays size={40} color={colors.accent} /></View>
        <Text style={styles.emptyTitle}>Nothing on the calendar yet</Text>
        <Text style={styles.emptyMessage}>Explore the city and find an event worth looking forward to.</Text>
        <PrimaryButton title="Explore events" onPress={onExplore} style={styles.emptyButton} />
      </View>
    </Page>
  );
}

export function EventsScreen({ onBack, onFilter }) {
  return (
    <Page>
      <ScreenHeader title="Your events" onBack={onBack} rightIcon={SlidersHorizontal} onRightPress={onFilter} />
      <View style={styles.listContent}>
        <Text style={styles.pageTitle}>Your plans, all here.</Text>
        <View style={styles.tabs}>
          <Text style={styles.tabActive}>UPCOMING</Text>
          <Text style={styles.tabInactive}>PAST EVENTS</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listRows}>
          {searchResults.slice(0, 4).map(event => (
            <Pressable key={event.id} onPress={onFilter} style={({ pressed }) => [styles.listRow, pressed && styles.pressed]}>
              <EventArtwork event={event} style={styles.listArtwork} iconSize={23} />
              <View style={styles.resultCopy}>
                <Text style={styles.resultDate}>{event.date} · {event.time}</Text>
                <Text numberOfLines={2} style={styles.resultTitle}>{event.title}</Text>
                <View style={styles.locationLine}><MapPin size={11} color={colors.muted} /><Text numberOfLines={1} style={styles.resultPlace}>{event.location}</Text></View>
              </View>
              <ChevronRight size={17} color={colors.muted} />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Page>
  );
}

const filterCategories = [
  ['All events', CalendarDays],
  ['Music', Heart],
  ['Art & culture', CircleHelp],
  ['Food & drink', UsersRound],
];

export function FilterScreen({ onClose }) {
  const [category, setCategory] = useState('Music');
  const [time, setTime] = useState('This week');
  return (
    <View style={styles.sheetOverlay}>
      <Pressable onPress={onClose} style={styles.sheetScrim} />
      <View style={styles.filterSheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.sheetTitleRow}>
          <Text style={styles.sheetTitle}>Filter events</Text>
          <IconButton icon={X} onPress={onClose} style={styles.sheetClose} size={18} />
        </View>
        <Text style={styles.filterLabel}>CATEGORY</Text>
        <View style={styles.filterGrid}>
          {filterCategories.map(([label, Icon]) => (
            <Pressable key={label} onPress={() => setCategory(label)} style={[styles.filterOption, category === label && styles.filterOptionActive]}>
              <Icon size={16} color={category === label ? colors.accent : colors.muted} />
              <Text style={[styles.filterOptionText, category === label && styles.filterOptionTextActive]}>{label}</Text>
              {category === label && <Check size={15} color={colors.accent} />}
            </Pressable>
          ))}
        </View>
        <Text style={styles.filterLabel}>WHEN</Text>
        <View style={styles.timeRow}>
          {['Today', 'This week', 'This month'].map(option => (
            <Pressable key={option} onPress={() => setTime(option)} style={[styles.timePill, time === option && styles.timePillActive]}>
              <Text style={[styles.timeText, time === option && styles.timeTextActive]}>{option}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.filterFooter}>
          <Pressable onPress={() => { setCategory('All events'); setTime('This week'); }} style={styles.resetButton}><Text style={styles.resetText}>Reset all</Text></Pressable>
          <PrimaryButton title="Show events" onPress={onClose} style={styles.applyButton} />
        </View>
      </View>
    </View>
  );
}

function EmptyState({ icon: Icon, title, message }) {
  return (
    <View style={styles.emptyState}>
      <Icon size={30} color={colors.accent} />
      <Text style={styles.emptyStateTitle}>{title}</Text>
      <Text style={styles.emptyStateMessage}>{message}</Text>
    </View>
  );
}

export function ProfileScreen({ own = false, profile, onBack, onEdit }) {
  const [tab, setTab] = useState('ABOUT');
  return (
    <Page scroll contentStyle={styles.profileContent}>
      <ScreenHeader title={own ? 'My profile' : 'Profile'} onBack={onBack} />
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}><UserRound size={32} color={colors.accent} /></View>
        <Text style={styles.profileName}>{own ? profile.name : 'David Silbia'}</Text>
        <Text style={styles.profileLocation}>{own ? `Event lover · ${profile.location}` : 'Event lover · New York'}</Text>
        <View style={styles.stats}>
          <Stat value="350" label="Following" />
          <View style={styles.statDivider} />
          <Stat value="346" label="Followers" />
          <View style={styles.statDivider} />
          <Stat value="12" label="Events" />
        </View>
        {own
          ? <PrimaryButton title="Edit profile" icon={UserRound} onPress={onEdit} variant="secondary" style={styles.editProfile} />
          : <View style={styles.profileActions}><PrimaryButton title="Follow" icon={Heart} onPress={() => {}} style={styles.followButton} /><PrimaryButton title="Message" icon={MessageCircle} onPress={() => {}} variant="secondary" style={styles.messageButton} /></View>}
      </View>
      {!own && (
        <View style={styles.profileTabs}>
          {['ABOUT', 'EVENTS', 'REVIEWS'].map(item => (
            <Pressable key={item} onPress={() => setTab(item)} style={styles.profileTab}>
              <Text style={[styles.profileTabText, tab === item && styles.profileTabTextActive]}>{item}</Text>
              {tab === item && <View style={styles.tabUnderline} />}
            </Pressable>
          ))}
        </View>
      )}
      {(own || tab === 'ABOUT') && (
        <View style={styles.profileSection}>
          <Text style={styles.profileSectionTitle}>About me</Text>
          <Text style={styles.profileAbout}>
            {own ? profile.about : 'Enjoy discovering new music, good food and great local events. Always looking for the next memorable evening.'}
          </Text>
          <Text style={styles.profileSectionTitle}>Interests</Text>
          <View style={styles.interests}>{['Live music', 'Art', 'Food', 'Community'].map(item => <Text key={item} style={styles.interest}>{item}</Text>)}</View>
        </View>
      )}
      {!own && tab === 'EVENTS' && (
        <View style={styles.profileSection}><Text style={styles.profileSectionTitle}>Recent events</Text>{events.slice(0, 2).map(event => <Text key={event.id} style={styles.profileItem}>{event.title}</Text>)}</View>
      )}
      {!own && tab === 'REVIEWS' && (
        <View style={styles.profileSection}><Text style={styles.profileSectionTitle}>Recent reviews</Text>{['A lovely evening with a great atmosphere.', 'Well organized and absolutely worth going.'].map((item, index) => <Text key={index} style={styles.profileItem}>{item}</Text>)}</View>
      )}
    </Page>
  );
}

function Stat({ value, label }) {
  return <View style={styles.stat}><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>;
}

export function NotificationsEmptyScreen({ onBack }) {
  return (
    <Page>
      <ScreenHeader title="Notifications" onBack={onBack} />
      <View style={styles.emptyWrap}>
        <View style={styles.emptyIcon}><Bell size={38} color={colors.accent} /></View>
        <Text style={styles.emptyTitle}>You&apos;re all caught up</Text>
        <Text style={styles.emptyMessage}>When something happens, you’ll find it here.</Text>
      </View>
    </Page>
  );
}

export function NotificationsScreen({ onBack, onInvite }) {
  return (
    <Page>
      <ScreenHeader title="Notifications" onBack={onBack} />
      <View style={styles.notificationContent}>
        <Text style={styles.pageTitle}>You’re in the loop.</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {notifications.map(([initial, name, message, time, action], index) => (
            <View key={`${name}-${index}`} style={styles.notificationRow}>
              <View style={[styles.notificationAvatar, { backgroundColor: index % 2 ? colors.coralSoft : colors.purpleSoft }]}>
                <Text style={[styles.notificationInitial, { color: index % 2 ? colors.coral : colors.accent }]}>{initial}</Text>
              </View>
              <View style={styles.notificationCopy}>
                <Text style={styles.notificationText}><Text style={styles.notificationName}>{name} </Text>{message}</Text>
                <Text style={styles.notificationTime}>{time}</Text>
              </View>
              {action && <Pressable onPress={onInvite} style={styles.acceptButton}><Text style={styles.acceptText}>Accept</Text></Pressable>}
            </View>
          ))}
        </ScrollView>
      </View>
    </Page>
  );
}

export function InviteFriendsScreen({ onClose, onInvite }) {
  const [selected, setSelected] = useState(['Alex Lee', 'Michael Ullasi', 'David Silbia']);
  const [query, setQuery] = useState('');
  const filtered = friends.filter(person => person.toLowerCase().includes(query.toLowerCase()));
  const togglePerson = (name) => {
    setSelected(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name]);
  };
  return (
    <View style={styles.sheetOverlay}>
      <Pressable onPress={onClose} style={styles.sheetScrim} />
      <View style={styles.inviteSheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.sheetTitleRow}><Text style={styles.sheetTitle}>Bring your people</Text><IconButton icon={X} onPress={onClose} style={styles.sheetClose} size={18} /></View>
        <Text style={styles.inviteSubtitle}>Invite friends to join the fun.</Text>
        <View style={styles.inviteSearch}><Search size={17} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Search friends" placeholderTextColor={colors.faint} style={styles.searchInput} /></View>
        <ScrollView style={styles.peopleList} showsVerticalScrollIndicator={false}>
          {filtered.map((person, index) => {
            const checked = selected.includes(person);
            return (
              <Pressable key={person} onPress={() => togglePerson(person)} style={styles.personRow}>
                <View style={[styles.personAvatar, index % 2 ? styles.personAvatarAlt : null]}><Text style={styles.personInitial}>{person[0]}</Text></View>
                <View style={styles.personCopy}><Text style={styles.personName}>{person}</Text><Text style={styles.personFollowers}>{index % 2 ? '850' : '2k'} followers</Text></View>
                <View style={[styles.checkbox, checked && styles.checkboxActive]}>{checked && <Check size={13} color="#FFFFFF" />}</View>
              </Pressable>
            );
          })}
          {filtered.length === 0 && <EmptyState icon={UsersRound} title="No friends found" message="Try searching another name." />}
        </ScrollView>
        <PrimaryButton title={`Invite ${selected.length} friends`} onPress={onInvite} style={styles.inviteAction} />
      </View>
    </View>
  );
}

const shareItems = [
  [Copy, 'Copy link', colors.accent],
  [MessageCircle, 'Messages', colors.teal],
  [Mail, 'Email', colors.coral],
  [Link2, 'More options', colors.muted],
];

export function ShareScreen({ onClose }) {
  return (
    <View style={styles.sheetOverlay}>
      <Pressable onPress={onClose} style={styles.sheetScrim} />
      <View style={[styles.filterSheet, styles.shareSheet]}>
        <View style={styles.sheetHandle} />
        <View style={styles.sheetTitleRow}><Text style={styles.sheetTitle}>Share the good stuff</Text><IconButton icon={X} onPress={onClose} style={styles.sheetClose} size={18} /></View>
        <Text style={styles.inviteSubtitle}>Let your friends know about this event.</Text>
        <View style={styles.shareGrid}>
          {shareItems.map(([Icon, title, tint]) => (
            <Pressable key={title} onPress={onClose} style={styles.shareItem}>
              <View style={[styles.shareIcon, { backgroundColor: `${tint}18` }]}><Icon size={22} color={tint} /></View>
              <Text style={styles.shareLabel}>{title}</Text>
            </Pressable>
          ))}
        </View>
        <PrimaryButton title="Done" onPress={onClose} variant="secondary" style={styles.shareDone} />
      </View>
    </View>
  );
}

export function SettingsScreen({ onBack, darkMode, setDarkMode, language, setLanguage }) {
  const languages = ['English', 'Tiếng Việt', 'Deutsch', '日本語', 'Français'];
  return (
    <Page scroll style={darkMode && styles.darkPage} contentStyle={styles.settingsContent}>
      <ScreenHeader title="Settings" onBack={onBack} darkMode={darkMode} />
      <Text style={[styles.pageTitle, darkMode && styles.darkText]}>Make it feel like yours.</Text>
      <Text style={styles.settingsSection}>APPEARANCE</Text>
      <View style={[styles.settingRow, darkMode && styles.darkSurface]}>
        <View style={styles.settingIcon}>{darkMode ? <Moon size={18} color={colors.accent} /> : <Sun size={18} color={colors.accent} />}</View>
        <View style={styles.settingCopy}><Text style={[styles.settingName, darkMode && styles.darkText]}>Dark mode</Text><Text style={styles.settingDescription}>Choose your preferred appearance</Text></View>
        <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: colors.accent }} />
      </View>
      <Text style={styles.settingsSection}>LANGUAGE</Text>
      <View style={[styles.languageCard, darkMode && styles.darkSurface]}>
        {languages.map((item, index) => (
          <Pressable key={item} onPress={() => setLanguage(item)} style={[styles.languageRow, index < languages.length - 1 && styles.languageBorder]}>
            <Languages size={17} color={darkMode ? '#A9A3BD' : colors.muted} />
            <Text style={[styles.languageName, darkMode && styles.darkText]}>{item}</Text>
            <View style={[styles.radio, language === item && styles.radioActive]}>{language === item && <View style={styles.radioDot} />}</View>
          </Pressable>
        ))}
      </View>
    </Page>
  );
}

export function DrawerScreen({ onClose, onNavigate, onNotifications, onSettings }) {
  const rows = [
    [UserRound, 'My profile', onNavigate],
    [Bell, 'Notifications', onNotifications],
    [CalendarDays, 'My events', onNavigate],
    [Heart, 'Saved events', onNavigate],
    [Settings, 'Settings', onSettings],
    [CircleHelp, 'Help & FAQs', onClose],
    [LogOut, 'Sign out', onClose],
  ];
  return (
    <View style={styles.drawerOverlay}>
      <Pressable onPress={onClose} style={styles.drawerScrim} />
      <View style={styles.drawer}>
        <View style={styles.drawerProfile}>
          <View style={styles.drawerAvatar}><UserRound size={25} color={colors.accent} /></View>
          <View><Text style={styles.drawerName}>Ashraf Sayem</Text><Text style={styles.drawerEmail}>ashraf@email.com</Text></View>
          <IconButton icon={X} onPress={onClose} style={styles.drawerClose} size={18} />
        </View>
        {rows.map(([Icon, title, action]) => (
          <Pressable key={title} onPress={action} style={({ pressed }) => [styles.drawerItem, pressed && styles.pressed]}>
            <Icon size={19} color={title === 'Sign out' ? colors.danger : colors.muted} />
            <Text style={[styles.drawerText, title === 'Sign out' && styles.signOutText]}>{title}</Text>
            <ChevronRight size={15} color={colors.faint} />
          </Pressable>
        ))}
        <View style={styles.drawerNote}><Text style={styles.drawerNoteText}>Find your next moment.</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  searchContent: { flex: 1, paddingHorizontal: spacing.lg },
  pageTitle: { color: colors.ink, fontSize: 22, fontWeight: '700', letterSpacing: -0.5, marginTop: 16, marginBottom: 15 },
  searchField: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 13, backgroundColor: colors.surface, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line, marginBottom: 20 },
  searchInput: { flex: 1, color: colors.ink, fontSize: 12, paddingVertical: 0 },
  clearButton: { width: 28, height: 28, backgroundColor: colors.background },
  searchResults: { paddingBottom: 20 },
  searchResult: { minHeight: 90, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: 10 },
  resultArtwork: { width: 70, minHeight: 68, borderRadius: 14 },
  resultCopy: { flex: 1 },
  resultDate: { color: colors.accent, fontSize: 8, fontWeight: '700', letterSpacing: 0.4 },
  resultTitle: { color: colors.ink, fontSize: 12, lineHeight: 17, fontWeight: '700', marginTop: 4 },
  resultPlace: { color: colors.muted, fontSize: 9, marginTop: 4, flexShrink: 1 },
  emptyState: { alignItems: 'center', paddingVertical: 36, paddingHorizontal: 24 },
  emptyStateTitle: { color: colors.ink, fontSize: 14, fontWeight: '700', marginTop: 12 },
  emptyStateMessage: { color: colors.muted, fontSize: 11, textAlign: 'center', lineHeight: 17, marginTop: 5 },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 38 },
  emptyIcon: { width: 82, height: 82, borderRadius: 28, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.ink, fontSize: 19, textAlign: 'center', fontWeight: '700', marginTop: 18 },
  emptyMessage: { color: colors.muted, fontSize: 11, lineHeight: 18, textAlign: 'center', marginTop: 8 },
  emptyButton: { width: '100%', marginTop: 21 },
  listContent: { flex: 1, paddingHorizontal: spacing.lg },
  tabs: { flexDirection: 'row', gap: 24, borderBottomWidth: 1, borderBottomColor: colors.line, marginBottom: 10 },
  tabActive: { color: colors.accent, fontSize: 9, fontWeight: '700', paddingBottom: 12, borderBottomWidth: 2, borderBottomColor: colors.accent },
  tabInactive: { color: colors.muted, fontSize: 9, fontWeight: '600', paddingBottom: 12 },
  listRows: { paddingBottom: 20 },
  listRow: { minHeight: 95, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: 10 },
  listArtwork: { width: 72, minHeight: 72, borderRadius: 15 },
  locationLine: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  sheetOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end', zIndex: 5 },
  sheetScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(25,23,42,0.42)' },
  filterSheet: { backgroundColor: colors.background, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: spacing.lg, paddingTop: 9, paddingBottom: 22 },
  sheetHandle: { width: 38, height: 4, borderRadius: 2, backgroundColor: '#D5D2DF', alignSelf: 'center', marginBottom: 14 },
  sheetTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  sheetClose: { width: 34, height: 34, backgroundColor: colors.surface },
  filterLabel: { color: colors.muted, fontSize: 9, letterSpacing: 0.8, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  filterGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterOption: { width: '48%', minHeight: 47, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, gap: 7, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  filterOptionActive: { borderColor: colors.accent, backgroundColor: colors.purpleSoft },
  filterOptionText: { color: colors.ink, fontSize: 10, flex: 1 },
  filterOptionTextActive: { color: colors.accent, fontWeight: '700' },
  timeRow: { flexDirection: 'row', gap: 8 },
  timePill: { paddingHorizontal: 13, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  timePillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  timeText: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  timeTextActive: { color: '#FFFFFF' },
  filterFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 24, gap: 12 },
  resetButton: { padding: 12 },
  resetText: { color: colors.muted, fontSize: 11, fontWeight: '600' },
  applyButton: { flex: 1, minHeight: 50 },
  profileContent: { paddingBottom: 25 },
  profileCard: { alignItems: 'center', marginHorizontal: spacing.lg, padding: 19, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  profileAvatar: { width: 78, height: 78, borderRadius: 27, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  profileName: { color: colors.ink, fontSize: 17, fontWeight: '700', marginTop: 10 },
  profileLocation: { color: colors.muted, fontSize: 10, marginTop: 4 },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 18, gap: 21 },
  stat: { alignItems: 'center' },
  statValue: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  statLabel: { color: colors.muted, fontSize: 9, marginTop: 3 },
  statDivider: { width: 1, height: 25, backgroundColor: colors.line },
  editProfile: { alignSelf: 'stretch', marginTop: 18, minHeight: 46 },
  profileActions: { width: '100%', flexDirection: 'row', gap: 9, marginTop: 18 },
  followButton: { flex: 1, minHeight: 44 },
  messageButton: { flex: 1, minHeight: 44 },
  profileTabs: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, borderBottomWidth: 1, borderBottomColor: colors.line },
  profileTab: { minWidth: 70, alignItems: 'center', paddingBottom: 10 },
  profileTabText: { color: colors.muted, fontSize: 9, fontWeight: '600' },
  profileTabTextActive: { color: colors.accent, fontWeight: '700' },
  tabUnderline: { position: 'absolute', height: 2, backgroundColor: colors.accent, bottom: 0, left: 3, right: 3 },
  profileSection: { paddingHorizontal: spacing.lg, paddingTop: 19 },
  profileSectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '700', marginTop: 10 },
  profileAbout: { color: colors.muted, fontSize: 11, lineHeight: 18, marginTop: 8 },
  interests: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 10 },
  interest: { paddingHorizontal: 11, paddingVertical: 7, borderRadius: radius.pill, color: colors.accent, backgroundColor: colors.purpleSoft, overflow: 'hidden', fontSize: 9, fontWeight: '600' },
  profileItem: { color: colors.muted, fontSize: 11, lineHeight: 18, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.line },
  notificationContent: { flex: 1, paddingHorizontal: spacing.lg },
  notificationRow: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  notificationAvatar: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  notificationInitial: { fontSize: 14, fontWeight: '700' },
  notificationCopy: { flex: 1 },
  notificationText: { color: colors.muted, fontSize: 10, lineHeight: 15 },
  notificationName: { color: colors.ink, fontWeight: '700' },
  notificationTime: { color: colors.faint, fontSize: 9, marginTop: 4 },
  acceptButton: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: radius.pill, backgroundColor: colors.purpleSoft },
  acceptText: { color: colors.accent, fontSize: 9, fontWeight: '700' },
  inviteSheet: { maxHeight: '88%', backgroundColor: colors.background, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: spacing.lg, paddingTop: 9, paddingBottom: 20 },
  inviteSubtitle: { color: colors.muted, fontSize: 10, marginTop: 5 },
  inviteSearch: { minHeight: 45, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 9, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, marginTop: 16 },
  peopleList: { maxHeight: 335, marginTop: 7 },
  personRow: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  personAvatar: { width: 37, height: 37, borderRadius: 13, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  personAvatarAlt: { backgroundColor: colors.coralSoft },
  personInitial: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  personCopy: { flex: 1 },
  personName: { color: colors.ink, fontSize: 10, fontWeight: '700' },
  personFollowers: { color: colors.muted, fontSize: 8, marginTop: 3 },
  checkbox: { width: 21, height: 21, borderRadius: 7, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  inviteAction: { marginTop: 14, minHeight: 49 },
  shareSheet: { paddingBottom: 25 },
  shareGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  shareItem: { alignItems: 'center', gap: 7 },
  shareIcon: { width: 53, height: 53, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  shareLabel: { color: colors.muted, fontSize: 9 },
  shareDone: { marginTop: 22, minHeight: 48 },
  settingsContent: { paddingBottom: 24 },
  darkPage: { backgroundColor: '#171525' },
  darkSurface: { backgroundColor: '#232136', borderColor: '#34314A' },
  darkText: { color: '#F6F4FC' },
  settingsSection: { color: colors.muted, fontSize: 9, fontWeight: '700', letterSpacing: 0.8, marginTop: 25, marginBottom: 9, marginHorizontal: spacing.lg },
  settingRow: { marginHorizontal: spacing.lg, minHeight: 74, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 11, borderRadius: radius.sm, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  settingIcon: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.goldSoft },
  settingCopy: { flex: 1 },
  settingName: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  settingDescription: { color: colors.muted, fontSize: 9, marginTop: 4 },
  languageCard: { marginHorizontal: spacing.lg, paddingHorizontal: 12, backgroundColor: colors.surface, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line },
  languageRow: { minHeight: 49, flexDirection: 'row', alignItems: 'center', gap: 10 },
  languageBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  languageName: { flex: 1, color: colors.ink, fontSize: 10 },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: colors.accent },
  radioDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent },
  drawerOverlay: { ...StyleSheet.absoluteFillObject, flexDirection: 'row', zIndex: 5, backgroundColor: 'rgba(25,23,42,0.4)' },
  drawerScrim: { flex: 1 },
  drawer: { width: '82%', maxWidth: 330, backgroundColor: colors.background, paddingTop: 48, paddingHorizontal: 18, ...shadow.card },
  drawerProfile: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.line, marginBottom: 10 },
  drawerAvatar: { width: 43, height: 43, borderRadius: 15, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  drawerName: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  drawerEmail: { color: colors.muted, fontSize: 9, marginTop: 4 },
  drawerClose: { marginLeft: 'auto', width: 35, height: 35 },
  drawerItem: { minHeight: 49, flexDirection: 'row', alignItems: 'center', gap: 12 },
  drawerText: { color: colors.ink, flex: 1, fontSize: 11, fontWeight: '500' },
  signOutText: { color: colors.danger },
  drawerNote: { position: 'absolute', bottom: 28, left: 18, right: 18, padding: 15, borderRadius: 14, backgroundColor: colors.purpleSoft },
  drawerNoteText: { color: colors.accent, fontSize: 10, fontWeight: '600' },
  pressed: { opacity: 0.75 },
});
