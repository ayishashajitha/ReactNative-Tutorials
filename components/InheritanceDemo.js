import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function InheritanceDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Typography Styles</Text>
      <Text style={styles.subtitle}>
        Understanding Style Inheritance
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>PARENT TEXT</Text>

        <Text style={styles.parentText}>
          Hello Shajj!
          <Text>
            {'\n'}This child inherits the purple color.
          </Text>
          <Text style={styles.highlight}>
            {'\n'}This child overrides the color.
          </Text>
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>SEPARATE VIEW</Text>

        <View style={styles.exampleBox}>
          <Text style={styles.normalText}>
            This text uses its own styling.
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
    padding: 25,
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
    marginBottom: 30
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 25,
    elevation: 3
  },
  label: {
    fontSize: 11,
    color: '#9274C5',
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15
  },
  parentText: {
    fontSize: 18,
    color: '#6941C6',
    lineHeight: 32
  },
  highlight: {
    color: '#E11D48',
    fontWeight: 'bold'
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEAF4',
    marginVertical: 25
  },
  exampleBox: {
    backgroundColor: '#F5F3FF',
    padding: 20,
    borderRadius: 10
  },
  normalText: {
    color: '#352650',
    fontSize: 16
  }
});