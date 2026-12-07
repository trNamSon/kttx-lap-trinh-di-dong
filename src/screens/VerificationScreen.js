import { useEffect, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { PrimaryButton, ScreenHeader } from '../components/UI';
import { Text, TextInput } from '../components/Typography';
import { colors, radius, spacing } from '../theme/tokens';

export default function VerificationScreen({ onBack, onContinue }) {
  const [code, setCode] = useState(['4', '4', '', '']);
  const [seconds, setSeconds] = useState(20);
  useEffect(() => {
    if (seconds <= 0) return undefined;
    const timer = setTimeout(() => setSeconds(value => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  const updateCode = (index, value) => {
    setCode(current => current.map((digit, i) => i === index ? value.slice(-1) : digit));
  };
  return (
    <View style={styles.screen}>
      <ScreenHeader title="Verify your email" onBack={onBack} />
      <View style={styles.content}>
        <View style={styles.illustration}><ShieldCheck size={37} color={colors.accent} strokeWidth={1.6} /></View>
        <Text style={styles.kicker}>ONE LAST STEP</Text>
        <Text style={styles.title}>Check your{'\n'}inbox.</Text>
        <Text style={styles.subtitle}>Enter the 4-digit verification code we sent to your email address.</Text>
        <View style={styles.codeRow}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              value={digit}
              onChangeText={value => updateCode(index, value)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
              style={[styles.codeInput, digit && styles.codeFilled]}
            />
          ))}
        </View>
        <PrimaryButton title="Verify and continue" onPress={onContinue} style={styles.button} />
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn&apos;t get the email? </Text>
          <Pressable onPress={() => setSeconds(20)} disabled={seconds > 0}>
            <Text style={[styles.resendLink, seconds > 0 && styles.resendDisabled]}>
              {seconds > 0 ? `Resend in 0:${String(seconds).padStart(2, '0')}` : 'Resend code'}
            </Text>
          </Pressable>
        </View>
        <View style={styles.safeNote}><CheckCircle2 size={15} color={colors.teal} /><Text style={styles.safeText}>Your information stays private and secure.</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: 32 },
  illustration: { width: 72, height: 72, borderRadius: 24, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  kicker: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  title: { color: colors.ink, fontSize: 30, lineHeight: 38, fontWeight: '700', letterSpacing: -0.8, marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 8, maxWidth: 300 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 25 },
  codeInput: { flex: 1, height: 58, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, color: colors.ink, fontSize: 20, fontWeight: '700' },
  codeFilled: { borderColor: colors.accent, backgroundColor: colors.purpleSoft },
  button: { marginTop: 22 },
  resendRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 19 },
  resendText: { color: colors.muted, fontSize: 11 },
  resendLink: { color: colors.accent, fontSize: 11, fontWeight: '700' },
  resendDisabled: { color: colors.faint },
  safeNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 38 },
  safeText: { color: colors.muted, fontSize: 10 },
});
