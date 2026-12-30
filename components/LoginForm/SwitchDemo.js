import React, { useState } from 'react';

import {
  View,
  Text,
  Switch,
  StyleSheet
} from 'react-native';

export default function SwitchDemo() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Settings</Text>

      <Text style={styles.subtitle}>
        React Native Switch Tutorial
      </Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Notifications</Text>
            <Text style={styles.description}>
              Receive app notifications
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#DDD', true: '#C4B5FD' }}
            thumbColor={notifications ? '#6941C6' : '#FFFFFF'}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Dark Mode</Text>
            <Text style={styles.description}>
              Enable dark appearance
            </Text>
          </View>

          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#DDD', true: '#C4B5FD' }}
            thumbColor={darkMode ? '#6941C6' : '#FFFFFF'}
          />
        </View>

        <Text style={styles.status}>
          Notifications: {notifications ? 'ON' : 'OFF'}
        </Text>

        <Text style={styles.status}>
          Dark Mode: {darkMode ? 'ON' : 'OFF'}
        </Text>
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    color: '#827A91',
    marginTop: 8,
    marginBottom: 30
  },
  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 18,
    elevation: 3
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  label: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#352650'
  },
  description: {
    fontSize: 12,
    color: '#827A91',
    marginTop: 5
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEAF4',
    marginVertical: 20
  },
  status: {
    color: '#6941C6',
    marginTop: 20,
    fontWeight: '600'
  }
});