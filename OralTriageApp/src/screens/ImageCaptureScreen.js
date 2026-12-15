
import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import {
  COLORS,
  Screen,
  Heading,
  Card,
  Button,
  BackButton,
} from '../components/UI';

export default function ImageCaptureScreen({ navigation }) {
  return (
    <Screen>
      <BackButton onPress={() => navigation.goBack()} />

      <Heading
        title="Oral Image Capture"
        subtitle="Capture or upload a clear image of the patient's oral cavity."
      />

      <Card style={styles.preview}>
        <Text style={styles.cameraIcon}>📷</Text>
        <Text style={styles.previewTitle}>Image Preview</Text>
        <Text style={styles.previewText}>
          Your captured or uploaded image will appear here.
        </Text>
      </Card>

      <Button
        title="OPEN CAMERA"
        onPress={() => Alert.alert('Camera', 'Camera functionality will be integrated later.')}
      />

      <Button
        title="UPLOAD FROM GALLERY"
        secondary
        onPress={() => Alert.alert('Gallery', 'Image upload functionality will be integrated later.')}
      />

      <Card style={styles.guidelines}>
        <Text style={styles.guideTitle}>Image capture guidelines</Text>
        <Text style={styles.guide}>• Ensure adequate lighting.</Text>
        <Text style={styles.guide}>• Keep the oral area clearly visible.</Text>
        <Text style={styles.guide}>• Avoid blurry or out-of-focus images.</Text>
        <Text style={styles.guide}>• Follow the approved patient consent process.</Text>
      </Card>

      <Button
        title="CONTINUE TO QUESTIONNAIRE"
        onPress={() => navigation.navigate('Questionnaire')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: {
    minHeight: 235,
    backgroundColor: '#EAF3F4',
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#9ABFC2',
  },
  cameraIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  previewTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.dark,
  },
  previewText: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 7,
    fontSize: 12,
    lineHeight: 19,
  },
  guidelines: {
    marginTop: 22,
  },
  guideTitle: {
    color: COLORS.dark,
    fontWeight: '800',
    fontSize: 15,
    marginBottom: 10,
  },
  guide: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 25,
  },
});
