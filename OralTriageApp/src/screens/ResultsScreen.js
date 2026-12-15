
import React from 'react';
import { Text, StyleSheet, View, Alert } from 'react-native';

import {
  COLORS,
  Screen,
  Heading,
  Card,
  Button,
} from '../components/UI';

export default function ResultsScreen({ navigation }) {
  return (
    <Screen>
      <Heading
        title="Screening Summary"
        subtitle="Review the screening information below."
      />

      <Card style={styles.demoCard}>
        <Text style={styles.demoLabel}>DEMO RESULT</Text>
        <Text style={styles.demoTitle}>Assessment not performed</Text>
        <Text style={styles.demoText}>
          This is sample interface content. No patient assessment or AI
          prediction has been performed.
        </Text>
      </Card>

      <Text style={styles.sectionTitle}>Screening Information</Text>

      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>Patient ID</Text>
          <Text style={styles.value}>DEMO-001</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Questionnaire</Text>
          <Text style={styles.value}>Demo answers</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Image assessment</Text>
          <Text style={styles.value}>Pending</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>AI model</Text>
          <Text style={styles.value}>Not integrated</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Next Steps</Text>

      <Card style={styles.referralCard}>
        <Text style={styles.referralTitle}>Clinical evaluation</Text>
        <Text style={styles.referralText}>
          Concerning oral findings or persistent symptoms should be evaluated
          by a qualified healthcare professional. This app does not diagnose
          oral cancer.
        </Text>
      </Card>

      <Button
        title="SAVE DEMO SUMMARY"
        onPress={() => Alert.alert('Demo', 'Saving will be implemented later.')}
      />

      <Button
        title="VIEW SCREENING HISTORY"
        secondary
        onPress={() => navigation.navigate('History')}
      />

      <Button
        title="BACK TO DASHBOARD"
        secondary
        onPress={() => navigation.navigate('Dashboard')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  demoCard: {
    backgroundColor: '#EAF3F4',
    borderColor: '#B7D7DA',
  },
  demoLabel: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1,
  },
  demoTitle: {
    color: COLORS.dark,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 10,
  },
  demoText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  sectionTitle: {
    color: COLORS.dark,
    fontWeight: '800',
    fontSize: 18,
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
    flex: 1,
  },
  value: {
    color: COLORS.dark,
    fontWeight: '700',
    fontSize: 12,
    flex: 1,
    textAlign: 'right',
  },
  referralCard: {
    backgroundColor: '#FFF7E9',
    borderColor: '#F0D9B2',
  },
  referralTitle: {
    color: '#95601F',
    fontWeight: '800',
    fontSize: 16,
  },
  referralText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
});
