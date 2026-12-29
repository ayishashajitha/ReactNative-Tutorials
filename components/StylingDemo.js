import React from 'react';
import { View, Text } from 'react-native';

export default function StylingDemo() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#f5f3ff',
      justifyContent: 'center',
      alignItems: 'center'
    }}>

      <Text style={{
        fontSize: 28,
        fontWeight: 'bold',
        color: '#6941c6'
      }}>
        Hello Shajj! 🌸
      </Text>

      <Text style={{
        fontSize: 17,
        color: '#555',
        marginTop: 15
      }}>
        Learning React Native Styling
      </Text>

    </View>
  );
}