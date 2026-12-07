import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Minus,
  Plus,
  Share2,
  Ticket,
  UsersRound,
  X,
} from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { EventArtwork, IconButton, PrimaryButton } from '../components/UI';
import { Text } from '../components/Typography';
import { events } from '../data/events';
import { colors, radius, shadow, spacing } from '../theme/tokens';

export default function EventDetailScreen({ event = events[0], onBack, onInvite, onShare }) {
  const [saved, setSaved] = useState(false);
  const [ticketSheetOpen, setTicketSheetOpen] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);
  const [reserved, setReserved] = useState(false);
  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <EventArtwork event={event} style={styles.heroArtwork} iconSize={54} />
          <View style={styles.heroTop}>
            <IconButton icon={ArrowLeft} onPress={onBack} style={styles.heroButton} color="#FFFFFF" />
            <Text style={styles.heroLabel}>EVENT DETAILS</Text>
            <IconButton
              icon={Bookmark}
              onPress={() => setSaved(value => !value)}
              style={styles.heroButton}
              color={saved ? '#F7CB70' : '#FFFFFF'}
            />
          </View>
          <View style={styles.heroShade} />
        </View>
        <View style={styles.detailCard}>
          <View style={styles.topline}>
            <View style={styles.categoryBadge}><Text style={styles.categoryText}>{event.category.toUpperCase()}</Text></View>
            <View style={styles.going}><UsersRound size={15} color={colors.accent} /><Text style={styles.goingText}>{event.attendees} going</Text></View>
          </View>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.subtitle}>{event.subtitle}</Text>
          <View style={styles.infoCard}>
            <InfoRow icon={CalendarDays} title="Date" value={event.date} />
            <InfoRow icon={Clock3} title="Time" value={event.time} />
            <InfoRow icon={MapPin} title="Location" value={event.location} />
          </View>
          <View style={styles.organizer}>
            <View style={styles.organizerAvatar}><UsersRound size={19} color={colors.accent} /></View>
            <View style={styles.organizerCopy}><Text style={styles.organizerName}>Ashraf Sayem</Text><Text style={styles.organizerRole}>Event organizer</Text></View>
            <Pressable onPress={onInvite} style={styles.follow}><Text style={styles.followText}>Invite</Text></Pressable>
          </View>
          <Text style={styles.aboutTitle}>About this event</Text>
          <Text style={styles.aboutText}>Join us for a memorable night of live music, great company and a little something for everyone. Make it a night to remember.</Text>
          <View style={styles.shareRow}>
            <Pressable onPress={onShare} style={styles.shareButton}><Share2 size={16} color={colors.accent} /><Text style={styles.shareText}>Share event</Text></Pressable>
            <View style={styles.priceBlock}><Text style={styles.priceLabel}>TICKETS FROM</Text><Text style={styles.price}>${event.price}</Text></View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.buyBar}>
        <View><Text style={styles.buyLabel}>Starting at</Text><Text style={styles.buyPrice}>${event.price}<Text style={styles.perTicket}> / ticket</Text></Text></View>
        <PrimaryButton title="Get tickets" icon={Ticket} onPress={() => { setReserved(false); setTicketSheetOpen(true); }} style={styles.buyButton} />
      </View>
      {ticketSheetOpen && (
        <View style={styles.ticketOverlay}>
          <Pressable onPress={() => setTicketSheetOpen(false)} style={styles.ticketScrim} />
          <View style={styles.ticketSheet}>
            <View style={styles.sheetTop}>
              <Text style={styles.sheetTitle}>{reserved ? 'You’re all set' : 'Choose your tickets'}</Text>
              <IconButton icon={X} onPress={() => setTicketSheetOpen(false)} style={styles.closeButton} size={18} />
            </View>
            {reserved ? (
              <View style={styles.reserved}>
                <CheckCircle2 size={37} color={colors.teal} />
                <Text style={styles.reservedTitle}>Ticket selection saved</Text>
                <Text style={styles.reservedCopy}>Demo only — no payment was taken.</Text>
              </View>
            ) : (
              <>
                <Text style={styles.sheetEvent}>{event.title}</Text>
                <Text style={styles.sheetMeta}>{event.date} · {event.time}</Text>
                <View style={styles.ticketRow}>
                  <View><Text style={styles.ticketType}>General admission</Text><Text style={styles.ticketPrice}>${event.price} / ticket</Text></View>
                  <View style={styles.quantity}>
                    <Pressable accessibilityRole="button" onPress={() => setTicketCount(count => Math.max(1, count - 1))} style={styles.quantityButton}><Minus size={15} color={colors.accent} /></Pressable>
                    <Text style={styles.quantityText}>{ticketCount}</Text>
                    <Pressable accessibilityRole="button" onPress={() => setTicketCount(count => Math.min(6, count + 1))} style={styles.quantityButton}><Plus size={15} color={colors.accent} /></Pressable>
                  </View>
                </View>
                <Text style={styles.demoNotice}>Demo reservation only. No payment is required.</Text>
              </>
            )}
            <PrimaryButton
              title={reserved ? 'Done' : `Reserve ${ticketCount} · $${ticketCount * event.price}`}
              icon={reserved ? CheckCircle2 : Ticket}
              onPress={() => reserved ? setTicketSheetOpen(false) : setReserved(true)}
              style={styles.reserveButton}
            />
          </View>
        </View>
      )}
    </View>
  );
}

