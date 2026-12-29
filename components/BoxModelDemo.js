import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BoxModelDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Understanding Spacing</Text>
      <Text style={styles.subtitle}>React Native Box Model</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Box Model Example</Text>

        <View style={styles.marginArea}>
          <Text style={styles.label}>MARGIN</Text>

          <View style={styles.borderArea}>
            <Text style={styles.label}>BORDER</Text>

            <View style={styles.paddingArea}>
              <Text style={styles.label}>PADDING</Text>

              <View style={styles.content}>
                <Text style={styles.contentText}>CONTENT</Text>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.description}>
          Every element has content, padding, border and margin.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    padding: 20,
    justifyContent: 'center'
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
    marginBottom: 25
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#352650',
    marginBottom: 20
  },
  marginArea: {
    backgroundColor: '#FCE7F3',
    padding: 15,
    borderRadius: 10
  },
  borderArea: {
    backgroundColor: '#DDD6FE',
    borderWidth: 4,
    borderColor: '#6941C6',
    padding: 15,
    marginTop: 8
  },
  paddingArea: {
    backgroundColor: '#D1FAE5',
    padding: 15,
    marginTop: 8
  },
  content: {
    backgroundColor: 'white',
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
    borderRadius: 6
  },
  label: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#352650',
    letterSpacing: 1
  },
  contentText: {
    color: '#6941C6',
    fontWeight: 'bold'
  },
  description: {
    color: '#827A91',
    textAlign: 'center',
    fontSize: 13,
    marginTop: 20
  }
});