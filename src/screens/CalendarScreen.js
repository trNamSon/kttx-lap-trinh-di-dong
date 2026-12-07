import { ArrowRight, ChevronLeft, ChevronRight, Circle } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { PrimaryButton, ScreenHeader } from '../components/UI';
import { Text } from '../components/Typography';
import { colors, radius, spacing } from '../theme/tokens';

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const calendarDays = [
  null, null, 1, 2, 3, 4, 5,
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31, null, null,
];

export default function CalendarScreen({ onNext, onBack, onDetail }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenHeader title="Your calendar" onBack={onBack} />
      <Text style={styles.overline}>PLAN AHEAD</Text>
      <Text style={styles.title}>A date with{'\n'}something memorable.</Text>
      <Text style={styles.subtitle}>Keep your plans together and never miss a moment.</Text>
      <View style={styles.calendarCard}>
        <View style={styles.monthRow}>
          <Text style={styles.month}>December 2026</Text>
          <View style={styles.monthActions}>
            <Pressable style={styles.monthButton}><ChevronLeft size={17} color={colors.ink} /></Pressable>
            <Pressable style={styles.monthButton}><ChevronRight size={17} color={colors.ink} /></Pressable>
          </View>
        </View>
        <View style={styles.grid}>
          {weekdays.map((day, i) => <Text key={`${day}-${i}`} style={styles.weekday}>{day}</Text>)}
          {calendarDays.map((day, index) => {
            const marked = [10, 14, 18, 24].includes(day);
            const selected = day === 10;
            return (
              <Pressable key={`${day}-${index}`} style={[styles.day, selected && styles.selectedDay]}>
                {day ? <Text style={[styles.dayText, selected && styles.selectedDayText]}>{day}</Text> : null}
                {marked && !selected ? <Circle size={4} fill={colors.accent} color={colors.accent} style={styles.dayDot} /> : null}
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={styles.upcomingHeading}>
        <Text style={styles.upcomingTitle}>On your calendar</Text>
        <Text style={styles.upcomingCount}>2 events</Text>
      </View>
      <Pressable onPress={onDetail} style={({ pressed }) => [styles.eventRow, pressed && styles.pressed]}>
        <View style={[styles.eventIcon, { backgroundColor: colors.purpleSoft }]}>
          <Text style={styles.eventDate}>10</Text>
          <Text style={styles.eventMonth}>DEC</Text>
        </View>
        <View style={styles.eventCopy}>
          <Text style={styles.eventName}>International Jazz Day</Text>
          <Text style={styles.eventMeta}>7:00 PM · The Grand Hall</Text>
        </View>
        <ArrowRight size={17} color={colors.muted} />
      </Pressable>
      <Pressable onPress={onDetail} style={({ pressed }) => [styles.eventRow, pressed && styles.pressed]}>
        <View style={[styles.eventIcon, { backgroundColor: colors.coralSoft }]}>
          <Text style={[styles.eventDate, { color: colors.coral }]}>14</Text>
          <Text style={[styles.eventMonth, { color: colors.coral }]}>DEC</Text>
        </View>
        <View style={styles.eventCopy}>
          <Text style={styles.eventName}>Summer Sounds Festival</Text>
          <Text style={styles.eventMeta}>6:30 PM · Pier 36</Text>
        </View>
        <ArrowRight size={17} color={colors.muted} />
      </Pressable>
      <PrimaryButton title="Continue exploring" onPress={onNext} style={styles.continueButton} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 26 },
  overline: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.2, marginTop: 20, marginHorizontal: spacing.lg },
  title: { color: colors.ink, fontSize: 29, lineHeight: 37, fontWeight: '700', letterSpacing: -0.8, marginTop: 8, marginHorizontal: spacing.lg },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 8, marginHorizontal: spacing.lg },
  calendarCard: { marginHorizontal: spacing.lg, marginTop: 20, padding: 17, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 17 },
  month: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  monthActions: { flexDirection: 'row', gap: 8 },
  monthButton: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  weekday: { width: '14.285%', textAlign: 'center', color: colors.faint, fontSize: 10, fontWeight: '600', marginBottom: 10 },
  day: { width: '14.285%', height: 38, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  dayText: { color: colors.ink, fontSize: 12 },
  selectedDay: { backgroundColor: colors.accent, borderRadius: 13 },
  selectedDayText: { color: '#FFFFFF', fontWeight: '700' },
  dayDot: { position: 'absolute', bottom: 2 },
  upcomingHeading: { marginHorizontal: spacing.lg, marginTop: 25, marginBottom: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  upcomingTitle: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  upcomingCount: { color: colors.muted, fontSize: 11 },
  eventRow: { minHeight: 76, flexDirection: 'row', alignItems: 'center', marginHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 12 },
  eventIcon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  eventDate: { color: colors.accent, fontSize: 16, fontWeight: '700' },
  eventMonth: { color: colors.accent, fontSize: 8, fontWeight: '700', marginTop: 1 },
  eventCopy: { flex: 1 },
  eventName: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  eventMeta: { color: colors.muted, fontSize: 10, marginTop: 5 },
  continueButton: { marginHorizontal: spacing.lg, marginTop: 20 },
  pressed: { opacity: 0.75 },
});
