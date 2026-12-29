import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

export default function StatusBarDemo() {
  const [dark, setDark] = useState(false);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: dark ? '#312e81' : '#f5f3ff'
        }
      ]}
    >
      <StatusBar
        style={dark ? 'light' : 'dark'}
        hidden={false}
      />

      <Text
        style={[
          styles.title,
          { color: dark ? 'white' : '#6941c6' }
        ]}
      >
        Status Bar Tutorial
      </Text>

      <Text
        style={{
          color: dark ? 'white' : '#333',
          marginBottom: 20
        }}
      >
        {dark ? 'Dark Mode' : 'Light Mode'}
      </Text>

      <Button
        title="Change Theme"
        color={dark ? '#a78bfa' : '#6941c6'}
        onPress={() => setDark(!dark)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20
  }
});