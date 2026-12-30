import React from 'react';

import {
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

export default function CustomButton() {

  return (
    <Pressable style={styles.button}>

      <Text style={styles.text}>
        Android Custom Button
      </Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: '#10B981',
    padding: 18,
    borderRadius: 8
  },

  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }

});