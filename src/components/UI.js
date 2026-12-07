import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Text, TextInput } from './Typography';
import { colors, radius, shadow, spacing } from '../theme/tokens';

export function Page({ children, style, contentStyle, scroll = false }) {
  const Container = scroll ? ScrollView : View;
  return (
    <View style={[styles.page, style]}>
      <Container
        style={styles.container}
        contentContainerStyle={[scroll && styles.scrollContent, contentStyle]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </Container>
    </View>
  );
}

export function BrandMark({ compact = false }) {
  return (
    <View style={styles.brand}>
      <View style={[styles.brandIcon, compact && styles.brandIconCompact]}>
        <CalendarDays size={compact ? 17 : 20} color="#FFFFFF" strokeWidth={2.2} />
      </View>
      <Text style={[styles.brandName, compact && styles.brandNameCompact]}>
        venti<Text style={styles.brandAccent}>hub</Text>
      </Text>
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  icon: Icon = ArrowRight,
  variant = 'primary',
  style,
  disabled = false,
}) {
  const secondary = variant === 'secondary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>
        {title}
      </Text>
      {Icon && (
        <View style={[styles.buttonIcon, secondary && styles.buttonIconSecondary]}>
          <Icon size={17} color={secondary ? colors.accent : '#FFFFFF'} />
        </View>
      )}
    </Pressable>
  );
}

export function IconButton({ icon: Icon, onPress, style, color = colors.ink, size = 20 }) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed, style]}
    >
      <Icon size={size} color={color} strokeWidth={2} />
    </Pressable>
  );
}

export function ScreenHeader({ title, onBack, rightIcon: RightIcon, onRightPress, darkMode = false }) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <IconButton icon={ArrowLeft} onPress={onBack} style={[styles.headerSide, darkMode && styles.darkHeaderButton]} color={darkMode ? '#F6F4FC' : colors.ink} />
      ) : (
        <View style={styles.headerSide} />
      )}
      <Text style={[styles.headerTitle, darkMode && styles.darkHeaderTitle]}>{title}</Text>
      {RightIcon ? (
        <IconButton
          icon={RightIcon}
          onPress={onRightPress}
          style={[styles.headerSide, darkMode && styles.darkHeaderButton]}
          color={darkMode ? '#F6F4FC' : colors.ink}
        />
      ) : (
        <View style={styles.headerSide} />
      )}
    </View>
  );
}

export function Field({
  icon: Icon,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'sentences',
  trailing,
  onSubmitEditing,
  returnKeyType,
}) {
  return (
    <View style={styles.field}>
      {Icon && <Icon size={19} color={colors.muted} strokeWidth={1.8} />}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
        style={styles.input}
      />
      {trailing}
    </View>
  );
}

export function SectionHeading({ title, action = 'See all', onPress }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {!!onPress && (
        <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function CategoryPill({ category, selected = false, onPress }) {
  const Icon = category.icon;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.categoryPill,
        selected && styles.categorySelected,
        !selected && { backgroundColor: colors.surface },
      ]}
    >
      <Icon size={15} color={selected ? '#FFFFFF' : category.color} />
      <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
        {category.label}
      </Text>
    </Pressable>
  );
}

export function EventArtwork({ event, style, iconSize = 34 }) {
  const Icon = event.icon;
  return (
    <View style={[styles.artwork, { backgroundColor: event.color }, style]}>
      <View style={[styles.artworkGlow, { backgroundColor: event.accent }]} />
      <View style={styles.artworkIcon}>
        <Icon size={iconSize} color={event.accent} strokeWidth={1.8} />
      </View>
      <View style={styles.artworkMeta}>
        <Text style={[styles.artworkDate, { color: event.accent }]}>{event.date}</Text>
        <Text numberOfLines={1} style={styles.artworkCategory}>{event.category}</Text>
      </View>
    </View>
  );
}

export function EventCard({ event, onPress, compact = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.eventCard,
        compact && styles.eventCardCompact,
        pressed && styles.pressed,
      ]}
    >
      <EventArtwork event={event} style={styles.cardArtwork} iconSize={32} />
      <Text numberOfLines={1} style={styles.cardTitle}>{event.title}</Text>
      <View style={styles.cardMeta}>
        <MapPin size={13} color={colors.muted} />
        <Text numberOfLines={1} style={styles.cardLocation}>{event.location}</Text>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.cardPrice}>${event.price}<Text style={styles.cardPriceUnit}> / person</Text></Text>
        <Text style={styles.cardGoing}>{event.attendees} going</Text>
      </View>
    </Pressable>
  );
}

