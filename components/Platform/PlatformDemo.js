import React from 'react';

import {
  View,
  Text,
  Platform,
  StyleSheet
} from 'react-native';

import CustomButton from './customButton';

export default function PlatformDemo() {

  const platformStyle = Platform.select({
    ios: {
      color: '#8B5CF6',
      fontSize: 22,
      fontStyle: 'italic'
    },

    android: {
      color: '#10B981',
      fontSize: 20,
      fontWeight: 'bold'
    },

    default: {
      color: '#EC4899',
      fontSize: 20
    }
  });

  return (
    <View style={styles.screen}>

      <Text style={styles.label}>
        REACT NATIVE • TUTORIAL 44
      </Text>

      <Text style={styles.heading}>
        Platform Specific Code
      </Text>

      <Text style={[styles.platformText, platformStyle]}>
        Running on {Platform.OS.toUpperCase()}
      </Text>

      <Text style={styles.subtitle}>
        Different styles for different platforms
      </Text>

      <CustomButton />

    </View>
  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 50 : 20
  },

  label: {
    color: '#9274C5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center',
    marginTop: 15
  },

  platformText: {
    marginTop: 25
  },

  subtitle: {
    color: '#827A91',
    marginTop: 10,
    marginBottom: 30
  }

});