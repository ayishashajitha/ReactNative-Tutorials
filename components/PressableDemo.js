import React, { useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

export default function PressableDemo() {
  const [message, setMessage] = useState('Try pressing the button!');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Pressable Tutorial
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <Pressable
        onPress={() => setMessage('Button Pressed!')}
        onLongPress={() => setMessage('Long Press Detected!')}
        delayLongPress={500}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          Press Me
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f3ff',
    padding: 20
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6941c6',
    marginBottom: 25
  },

  message: {
    fontSize: 18,
    color: '#333',
    marginBottom: 20
  },

  button: {
    backgroundColor: '#6941c6',
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});