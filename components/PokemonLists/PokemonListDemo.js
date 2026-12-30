import React, { useState } from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  Pressable
} from 'react-native';

import styles from './PokemonListStyles';

const pokemonData = [
  { id: 25, name: 'Pikachu', type: 'Electric' },
  { id: 4, name: 'Charmander', type: 'Fire' },
  { id: 1, name: 'Bulbasaur', type: 'Grass' },
  { id: 7, name: 'Squirtle', type: 'Water' },
  { id: 39, name: 'Jigglypuff', type: 'Fairy' },
  { id: 133, name: 'Eevee', type: 'Normal' },
  { id: 10, name: 'Caterpie', type: 'Bug' },
  { id: 37, name: 'Vulpix', type: 'Fire' }
];

function PokemonItem({ pokemon }) {
  return (
    <View style={styles.card}>

      <Image
        source={{
          uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
        }}
        style={styles.pokemonImage}
        resizeMode="contain"
      />

      <View style={styles.pokemonInfo}>
        <Text style={styles.pokemonName}>
          {pokemon.name}
        </Text>

        <Text style={styles.pokemonType}>
          {pokemon.type} Type
        </Text>
      </View>

      <Text style={styles.pokemonNumber}>
        #{String(pokemon.id).padStart(3, '0')}
      </Text>

    </View>
  );
}

export default function PokemonListDemo({ tutorial = 51 }) {
  const [showEmpty, setShowEmpty] = useState(false);

  const data = tutorial === 54 && showEmpty
    ? []
    : pokemonData;

  const header = (
    <View>
      <Text style={styles.heading}>
        ⚡ Pokémon Collection
      </Text>

      <Text style={styles.subtitle}>
        React Native Tutorial #{tutorial}
      </Text>
    </View>
  );

  const footer = (
    <View style={styles.infoBox}>
      <Text style={styles.infoText}>
        You've reached the end of the Pokémon list!
      </Text>
    </View>
  );

  const separator = () => (
    <View style={styles.separator} />
  );

  if (tutorial === 51) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
      >
        {header}

        {pokemonData.map((pokemon) => (
          <PokemonItem
            key={pokemon.id}
            pokemon={pokemon}
          />
        ))}
      </ScrollView>
    );
  }

  return (
    <View style={styles.screen}>

      {tutorial === 54 && (
        <View style={{ padding: 20, paddingTop: 45 }}>
          <Pressable
            style={styles.button}
            onPress={() => setShowEmpty(!showEmpty)}
          >
            <Text style={styles.buttonText}>
              {showEmpty ? 'Show Pokémon' : 'Clear List'}
            </Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={data}

        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (
          <PokemonItem pokemon={item} />
        )}

        contentContainerStyle={styles.content}

        ItemSeparatorComponent={
          tutorial >= 53 ? separator : undefined
        }

        ListEmptyComponent={
          tutorial >= 54
            ? <Text style={styles.emptyText}>
                No Pokémon found!
              </Text>
            : null
        }

        ListHeaderComponent={header}

        ListFooterComponent={
          tutorial >= 55 ? footer : null
        }
      />

    </View>
  );
}