function InfoRow({ icon: Icon, title, value }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}><Icon size={17} color={colors.accent} /></View>
      <View><Text style={styles.infoLabel}>{title}</Text><Text style={styles.infoValue}>{value}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: 18 },
  hero: { height: 255, position: 'relative', backgroundColor: colors.navy },
  heroArtwork: { flex: 1, borderRadius: 0, justifyContent: 'center' },
  heroTop: { position: 'absolute', left: spacing.lg, right: spacing.lg, top: 20, zIndex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: 'rgba(31,26,51,0.38)' },
  heroLabel: { color: '#FFFFFF', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(28,23,47,0.08)' },
  detailCard: { marginTop: -23, paddingHorizontal: spacing.lg, paddingTop: 22, paddingBottom: 15, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, backgroundColor: colors.background },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  categoryBadge: { paddingHorizontal: 10, paddingVertical: 6, backgroundColor: colors.purpleSoft, borderRadius: radius.pill },
  categoryText: { color: colors.accent, fontSize: 8, fontWeight: '700', letterSpacing: 0.6 },
  going: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  goingText: { color: colors.accent, fontSize: 10, fontWeight: '600' },
  title: { color: colors.ink, fontSize: 25, lineHeight: 32, fontWeight: '700', letterSpacing: -0.7, marginTop: 12 },
  subtitle: { color: colors.muted, fontSize: 12, marginTop: 4 },
  infoCard: { paddingHorizontal: 13, marginTop: 18, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  infoRow: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.line },
  infoIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  infoLabel: { color: colors.muted, fontSize: 9 },
  infoValue: { color: colors.ink, fontSize: 11, fontWeight: '600', marginTop: 3 },
  organizer: { minHeight: 70, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.line },
  organizerAvatar: { width: 40, height: 40, borderRadius: 14, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  organizerCopy: { flex: 1, marginLeft: 10 },
  organizerName: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  organizerRole: { color: colors.muted, fontSize: 9, marginTop: 4 },
  follow: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: radius.pill, backgroundColor: colors.purpleSoft },
  followText: { color: colors.accent, fontSize: 10, fontWeight: '700' },
  aboutTitle: { color: colors.ink, fontSize: 15, fontWeight: '700', marginTop: 18 },
  aboutText: { color: colors.muted, fontSize: 11, lineHeight: 18, marginTop: 7 },
  shareRow: { marginTop: 13, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  shareButton: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 8 },
  shareText: { color: colors.accent, fontSize: 10, fontWeight: '600' },
  priceBlock: { alignItems: 'flex-end' },
  priceLabel: { color: colors.muted, fontSize: 8, letterSpacing: 0.5 },
  price: { color: colors.ink, fontSize: 16, fontWeight: '700', marginTop: 2 },
  buyBar: { minHeight: 78, paddingHorizontal: spacing.lg, paddingTop: 10, paddingBottom: 12, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  buyLabel: { color: colors.muted, fontSize: 9 },
  buyPrice: { color: colors.ink, fontSize: 16, fontWeight: '700', marginTop: 2 },
  perTicket: { color: colors.muted, fontSize: 9, fontWeight: '400' },
  buyButton: { minWidth: 156, minHeight: 48, ...shadow.card },
  ticketOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end', zIndex: 5 },
  ticketScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(25,23,42,0.44)' },
  ticketSheet: { backgroundColor: colors.background, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: spacing.lg, paddingTop: 18, paddingBottom: 26 },
  sheetTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  closeButton: { width: 35, height: 35 },
  sheetEvent: { color: colors.ink, fontSize: 14, fontWeight: '700', marginTop: 15 },
  sheetMeta: { color: colors.muted, fontSize: 10, marginTop: 4 },
  ticketRow: { minHeight: 74, marginTop: 16, paddingHorizontal: 12, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ticketType: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  ticketPrice: { color: colors.muted, fontSize: 9, marginTop: 4 },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  quantityButton: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.purpleSoft },
  quantityText: { color: colors.ink, fontSize: 12, fontWeight: '700', minWidth: 12, textAlign: 'center' },
  demoNotice: { color: colors.muted, fontSize: 9, textAlign: 'center', marginTop: 12 },
  reserved: { alignItems: 'center', paddingVertical: 28 },
  reservedTitle: { color: colors.ink, fontSize: 14, fontWeight: '700', marginTop: 12 },
  reservedCopy: { color: colors.muted, fontSize: 10, marginTop: 5 },
  reserveButton: { marginTop: 17 },
});
