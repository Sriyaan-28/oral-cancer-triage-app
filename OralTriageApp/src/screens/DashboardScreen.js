
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS, Screen, Heading, Card, Button } from '../components/UI';

export default function DashboardScreen({ navigation }) {
  return (
    <Screen>
      <View style={styles.top}>
        <View>
          <Text style={styles.small}>ASHA WORKER PORTAL</Text>
          <Text style={styles.welcome}>Hello, ASHA Worker 👋</Text>
          <Text style={styles.subtitle}>Welcome to your screening dashboard.</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Heading
        title="Your Overview"
        subtitle="A quick look at your screening activities."
      />

      <View style={styles.stats}>
        <Card style={styles.statCard}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Patients</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statNumber}>18</Text>
          <Text style={styles.statLabel}>Screenings</Text>
        </Card>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={() => navigation.navigate('PatientRegistration')}
      >
        <Text style={styles.actionIcon}>＋</Text>
        <View style={styles.actionInfo}>
          <Text style={styles.actionTitle}>Register New Patient</Text>
          <Text style={styles.actionDescription}>Add patient information.</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={() => navigation.navigate('ImageCapture')}
      >
        <Text style={styles.actionIcon}>📷</Text>
        <View style={styles.actionInfo}>
          <Text style={styles.actionTitle}>Start Screening</Text>
          <Text style={styles.actionDescription}>Capture or upload an oral image.</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.actionIcon}>📋</Text>
        <View style={styles.actionInfo}>
          <Text style={styles.actionTitle}>Screening History</Text>
          <Text style={styles.actionDescription}>View previous demo records.</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <Card style={styles.tip}>
        <Text style={styles.tipTitle}>Screening reminder</Text>
        <Text style={styles.tipText}>
          Record patient information carefully and refer concerning findings
          to a qualified healthcare professional.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 12,
  },
  small: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  welcome: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.dark,
    marginTop: 7,
  },
  subtitle: {
    color: COLORS.muted,
    marginTop: 5,
    fontSize: 12,
  },
  logout: {
    color: COLORS.red,
    fontWeight: '700',
    padding: 7,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 29,
    color: COLORS.primary,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.muted,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.dark,
    marginVertical: 13,
  },
  actionCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionIcon: {
    fontSize: 25,
    marginRight: 13,
    color: COLORS.primary,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontWeight: '700',
    color: COLORS.dark,
    fontSize: 15,
  },
  actionDescription: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    fontSize: 27,
    color: COLORS.primary,
  },
  tip: {
    backgroundColor: COLORS.light,
    borderColor: COLORS.light,
    marginTop: 8,
  },
  tipTitle: {
    color: COLORS.dark,
    fontWeight: '800',
    marginBottom: 6,
  },
  tipText: {
    color: COLORS.dark,
    fontSize: 13,
    lineHeight: 20,
  },
});
