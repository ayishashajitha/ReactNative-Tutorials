import React, { useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Button,
  StyleSheet
} from 'react-native';

export default function ActivityDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activity Indicator</Text>

      <Text style={styles.message}>
        {loading ? 'Loading...' : 'Loading Complete!'}
      </Text>

      <ActivityIndicator
        size="large"
        color="#6941c6"
        animating={loading}
      />

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? 'Stop Loading' : 'Start Loading'}
          color="#6941c6"
          onPress={() => setLoading(!loading)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f3ff'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6941c6',
    marginBottom: 20
  },
  message: {
    fontSize: 18,
    marginBottom: 20
  },
  buttonContainer: {
    marginTop: 25
  }
});