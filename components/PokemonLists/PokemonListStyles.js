import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF7ED'
  },

  content: {
    padding: 20,
    paddingTop: 45,
    paddingBottom: 40
  },

  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 8
  },

  subtitle: {
    fontSize: 14,
    color: '#78716C',
    textAlign: 'center',
    marginBottom: 25
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FDE68A',
    marginVertical: 5
  },

  pokemonImage: {
    width: 70,
    height: 70,
    marginRight: 15
  },

  pokemonInfo: {
    flex: 1
  },

  pokemonName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#292524'
  },

  pokemonType: {
    fontSize: 13,
    color: '#78716C',
    marginTop: 5
  },

  pokemonNumber: {
    fontSize: 12,
    color: '#B45309',
    fontWeight: 'bold'
  },

  separator: {
    height: 1,
    backgroundColor: '#FDE68A',
    marginVertical: 8
  },

  infoBox: {
    backgroundColor: '#FEF3C7',
    padding: 15,
    borderRadius: 12,
    marginVertical: 15
  },

  infoText: {
    color: '#92400E',
    textAlign: 'center',
    fontWeight: '600'
  },

  button: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  emptyText: {
    fontSize: 18,
    color: '#78716C',
    textAlign: 'center',
    marginTop: 40
  },

  sectionHeader: {
    backgroundColor: '#FDE68A',
    padding: 13,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 10
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400E'
  }
});

export default styles;