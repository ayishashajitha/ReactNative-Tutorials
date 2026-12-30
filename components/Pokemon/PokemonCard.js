import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

export default function PokemonCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>Pikachu</Text>
      <Text style={styles.number}>#025</Text>
    <Image
  source={{
    uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png'
  }}
  style={{
    width: 200,
    height: 200,
    marginVertical: 15
  }}
  resizeMode="contain"
/>
      <Text style={styles.type}>Electric Pokémon</Text>
      <View style={styles.statsContainer}>
  <View style={styles.statBox}>
    <Text style={styles.statValue}>35</Text>
    <Text style={styles.statLabel}>HP</Text>
  </View>

  <View style={styles.statBox}>
    <Text style={styles.statValue}>0.4 m</Text>
    <Text style={styles.statLabel}>Height</Text>
  </View>

  <View style={styles.statBox}>
    <Text style={styles.statValue}>6 kg</Text>
    <Text style={styles.statLabel}>Weight</Text>
  </View>
</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF9E6',
    padding: 25,
    borderRadius: 20,
    margin: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FACC15'
  },

  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333'
  },

  number: {
    fontSize: 15,
    color: '#777',
    marginTop: 5
  },

  type: {
    fontSize: 16,
    color: '#92400E',
    marginTop: 15
  },
statsContainer: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginTop: 25
},

statBox: {
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  padding: 12,
  borderRadius: 12,
  minWidth: 75
},

statValue: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333'
},

statLabel: {
  fontSize: 12,
  color: '#777',
  marginTop: 5
}
});