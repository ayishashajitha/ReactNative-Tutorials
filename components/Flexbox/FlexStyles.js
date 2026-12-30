import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F4FB',
    padding: 20,
    paddingTop: 55
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#352650',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#827A91',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    elevation: 3
  },

  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6941C6',
    marginBottom: 12
  },

  flexContainer: {
    height: 300,
    backgroundColor: '#F1EDFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    overflow: 'hidden'
  },

  box: {
    width: 65,
    height: 65,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10
  },

  boxText: {
    color: '#FFFFFF',
    fontSize: 17,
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
    fontSize: 14,
    lineHeight: 22
  }
});

export default styles;