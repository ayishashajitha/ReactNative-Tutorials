import React from 'react';
import { View, StyleSheet } from 'react-native';
import PokemonCard from './components/Pokemon/PokemonCard';

export default function App() {
  return (
    <View style={styles.container}>
      <PokemonCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center'
  }
});