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
        iOS Custom Button
      </Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: '#8B5CF6',
    padding: 18,
    borderRadius: 25
  },

  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }

});