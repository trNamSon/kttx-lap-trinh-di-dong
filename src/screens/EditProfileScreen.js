import { useState } from 'react';
import { Mail, MapPin, UserRound } from 'lucide-react-native';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Field, PrimaryButton, ScreenHeader } from '../components/UI';
import { Text, TextInput } from '../components/Typography';
import { colors, radius, spacing } from '../theme/tokens';

export default function EditProfileScreen({ profile, onCancel, onSave }) {
  const [form, setForm] = useState({ ...profile });
  const updateField = (field, value) => {
    setForm(current => ({ ...current, [field]: value }));
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Edit profile" onBack={onCancel} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatar}>
          <UserRound size={32} color={colors.accent} />
        </View>
        <Text style={styles.heading}>Your profile, your way.</Text>
        <Text style={styles.subtitle}>Update the details people see on your profile.</Text>

        <Text style={styles.label}>Full name</Text>
        <Field
          icon={UserRound}
          value={form.name}
          onChangeText={value => updateField('name', value)}
          placeholder="Your name"
        />

        <Text style={styles.label}>Email address</Text>
        <Field
          icon={Mail}
          value={form.email}
          onChangeText={value => updateField('email', value)}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Location</Text>
        <Field
          icon={MapPin}
          value={form.location}
          onChangeText={value => updateField('location', value)}
          placeholder="Your city"
        />

        <Text style={styles.label}>About me</Text>
        <TextInput
          value={form.about}
          onChangeText={value => updateField('about', value)}
          placeholder="Tell people a little about yourself"
          placeholderTextColor={colors.faint}
          multiline
          textAlignVertical="top"
          style={styles.bioInput}
        />

        <PrimaryButton title="Save changes" onPress={() => onSave(form)} style={styles.saveButton} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: 30 },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 26,
    backgroundColor: colors.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 16,
  },
  heading: { color: colors.ink, fontSize: 20, fontWeight: '700', textAlign: 'center', marginTop: 15 },
  subtitle: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 5, marginBottom: 14 },
  label: { color: colors.ink, fontSize: 11, fontWeight: '600', marginTop: 14, marginBottom: 8 },
  bioInput: {
    minHeight: 112,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    color: colors.ink,
    fontSize: 13,
    padding: 14,
  },
  saveButton: { marginTop: 23 },
});
