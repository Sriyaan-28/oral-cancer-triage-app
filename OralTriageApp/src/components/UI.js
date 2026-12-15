
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export const COLORS = {
  primary: '#087F8C',
  dark: '#164E59',
  background: '#F3F8F9',
  white: '#FFFFFF',
  text: '#19343A',
  muted: '#71858A',
  border: '#DCE8EA',
  light: '#E5F3F4',
  green: '#23845B',
  orange: '#D58A32',
  red: '#C65353',
};

export function Screen({ children }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

export function Heading({ title, subtitle }) {
  return (
    <View style={styles.heading}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function Button({ title, onPress, secondary = false }) {
  return (
    <TouchableOpacity
      style={[styles.button, secondary && styles.secondaryButton]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function Field({ label, placeholder, value, onChangeText, multiline = false, keyboardType = 'default' }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline]}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        placeholderTextColor="#9AAEB2"
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        keyboardType={keyboardType}
      />
    </View>
  );
}

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Choice({ title, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.choice, selected && styles.selectedChoice]}
    >
      <Text style={[styles.choiceText, selected && styles.selectedChoiceText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function BackButton({ onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.backButton}>
      <Text style={styles.backText}>‹  Back</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  heading: {
    marginTop: 12,
    marginBottom: 22,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.dark,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 7,
    lineHeight: 21,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 14,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryButton: {
    backgroundColor: COLORS.light,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  secondaryText: {
    color: COLORS.primary,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    color: COLORS.text,
    fontWeight: '600',
    marginBottom: 7,
    fontSize: 13,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.text,
  },
  multiline: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  choice: {
    padding: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    marginBottom: 9,
  },
  selectedChoice: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.light,
  },
  choiceText: {
    color: COLORS.text,
    fontWeight: '500',
  },
  selectedChoiceText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  backText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },
});
