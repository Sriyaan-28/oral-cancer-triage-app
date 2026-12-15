
import React from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';

import {
  COLORS,
  Screen,
  Heading,
  Card,
  BackButton,
} from '../components/UI';

const demoRecords = [
  {
    id: 'DEMO-001',
    name: 'Sample Patient One',
    date: '15 December 2026',
    status: 'Demo record',
  },
  {
    id: 'DEMO-002',
    name: 'Sample Patient Two',
    date: '14 December 2026',
    status: 'Demo record',
  },
  {
    id: 'DEMO-003',
    name: 'Sample Patient Three',
    date: '12 December 2026',
    status: 'Demo record',
  },
];

export default function HistoryScreen({ navigation }) {
  return (
    <Screen>
      <BackButton onPress={() => navigation.goBack()} />

      <Heading
        title="Screening History"
        subtitle="Previously recorded demonstration entries."
      />

      {demoRecords.map(record => (
        <Card key={record.id}>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {record.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{record.name}</Text>
              <Text style={styles.id}>{record.id}</Text>
              <Text style={styles.date}>{record.date}</Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>{record.status}</Text>
            </View>
          </View>
        </Card>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PatientRegistration')}
      >
        <Text style={styles.buttonText}>＋ Register Another Patient</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 18,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: COLORS.dark,
    fontWeight: '800',
    fontSize: 14,
  },
  id: {
    color: COLORS.primary,
    fontSize: 11,
    marginTop: 4,
  },
  date: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },
  badge: {
    backgroundColor: COLORS.light,
    borderRadius: 8,
    padding: 7,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: '700',
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: '800',
  },
});

