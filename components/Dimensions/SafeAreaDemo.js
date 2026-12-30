
import React from 'react';

import {
  View,
  Text,
  SafeAreaView,
  StyleSheet
} from 'react-native';

export default function SafeAreaDemo() {

  return (
    <SafeAreaView style={styles.screen}>

      <View style={styles.content}>

        <Text style={styles.label}>
          REACT NATIVE • TUTORIAL 43
        </Text>

        <Text style={styles.heading}>
          Safe Area View
        </Text>

        <Text style={styles.subtitle}>
          Keep content within safe screen boundaries
        </Text>

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Welcome!
          </Text>

          <Text style={styles.cardText}>
            Your content stays inside the safe display area.
          </Text>

        </View>

        <View style={styles.info}>

          <Text style={styles.infoTitle}>
            Why SafeAreaView?
          </Text>

          <Text style={styles.infoText}>
            • Avoids overlapping with device notches.
          </Text>

          <Text style={styles.infoText}>
            • Keeps content away from unsafe screen edges.
          </Text>

          <Text style={styles.infoText}>
            • Helps create a cleaner mobile layout.
          </Text>

        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB'
  },

  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center'
  },

  label: {
    color: '#9274C5',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center'
  },

  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center',
    marginTop: 12
  },

  subtitle: {
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },

  card: {
    backgroundColor: '#8B5CF6',
    padding: 30,
    borderRadius: 18,
    alignItems: 'center'
  },

  cardTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold'
  },

  cardText: {
    color: 'white',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 12
  },

  info: {
    backgroundColor: '#EEE7FC',
    padding: 20,
    borderRadius: 15,
    marginTop: 25
  },

  infoTitle: {
    color: '#6941C6',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12
  },

  infoText: {
    color: '#6941C6',
    fontSize: 14,
    marginVertical: 5
  }

});
