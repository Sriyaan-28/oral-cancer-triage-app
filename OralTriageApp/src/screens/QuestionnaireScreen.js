
import React, { useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';

import {
  COLORS,
  Screen,
  Heading,
  Card,
  Choice,
  Button,
  BackButton,
} from '../components/UI';

const questions = [
  {
    title: '1. Does the patient use tobacco or gutkha?',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    title: '2. How frequently does the patient use tobacco?',
    options: ['Daily', 'Occasionally', 'Never'],
  },
  {
    title: '3. Does the patient have a mouth ulcer that is not healing?',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    title: '4. Is there a white or red patch inside the mouth?',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    title: '5. Does the patient have difficulty swallowing or opening the mouth?',
    options: ['Yes', 'No', 'Not sure'],
  },
];

export default function QuestionnaireScreen({ navigation }) {
  const [answers, setAnswers] = useState({});

  const selectAnswer = (index, answer) => {
    setAnswers(previous => ({
      ...previous,
      [index]: answer,
    }));
  };

  return (
    <Screen>
      <BackButton onPress={() => navigation.goBack()} />

      <Heading
        title="Risk Assessment"
        subtitle="Select the most appropriate answer for each question."
      />

      <Card style={styles.progressCard}>
        <Text style={styles.progressText}>
          {Object.keys(answers).length} of {questions.length} answered
        </Text>
      </Card>

      {questions.map((question, index) => (
        <Card key={index}>
          <Text style={styles.question}>{question.title}</Text>

          {question.options.map(option => (
            <Choice
              key={option}
              title={option}
              selected={answers[index] === option}
              onPress={() => selectAnswer(index, option)}
            />
          ))}
        </Card>
      ))}

      <Button
        title="VIEW SCREENING RESULTS"
        onPress={() => navigation.navigate('Results')}
      />

      <Text style={styles.note}>
        This questionnaire is a prototype. Its answers are not a diagnosis
        or a validated cancer-risk score.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressCard: {
    backgroundColor: COLORS.light,
    borderColor: COLORS.light,
  },
  progressText: {
    color: COLORS.primary,
    fontWeight: '800',
    textAlign: 'center',
  },
  question: {
    color: COLORS.dark,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 23,
    marginBottom: 14,
  },
  note: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 14,
  },
});
