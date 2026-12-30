import React from 'react';
import {
  ScrollView,
  Text,
  StyleSheet
} from 'react-native';

import PokemonCard from './components/Pokemon/PokemonCard';

const pokemons = [
  {
    id: 25,
    name: 'Pikachu',
    icon: '⚡',
    type: 'Electric',
    hp: 35,
    height: '0.4 m',
    weight: '6 kg',
    color: '#FACC15',
    background: '#FEF08A',

    image:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',

    abilities: [
      {
        name: 'Static',
        description: 'May cause paralysis on contact'
      },
      {
        name: 'Lightning Rod',
        description: 'Draws in Electric-type moves'
      }
    ]
  },

  {
    id: 4,
    name: 'Charmander',
    icon: '🔥',
    type: 'Fire',
    hp: 39,
    height: '0.6 m',
    weight: '8.5 kg',
    color: '#FB923C',
    background: '#FED7AA',

    image:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',

    abilities: [
      {
        name: 'Blaze',
        description: 'Powers up Fire-type moves'
      },
      {
        name: 'Solar Power',
        description: 'Boosts power in sunlight'
      }
    ]
  },

  {
    id: 1,
    name: 'Bulbasaur',
    icon: '🌿',
    type: 'Grass / Poison',
    hp: 45,
    height: '0.7 m',
    weight: '6.9 kg',
    color: '#4ADE80',
    background: '#BBF7D0',

    image:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',

    abilities: [
      {
        name: 'Overgrow',
        description: 'Powers up Grass-type moves'
      },
      {
        name: 'Chlorophyll',
        description: 'Boosts speed in sunlight'
      }
    ]
  }
];

export default function App() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        ⚡ Pokédex ⚡
      </Text>

      <Text style={styles.subtitle}>
        Discover your favorite Pokémon!
      </Text>

      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7ED'
  },

  content: {
    paddingTop: 45,
    paddingBottom: 40
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#DC2626',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#78716C',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 15
  }
});