import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable
} from 'react-native';

import styles from './FlexStyles';

const colors = ['#8B5CF6', '#EC4899', '#10B981'];

const lessons = {
  25: {
    title: 'Layout with Flexbox',
    description: 'Understanding parent and child containers.'
  },
  26: {
    title: 'Code Setup',
    description: 'Creating colored boxes for Flexbox practice.'
  },
  27: {
    title: 'Flex',
    description: 'Dividing available space using flex values.'
  },
  28: {
    title: 'Flex Direction',
    description: 'Changing the direction of child elements.'
  },
  29: {
    title: 'Justify Content',
    description: 'Controlling spacing along the main axis.'
  },
  30: {
    title: 'Align Items',
    description: 'Aligning children along the cross axis.'
  },
  31: {
    title: 'Align Self',
    description: 'Aligning one child independently.'
  }
};

export default function FlexDemo({ tutorial = 25 }) {
  const [option, setOption] = useState(0);

  const options = {
    25: ['column', 'row'],
    26: ['column'],
    27: ['flex: 1, 2, 3'],
    28: ['column', 'row', 'column-reverse', 'row-reverse'],
    29: [
      'flex-start',
      'center',
      'flex-end',
      'space-between',
      'space-around',
      'space-evenly'
    ],
    30: [
      'flex-start',
      'center',
      'flex-end',
      'stretch'
    ],
    31: [
      'flex-start',
      'center',
      'flex-end'
    ]
  };

  const currentOptions = options[tutorial] || options[25];
  const selected = currentOptions[option % currentOptions.length];

  const containerStyle = {};

  if (tutorial === 25 || tutorial === 28) {
    containerStyle.flexDirection = selected;
  }

  if (tutorial === 29) {
    containerStyle.flexDirection = 'column';
    containerStyle.justifyContent = selected;
  }

  if (tutorial === 30) {
    containerStyle.flexDirection = 'column';
    containerStyle.alignItems = selected;
  }

  if (tutorial === 31) {
    containerStyle.flexDirection = 'column';
    containerStyle.alignItems = 'flex-start';
  }

  const renderBoxes = () => {
    return colors.map((color, index) => {
      const boxStyle = {
        backgroundColor: color
      };

      if (tutorial === 27) {
        boxStyle.flex = index + 1;
        boxStyle.width = '100%';
        boxStyle.height = undefined;
        boxStyle.borderRadius = 0;
      }

      if (tutorial === 30 && selected === 'stretch') {
        boxStyle.width = undefined;
      }

      if (tutorial === 31 && index === 1) {
        boxStyle.alignSelf = selected;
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
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Text style={styles.heading}>
        Tutorial #{tutorial}
      </Text>

      <Text style={styles.subtitle}>
        {lessons[tutorial]?.title}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          FLEXBOX PLAYGROUND
        </Text>

        <View
          style={[
            styles.flexContainer,
            containerStyle
          ]}
        >
          {renderBoxes()}
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            {lessons[tutorial]?.description}
          </Text>

          <Text style={styles.infoText}>
            Current: {selected}
          </Text>
        </View>

        {currentOptions.length > 1 && (
          <Pressable
            onPress={() => setOption(prev => prev + 1)}
            style={{
              backgroundColor: '#6941C6',
              padding: 14,
              borderRadius: 10,
              marginTop: 20,
              alignItems: 'center'
            }}
          >
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold'
              }}
            >
              Change Layout
            </Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}