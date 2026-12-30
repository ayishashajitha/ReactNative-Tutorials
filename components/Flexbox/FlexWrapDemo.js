import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

const options = ['nowrap', 'wrap', 'wrap-reverse'];

const colors = [
  '#8B5CF6',
  '#EC4899',
  '#10B981',
  '#F59E0B',
  '#6366F1',
  '#06B6D4',
  '#F43F5E',
  '#84CC16'
];

export default function FlexWrapDemo() {
  const [index, setIndex] = useState(0);

  const current = options[index];

  const changeLayout = () => {
    setIndex((index + 1) % options.length);
  };

  return (
    <View style={styles.screen}>

      <Text style={styles.label}>
        REACT NATIVE • TUTORIAL 32
      </Text>

      <Text style={styles.heading}>
        Flex Wrap
      </Text>

      <Text style={styles.subtitle}>
        Learn how boxes wrap when space runs out.
      </Text>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Layout Preview
        </Text>

        <View
          style={[
            styles.flexContainer,
            { flexWrap: current }
          ]}
        >
          {colors.map((color, i) => (
            <View
              key={i}
              style={[
                styles.box,
                { backgroundColor: color }
              ]}
            >
              <Text style={styles.boxText}>
                {i + 1}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Current: {current}
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={changeLayout}
        >
          <Text style={styles.buttonText}>
            Change Layout
          </Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    padding: 20,
    paddingTop: 60
  },

  label: {
    color: '#9274C5',
    textAlign: 'center',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center',
    marginTop: 12
  },

  subtitle: {
    fontSize: 14,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 18,
    elevation: 3
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#352650',
    marginBottom: 15
  },

  flexContainer: {
    height: 300,
    backgroundColor: '#F1EDFA',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignContent: 'flex-start',
    overflow: 'hidden'
  },

  box: {
    width: 85,
    height: 65,
    borderRadius: 10,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },

  boxText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18
  },

  infoBox: {
    backgroundColor: '#EEE7FC',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },

  infoText: {
    color: '#6941C6',
    fontWeight: 'bold',
    textAlign: 'center'
  },

  button: {
    backgroundColor: '#6941C6',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});