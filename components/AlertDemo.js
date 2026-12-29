import React from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  StyleSheet
} from 'react-native';

export default function AlertDemo() {
  const showAlert = () => {
    Alert.alert(
      'Hello Shajj!',
      'Welcome to React Native!',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'OK',
          onPress: () => console.log('OK Pressed')
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alert Tutorial</Text>

      <Button
        title="Show Alert"
        color="#6941c6"
        onPress={showAlert}
      />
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
    marginBottom: 25
  }
});