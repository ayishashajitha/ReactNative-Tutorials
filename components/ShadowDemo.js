import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ShadowDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Shadow & Elevation</Text>
      <Text style={styles.subtitle}>
        Adding depth to mobile interfaces
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>WITHOUT SHADOW</Text>
        <Text style={styles.cardTitle}>Basic Card</Text>
        <Text style={styles.description}>
          A simple flat component.
        </Text>
      </View>

      <View style={[styles.card, styles.shadow]}>
        <Text style={styles.cardLabel}>WITH SHADOW</Text>
        <Text style={styles.cardTitle}>Elevated Card</Text>
        <Text style={styles.description}>
          A subtle shadow creates depth.
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Elevation: 8</Text>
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
    padding: 25,
    borderRadius: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#EEEAF4'
  },
  shadow: {
    elevation: 8,
    shadowColor: '#6941C6',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10
  },
  cardLabel: {
    fontSize: 11,
    color: '#9274C5',
    letterSpacing: 2,
    fontWeight: 'bold'
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#352650',
    marginTop: 12
  },
  description: {
    color: '#827A91',
    marginTop: 8
  },
  badge: {
    backgroundColor: '#EEE7FC',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 20
  },
  badgeText: {
    color: '#6941C6',
    fontWeight: '600'
  }
});