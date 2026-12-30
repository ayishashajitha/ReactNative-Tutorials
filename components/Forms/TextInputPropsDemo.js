import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function TextInputPropsDemo() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Create Account 💜</Text>

      <Text style={styles.subtitle}>
        React Native Tutorial #59
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Your Details
        </Text>

        {/* Username */}
        <Text style={styles.label}>Username</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={20}
        />

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Username: {username || 'Not entered'}
          </Text>

          <Text style={styles.infoText}>
            Email: {email || 'Not entered'}
          </Text>

          <Text style={styles.infoText}>
            Password: {password ? '••••••••' : 'Not entered'}
          </Text>
        </View>

        <Text style={styles.note}>
          This is a practice form. No information is submitted.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4FB'
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25
  },

  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 18,
    elevation: 3
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6941C6',
    marginBottom: 15
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#352650',
    marginTop: 15,
    marginBottom: 8
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#352650',
    backgroundColor: '#FAF9FF'
  },

  infoBox: {
    backgroundColor: '#F5F3FF',
    padding: 15,
    borderRadius: 12,
    marginTop: 25
  },

  infoText: {
    fontSize: 14,
    color: '#6941C6',
    marginBottom: 8
  },

  note: {
    fontSize: 12,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 20
  }
});