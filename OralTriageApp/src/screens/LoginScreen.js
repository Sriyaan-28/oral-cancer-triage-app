
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import { COLORS, Button } from '../components/UI';

export default function LoginScreen({ navigation }) {
  const [workerId, setWorkerId] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoIcon}>✚</Text>
      </View>

      <Text style={styles.appName}>OralCare</Text>
      <Text style={styles.tagline}>Oral Health Screening Assistant</Text>

      <View style={styles.form}>
        <Text style={styles.welcome}>Welcome back!</Text>
        <Text style={styles.description}>
          Sign in to continue your screening activities.
        </Text>

        <Text style={styles.label}>ASHA Worker ID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your worker ID"
          value={workerId}
          onChangeText={setWorkerId}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => Alert.alert('Demo', 'Password recovery will be added later.')}
        >
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        <Button
          title="LOGIN"
          onPress={() => navigation.replace('Dashboard')}
        />

        <Text style={styles.note}>
          Demo mode: You can enter any details to continue.
        </Text>
      </View>

      <Text style={styles.footer}>
        Supporting early identification and timely referral
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  logoIcon: {
    color: 'white',
    fontSize: 40,
  },
  appName: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.dark,
    marginTop: 13,
  },
  tagline: {
    textAlign: 'center',
    color: COLORS.muted,
    marginTop: 5,
    marginBottom: 30,
  },
  form: {
    backgroundColor: 'white',
    padding: 21,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  welcome: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.dark,
  },
  description: {
    color: COLORS.muted,
    marginTop: 7,
    marginBottom: 22,
    lineHeight: 20,
  },
  label: {
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 7,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    padding: 14,
    marginBottom: 17,
    color: COLORS.text,
  },
  forgot: {
    color: COLORS.primary,
    textAlign: 'right',
    fontWeight: '600',
    marginBottom: 5,
  },
  note: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 11,
    marginTop: 13,
  },
  footer: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 25,
  },
});