export function SearchField({ value, onChangeText, placeholder = 'Search events' }) {
  return (
    <View style={styles.searchField}>
      <Search size={19} color={colors.muted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        style={styles.input}
        returnKeyType="search"
      />
      <View style={styles.searchDivider} />
      <SlidersHorizontal size={19} color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  scrollContent: { paddingBottom: 28 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandIcon: {
    width: 38, height: 38, borderRadius: 13, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  brandIconCompact: { width: 31, height: 31, borderRadius: 11 },
  brandName: { color: colors.ink, fontSize: 21, fontWeight: '700', letterSpacing: -0.8 },
  brandNameCompact: { fontSize: 18 },
  brandAccent: { color: colors.accent },
  button: {
    minHeight: 56, borderRadius: radius.md, paddingHorizontal: spacing.md,
    backgroundColor: colors.accent, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', position: 'relative', ...shadow.card,
  },
  buttonSecondary: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line,
    elevation: 0, shadowOpacity: 0,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  buttonTextSecondary: { color: colors.accent },
  buttonIcon: {
    position: 'absolute', right: 12, width: 34, height: 34, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center',
  },
  buttonIconSecondary: { backgroundColor: colors.purpleSoft },
  iconButton: {
    width: 44, height: 44, borderRadius: 15, alignItems: 'center',
    justifyContent: 'center', backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.78 },
  header: {
    height: 58, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: spacing.lg,
  },
  headerSide: { width: 44 },
  headerTitle: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  darkHeaderButton: { backgroundColor: '#232136' },
  darkHeaderTitle: { color: '#F6F4FC' },
  field: {
    minHeight: 58, borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm,
    paddingHorizontal: spacing.md, backgroundColor: colors.surface,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  input: { flex: 1, color: colors.ink, fontSize: 14, paddingVertical: 0 },
  sectionHeading: {
    minHeight: 44, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  sectionAction: { color: colors.accent, fontSize: 13, fontWeight: '600' },
  categoryPill: {
    minHeight: 38, paddingHorizontal: 13, borderRadius: radius.pill,
    flexDirection: 'row', alignItems: 'center', gap: 7,
    borderWidth: 1, borderColor: colors.line,
  },
  categorySelected: { backgroundColor: colors.accent, borderColor: colors.accent },
  categoryText: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  categoryTextSelected: { color: '#FFFFFF' },
  artwork: {
    minHeight: 160, borderRadius: radius.sm, overflow: 'hidden',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  artworkGlow: {
    position: 'absolute', width: 110, height: 110, borderRadius: 55,
    opacity: 0.1, right: -12, top: -25,
  },
  artworkIcon: {
    width: 68, height: 68, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.72)',
    alignItems: 'center', justifyContent: 'center',
  },
  artworkMeta: {
    position: 'absolute', left: 12, right: 12, bottom: 11,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  artworkDate: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  artworkCategory: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  eventCard: {
    width: 264, padding: 10, backgroundColor: colors.surface,
    borderRadius: radius.md, ...shadow.card,
  },
  eventCardCompact: { width: '100%' },
  cardArtwork: { minHeight: 148 },
  cardTitle: { color: colors.ink, fontSize: 15, fontWeight: '700', marginTop: 12 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 7 },
  cardLocation: { color: colors.muted, fontSize: 11, flex: 1 },
  cardFooter: {
    borderTopWidth: 1, borderTopColor: colors.line, marginTop: 12,
    paddingTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  cardPrice: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  cardPriceUnit: { color: colors.muted, fontSize: 10, fontWeight: '400' },
  cardGoing: { color: colors.muted, fontSize: 10 },
  searchField: {
    minHeight: 56, paddingHorizontal: spacing.md, borderRadius: radius.sm,
    backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center',
    gap: 11, borderWidth: 1, borderColor: colors.line,
  },
  searchDivider: { height: 24, width: 1, backgroundColor: colors.line },
});
