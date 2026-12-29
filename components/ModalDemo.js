import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  Modal,
  StyleSheet
} from 'react-native';

export default function ModalDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modal Tutorial</Text>

      <Button
        title="Open Modal"
        color="#6941c6"
        onPress={() => setVisible(true)}
      />

      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.heading}>Hello Shajj! 🌸</Text>

            <Text style={styles.message}>
              This is a React Native Modal.
            </Text>

            <Button
              title="Close"
              color="#6941c6"
              onPress={() => setVisible(false)}
            />
          </View>
        </View>
      </Modal>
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
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalBox: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center'
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6941c6',
    marginBottom: 15
  },
  message: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center'
  }
});