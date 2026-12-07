import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { BrandMark, Field, PrimaryButton, ScreenHeader } from '../components/UI';
import { Text } from '../components/Typography';
import { colors, spacing } from '../theme/tokens';

export default function SignUpScreen({ onSignIn, onCreateAccount }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Create account" onBack={onSignIn} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.brand}><BrandMark /></View>
        <Text style={styles.kicker}>JOIN THE GOOD TIMES</Text>
        <Text style={styles.title}>Make your next{'\n'}memory here.</Text>
        <Text style={styles.subtitle}>Create an account to find and save events you love.</Text>
        <Text style={styles.label}>Full name</Text>
        <Field icon={UserRound} value={name} onChangeText={setName} placeholder="Your name" />
        <Text style={styles.label}>Email address</Text>
        <Field icon={Mail} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Text style={styles.label}>Password</Text>
        <Field
          icon={LockKeyhole}
          value={password}
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          trailing={
            <Pressable onPress={() => setShowPassword(value => !value)} hitSlop={8}>
              {showPassword ? <EyeOff size={19} color={colors.muted} /> : <Eye size={19} color={colors.muted} />}
            </Pressable>
          }
        />
        <Text style={styles.label}>Confirm password</Text>
        <Field icon={LockKeyhole} value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Re-enter your password" secureTextEntry autoCapitalize="none" />
        <PrimaryButton
          title="Create account"
          onPress={() => onCreateAccount({ name, email })}
          style={styles.button}
        />
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Pressable onPress={onSignIn}><Text style={styles.link}>Sign in</Text></Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: 26 },
  brand: { alignItems: 'center', marginTop: 6, marginBottom: 25 },
  kicker: { color: colors.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  title: { color: colors.ink, fontSize: 28, lineHeight: 36, fontWeight: '700', letterSpacing: -0.8, marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 7, marginBottom: 10 },
  label: { color: colors.ink, fontSize: 11, fontWeight: '600', marginTop: 14, marginBottom: 8 },
  button: { marginTop: 24 },
  footer: { marginTop: 20, flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: colors.muted, fontSize: 11 },
  link: { color: colors.accent, fontSize: 11, fontWeight: '700' },
});
