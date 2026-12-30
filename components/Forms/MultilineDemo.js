import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet
} from 'react-native';

export default function MultilineDemo() {
  const [feedback, setFeedback] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Share Your Thoughts
      </Text>

      <Text style={styles.subtitle}>
        We'd love to hear from you!
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Your Feedback
        </Text>

        <TextInput
          style={styles.textArea}
          placeholder="Write your feedback here..."
          placeholderTextColor="#999"
          multiline={true}
          numberOfLines={5}
          textAlignVertical="top"
          value={feedback}
          onChangeText={setFeedback}
        />

        <Text style={styles.counter}>
          {feedback.length} characters
        </Text>

        <View style={styles.preview}>
          <Text style={styles.previewTitle}>
            Your Message
          </Text>

          <Text style={styles.previewText}>
            {feedback || 'Your feedback will appear here.'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    justifyContent: 'center',
    padding: 25
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center'
  },

  subtitle: {
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },

  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 18,
    elevation: 3
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#352650',
    marginBottom: 12
  },

  textArea: {
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 10,
    padding: 15,
    minHeight: 140,
    fontSize: 16,
    color: '#352650'
  },

  counter: {
    textAlign: 'right',
    color: '#827A91',
    fontSize: 12,
    marginTop: 10
  },

  preview: {
    backgroundColor: '#F5F3FF',
    padding: 18,
    borderRadius: 12,
    marginTop: 25
  },

  previewTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6941C6',
    marginBottom: 10
  },

  previewText: {
    color: '#352650',
    lineHeight: 23
  }
});