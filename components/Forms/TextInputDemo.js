import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet
} from 'react-native';

export default function TextInputDemo() {
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Welcome!
      </Text>

      <Text style={styles.subtitle}>
        Let's get to know you
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Your Name
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.result}>
          Hello {name || 'there'}! 💜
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
    marginBottom: 10
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#352650'
  },

  result: {
    fontSize: 18,
    color: '#6941C6',
    marginTop: 25,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});