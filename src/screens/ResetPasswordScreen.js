import { useState } from 'react';
import { Mail, Send } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Field, PrimaryButton, ScreenHeader } from '../components/UI';
import { Text } from '../components/Typography';
import { colors, spacing } from '../theme/tokens';

export default function ResetPasswordScreen({ onBack }) {
  const [email, setEmail] = useState('abc@email.com');
  const [sent, setSent] = useState(false);
  return (
    <View style={styles.screen}>
      <ScreenHeader title="Reset password" onBack={onBack} />
      <View style={styles.content}>
        <View style={styles.icon}><Send size={27} color={colors.accent} strokeWidth={1.8} /></View>
        <Text style={styles.kicker}>ACCOUNT RECOVERY</Text>
        <Text style={styles.title}>{sent ? 'Check your inbox.' : 'Forgot your\npassword?'}</Text>
        <Text style={styles.subtitle}>
          {sent
            ? `If an account exists for ${email}, you'll receive a link to reset your password.`
            : 'No worries. Enter the email linked to your account and we’ll send you a reset link.'}
        </Text>
        {!sent && (
          <>
            <Text style={styles.label}>Email address</Text>
            <Field icon={Mail} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
            <PrimaryButton title="Send reset link" onPress={() => setSent(true)} style={styles.button} />
          </>
        )}
        {sent && <Pressable onPress={() => setSent(false)} style={styles.tryAgain}><Text style={styles.tryAgainText}>Try a different email</Text></Pressable>}
        <Pressable onPress={onBack} style={styles.return}><Text style={styles.returnText}>Back to sign in</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: 35 },
  icon: { width: 64, height: 64, borderRadius: 22, backgroundColor: colors.purpleSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 26 },
  kicker: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  title: { color: colors.ink, fontSize: 29, lineHeight: 38, fontWeight: '700', letterSpacing: -0.8, marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 9, maxWidth: 310 },
  label: { color: colors.ink, fontSize: 11, fontWeight: '600', marginTop: 25, marginBottom: 8 },
  button: { marginTop: 18 },
  tryAgain: { alignSelf: 'center', padding: 18 },
  tryAgainText: { color: colors.accent, fontSize: 12, fontWeight: '600' },
  return: { alignSelf: 'center', padding: 16, marginTop: 12 },
  returnText: { color: colors.muted, fontSize: 12, fontWeight: '600' },
});
