import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MultipleStylesDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>TUTORIAL 21</Text>
      <Text style={styles.heading}>Color Palette</Text>
      <Text style={styles.subtitle}>
        Combining multiple styles in React Native
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>My Favorite Colors</Text>

        <View style={[styles.colorBox, styles.purple]}>
          <Text style={styles.colorName}>Lavender Purple</Text>
          <Text style={styles.colorCode}>#DDD6FE</Text>
        </View>

        <View style={[styles.colorBox, styles.pink]}>
          <Text style={styles.colorName}>Soft Rose</Text>
          <Text style={styles.colorCode}>#FBCFE8</Text>
        </View>

        <View style={[styles.colorBox, styles.green]}>
          <Text style={styles.colorName}>Sage Green</Text>
          <Text style={styles.colorCode}>#BBF7D0</Text>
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
  label: {
    color: '#9274C5',
    fontSize: 12,
    letterSpacing: 2,
    textAlign: 'center'
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center',
    marginTop: 10
  },
  subtitle: {
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },
  card: {
    backgroundColor: 'white',
    padding: 22,
    borderRadius: 18,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#352650',
    marginBottom: 20
  },
  colorBox: {
    padding: 22,
    borderRadius: 12,
    marginBottom: 15
  },
  purple: {
    backgroundColor: '#DDD6FE'
  },
  pink: {
    backgroundColor: '#FBCFE8'
  },
  green: {
    backgroundColor: '#BBF7D0'
  },
  colorName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#352650'
  },
  colorCode: {
    fontSize: 13,
    color: '#555',
    marginTop: 5
  }
});