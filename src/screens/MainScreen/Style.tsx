import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#202091',
  },
  content: {
    marginBottom: 50,
    alignItems: 'center',
    gap: 20
  },
  img: {
    width: 150,
    height: 150,
    objectFit: 'cover',
    borderWidth: 4,
    borderColor: '#144bff',
    borderRadius: 50
  },
  linkContainer: {
    alignItems: 'center',
    gap: 30
  },
  linkButton: {
    width: 180,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#144bff',
    borderRadius: 5,
    gap: 10
  },
  text: {
    color: '#fff',
    fontSize: 24
  }
});
