import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StyleSheetDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>REACT NATIVE • TUTORIAL 20</Text>

      <Text style={styles.heading}>My Profile</Text>
      <Text style={styles.subtitle}>
        Learning to create beautiful mobile interfaces
      </Text>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AS</Text>
        </View>

        <Text style={styles.name}>Ayisha Shajitha</Text>
        <Text style={styles.role}>React Native Learner</Text>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Course</Text>
          <Text style={styles.infoValue}>React Native</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Current Topic</Text>
          <Text style={styles.infoValue}>StyleSheet API</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Learning in Progress</Text>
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
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center'
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center',
    marginTop: 12
  },
  subtitle: {
    fontSize: 14,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 3
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#E9DDFB',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6941C6'
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#352650',
    marginTop: 18
  },
  role: {
    fontSize: 14,
    color: '#827A91',
    marginTop: 5
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEAF4',
    width: '100%',
    marginVertical: 25
  },
  infoRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  infoLabel: {
    color: '#827A91',
    fontSize: 14
  },
  infoValue: {
    color: '#352650',
    fontWeight: '600',
    fontSize: 14
  },
  badge: {
    backgroundColor: '#EEE7FC',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 10
  },
  badgeText: {
    color: '#6941C6',
    fontWeight: '600',
    fontSize: 12
  }
});
