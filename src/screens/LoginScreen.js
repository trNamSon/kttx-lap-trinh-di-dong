import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';
import { BrandMark, Field, PrimaryButton } from '../components/UI';
import { Text } from '../components/Typography';
import { colors, spacing } from '../theme/tokens';

export default function LoginScreen({ onSignUp, onForgot, onSignIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.top}><BrandMark /></View>
      <Text style={styles.kicker}>WELCOME BACK</Text>
      <Text style={styles.title}>Good to see you{'\n'}again.</Text>
      <Text style={styles.subtitle}>Sign in to pick up where the good times left off.</Text>
      <View style={styles.form}>
        <Text style={styles.label}>Email address</Text>
        <Field icon={Mail} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Text style={styles.label}>Password</Text>
        <Field
          icon={LockKeyhole}
          value={password}
          onChangeText={setPassword}
          placeholder="Your password"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          trailing={
            <Pressable accessibilityRole="button" onPress={() => setShowPassword(value => !value)} hitSlop={8}>
              {showPassword ? <EyeOff size={19} color={colors.muted} /> : <Eye size={19} color={colors.muted} />}
            </Pressable>
          }
        />
        <Pressable onPress={onForgot} style={styles.forgot}><Text style={styles.forgotText}>Forgot password?</Text></Pressable>
        <PrimaryButton title="Sign in" onPress={onSignIn} style={styles.signIn} />
      </View>
      <View style={styles.divider}><View style={styles.rule} /><Text style={styles.or}>OR CONTINUE WITH</Text><View style={styles.rule} /></View>
      <View style={styles.socialRow}>
        <Pressable onPress={onSignIn} style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}>
          <Text style={styles.socialG}>G</Text><Text style={styles.socialText}>Google</Text>
        </Pressable>
        <Pressable onPress={onSignIn} style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}>
          <ShieldCheck size={18} color={colors.accent} /><Text style={styles.socialText}>Facebook</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>New to ventihub? </Text>
        <Pressable onPress={onSignUp}><Text style={styles.link}>Create account</Text></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingTop: 22 },
  top: { alignItems: 'center', marginBottom: 28 },
  kicker: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: colors.ink, fontSize: 29, lineHeight: 37, fontWeight: '700', letterSpacing: -0.8, marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 8 },
  form: { marginTop: 24 },
  label: { color: colors.ink, fontSize: 11, fontWeight: '600', marginBottom: 8, marginTop: 14 },
  forgot: { alignSelf: 'flex-end', paddingVertical: 12 },
  forgotText: { color: colors.accent, fontSize: 11, fontWeight: '600' },
  signIn: { marginTop: 9 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 24 },
  rule: { flex: 1, height: 1, backgroundColor: colors.line },
  or: { color: colors.faint, fontSize: 8, fontWeight: '700', letterSpacing: 0.6 },
  socialRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  socialButton: { minHeight: 50, flex: 1, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  socialG: { color: '#4285F4', fontSize: 17, fontWeight: '700' },
  socialText: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  footer: { marginTop: 'auto', marginBottom: 26, flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: colors.muted, fontSize: 11 },
  link: { color: colors.accent, fontSize: 11, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
