import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

export default function PokemonCard({ pokemon }) {
  return (
    <View
      style={[
        styles.card,
        { borderColor: pokemon.color }
      ]}
    >

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.smallLabel}>
            POKÉMON CARD
          </Text>

          <Text style={styles.name}>
            {pokemon.name} {pokemon.icon}
          </Text>
        </View>

        <View style={styles.numberBadge}>
          <Text style={styles.number}>
            #{String(pokemon.id).padStart(3, '0')}
          </Text>
        </View>
      </View>

      {/* Pokemon Image */}
      <View style={styles.imageContainer}>
        <View
          style={[
            styles.imageCircle,
            {
              backgroundColor: pokemon.background,
              borderColor: pokemon.color
            }
          ]}
        >
          <Image
            source={{ uri: pokemon.image }}
            style={styles.pokemonImage}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Pokemon Type */}
      <View
        style={[
          styles.typeContainer,
          { backgroundColor: pokemon.color }
        ]}
      >
        <Text style={styles.typeText}>
          {pokemon.icon} {pokemon.type.toUpperCase()} TYPE
        </Text>
      </View>

      {/* Pokemon Stats */}
      <Text style={styles.sectionTitle}>
        Pokémon Stats
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {pokemon.hp}
          </Text>
          <Text style={styles.statLabel}>HP</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {pokemon.height}
          </Text>
          <Text style={styles.statLabel}>HEIGHT</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {pokemon.weight}
          </Text>
          <Text style={styles.statLabel}>WEIGHT</Text>
        </View>
      </View>

      {/* Pokemon Abilities */}
      <Text style={styles.sectionTitle}>
        Pokémon Abilities
      </Text>

      <View style={styles.abilitiesContainer}>
        {pokemon.abilities.map((ability, index) => (
          <View
            key={index}
            style={styles.abilityBadge}
          >
            <Text style={styles.abilityIcon}>
              {pokemon.icon}
            </Text>

            <View style={styles.abilityInfo}>
              <Text style={styles.abilityName}>
                {ability.name}
              </Text>

              <Text style={styles.abilityDescription}>
                {ability.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Gotta Catch 'Em All!
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFDF2',
    borderRadius: 24,
    padding: 22,
    margin: 18,
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  smallLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#D97706',
    letterSpacing: 2
  },

  name: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#292524',
    marginTop: 5
  },

  numberBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20
  },

  number: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#92400E'
  },

  imageContainer: {
    alignItems: 'center',
    marginTop: 20
  },

  imageCircle: {
    width: 230,
    height: 230,
    borderRadius: 115,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2
  },

  pokemonImage: {
    width: 210,
    height: 210
  },

  typeContainer: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 20
  },

  typeText: {
    fontWeight: 'bold',
    color: '#713F12',
    letterSpacing: 1,
    fontSize: 12
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#292524',
    marginTop: 25,
    marginBottom: 15
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  statBox: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 14,
    alignItems: 'center',
    width: '31%',
    borderWidth: 1,
    borderColor: '#FDE68A'
  },

  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#B45309'
  },

  statLabel: {
    fontSize: 10,
    color: '#78716C',
    marginTop: 6,
    fontWeight: 'bold',
    letterSpacing: 1
  },

  abilitiesContainer: {
    marginTop: 5,
    gap: 12
  },

  abilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FDE68A'
  },

  abilityIcon: {
    fontSize: 25,
    marginRight: 15
  },

  abilityInfo: {
    flex: 1
  },

  abilityName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E'
  },

  abilityDescription: {
    fontSize: 12,
    color: '#78716C',
    marginTop: 4
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: '#FDE68A',
    marginTop: 25,
    paddingTop: 15,
    alignItems: 'center'
  },

  footerText: {
    fontSize: 12,
    color: '#B45309',
    fontWeight: 'bold'
  }
});