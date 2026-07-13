import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ThemeContext } from '../utils/ThemeContext';
import { useTheme } from '@react-navigation/native';


export default function HomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={[styles.title, { color: theme.text }]}>ChessPlay</Text>
      <Text style={[styles.subtitle, { color: theme.text }]}>Juega. Mejora. Domina.</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.buttonBackground }]} onPress={() => navigation.navigate('Game')}>
          <Text style={[styles.buttonText, { color: theme.buttonText }]}>Juego Contra IA</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.buttonBackground }]} onPress={() => navigation.navigate('Multiplayer')}>
          <Text style={[styles.buttonText, { color: theme.buttonText }]}>Multijugador</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.buttonBackground }]} onPress={() => navigation.navigate('Profile')}>
          <Text style={[styles.buttonText, { color: theme.buttonText }]}>Mi Perfil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.buttonBackground }]} onPress={() => navigation.navigate('Tournament')}>
          <Text style={[styles.buttonText, { color: theme.buttonText }]}>Torneos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.outlineButton, { borderColor: theme.outline }]} onPress={() => navigation.navigate('Settings')}>
          <Text style={[styles.outlineText, { color: theme.outline }]}>⚙️ Ajustes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 100, height: 100, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginBottom: 30 },
  buttonContainer: { width: '80%' },
  button: {
    paddingVertical: 14,
    marginVertical: 8,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
  outlineButton: {
    borderWidth: 2,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  outlineText: { fontSize: 16, fontWeight: '600' }
});