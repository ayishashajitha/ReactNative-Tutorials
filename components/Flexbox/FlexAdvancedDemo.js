import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet
} from 'react-native';

const lessons = {
  34: {
    title: 'Gap',
    options: [0, 10, 20, 30]
  },
  35: {
    title: 'Flex Basis',
    options: [60, 100, 140]
  },
  36: {
    title: 'Flex Shrink',
    options: [0, 1]
  },
  37: {
    title: 'Flex Grow',
    options: [0, 1, 2]
  },
  38: {
    title: 'Relative and Absolute Layout',
    options: ['relative', 'absolute']
  }
};

const colors = ['#8B5CF6', '#EC4899', '#10B981'];

export default function FlexAdvancedDemo({ tutorial = 34 }) {
  const [optionIndex, setOptionIndex] = useState(0);

  const lesson = lessons[tutorial] || lessons[34];
  const selected = lesson.options[optionIndex % lesson.options.length];

  const changeOption = () => {
    setOptionIndex(previous => previous + 1);
  };

  const containerStyle = {
    flexDirection: 'row'
  };

  if (tutorial === 34) {
    containerStyle.flexWrap = 'wrap';
    containerStyle.gap = selected;
  }

  const renderBoxes = () => {
    return colors.map((color, index) => {
      const boxStyle = {
        backgroundColor: color
      };

      if (tutorial === 34) {
        boxStyle.width = 90;
      }

      if (tutorial === 35) {
        boxStyle.flexBasis = selected;
        boxStyle.flexShrink = 1;
      }

      if (tutorial === 36) {
        boxStyle.width = 150;
        boxStyle.flexShrink = index === 1 ? selected : 0;
      }

      if (tutorial === 37) {
        boxStyle.width = 55;
        boxStyle.flexGrow = index === 1 ? selected : 0;
      }

      if (tutorial === 38 && index === 1) {
        boxStyle.position = selected;
        boxStyle.top = 40;
        boxStyle.left = 30;
      }

      return (
        <View
          key={index}
          style={[styles.box, boxStyle]}
        >
          <Text style={styles.boxText}>
            {index + 1}
          </Text>
        </View>
      );
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.label}>
        REACT NATIVE • TUTORIAL {tutorial}
      </Text>

      <Text style={styles.heading}>
        {lesson.title}
      </Text>

      <Text style={styles.subtitle}>
        Explore how Flexbox changes layouts.
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Layout Preview
        </Text>

        <View
          style={[
            styles.preview,
            containerStyle
          ]}
        >
          {renderBoxes()}
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            Current Value: {String(selected)}
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={changeOption}
        >
          <Text style={styles.buttonText}>
            Change Value
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB'
  },

  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40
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
    fontSize: 14,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    elevation: 3
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#352650',
    marginBottom: 15
  },

  preview: {
    height: 260,
    backgroundColor: '#F1EDFA',
    borderRadius: 12,
    padding: 10,
    overflow: 'hidden'
  },

  box: {
    width: 65,
    height: 65,
    borderRadius: 9,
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
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },

  infoText: {
    color: '#6941C6',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  button: {
    backgroundColor: '#6941C6',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  }
});