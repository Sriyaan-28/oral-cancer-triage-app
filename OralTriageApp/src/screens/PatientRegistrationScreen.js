
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import {
  COLORS,
  Screen,
  Heading,
  Field,
  Button,
  Choice,
  BackButton,
} from '../components/UI';

export default function PatientRegistrationScreen({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Female');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  return (
    <Screen>
      <BackButton onPress={() => navigation.goBack()} />

      <Heading
        title="Patient Registration"
        subtitle="Enter the patient's basic details before starting screening."
      />

      <Field label="Patient Name" value={name} onChangeText={setName} />
      <Field
        label="Age"
        placeholder="Enter age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Gender</Text>
      <View style={styles.row}>
        {['Female', 'Male', 'Other'].map(item => (
          <View key={item} style={styles.choiceWrap}>
            <Choice
              title={item}
              selected={gender === item}
              onPress={() => setGender(item)}
            />
          </View>
        ))}
      </View>

      <Field
        label="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Field
        label="Village / Location"
        value={location}
        onChangeText={setLocation}
      />

      <Field
        label="Additional Notes"
        placeholder="Optional patient notes"
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <Button
        title="CONTINUE TO IMAGE CAPTURE"
        onPress={() => navigation.navigate('ImageCapture')}
      />

      <Text style={styles.note}>
        Demo only: Patient information is not saved.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: 9,
  },
  row: {
    flexDirection: 'row',
    gap: 7,
  },
  choiceWrap: {
    flex: 1,
  },
  note: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 11,
    marginTop: 13,
  },
});
