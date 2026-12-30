
import React from 'react';

import {
  View,
  Text,
  useWindowDimensions,
  StyleSheet
} from 'react-native';

export default function WindowDimensionsDemo() {

  const { width, height } = useWindowDimensions();

  return (
    <View style={styles.screen}>

      <Text style={styles.label}>
        REACT NATIVE • TUTORIAL 42
      </Text>

      <Text style={styles.heading}>
        useWindowDimensions
      </Text>

      <Text style={styles.subtitle}>
        Responsive screen layout
      </Text>

      <View
        style={[
          styles.box,
          {
            width: width * 0.6,
            height: height * 0.25
          }
        ]}
      >
        <Text style={styles.boxText}>
          Responsive Box
        </Text>
      </View>

      <View style={styles.info}>

        <Text style={styles.infoText}>
          Width: {Math.round(width)} px
        </Text>

        <Text style={styles.infoText}>
          Height: {Math.round(height)} px
        </Text>

        <Text style={styles.infoText}>
          Orientation: {width > height ? 'Landscape' : 'Portrait'}
        </Text>

      </View>

      <Text
        style={[
          styles.message,
          { fontSize: width * 0.05 }
        ]}
      >
        Screen dimensions update automatically!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  label: {
    color: '#9274C5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#352650',
    marginTop: 12
  },

  subtitle: {
    color: '#827A91',
    marginTop: 8,
    marginBottom: 25
  },

  box: {
    backgroundColor: '#EC4899',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },

  boxText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },

  info: {
    backgroundColor: '#EEE7FC',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
    width: '100%'
  },

  infoText: {
    color: '#6941C6',
    fontSize: 15,
    fontWeight: 'bold',
    marginVertical: 4
  },

  message: {
    color: '#827A91',
    textAlign: 'center',
    marginTop: 25
  }

});
